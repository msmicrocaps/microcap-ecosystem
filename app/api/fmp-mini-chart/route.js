import { getFmpConfig } from '../../../lib/env.js';

// Public SVG mini-charts for the December conference Research Hub.
// The upstream proxy token is server-side only. Never expose it to the browser.
// Environment: FMP_PROXY_KEY (secret), FMP_PROXY_BASE_URL (proxy base URL).
const SYMBOLS = new Set(['SYRA', 'POWW', 'INX.V', 'INXSF', 'CNO.V', 'TGEN', 'ELWT', 'ASYS', 'BOF']);
const SYMBOL_RE = /^[A-Z0-9][A-Z0-9.\-^=]{0,14}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function xml(value) {
  return String(value).replace(/[&<>"']/g, char =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;' })[char]);
}
function unavailable(symbol, status = 200) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 76" width="220" height="76" role="img" aria-label="Price chart unavailable for ' + xml(symbol) + '"><text x="110" y="34" text-anchor="middle" fill="#627384" font-size="12" font-family="sans-serif">Chart unavailable</text><text x="110" y="51" text-anchor="middle" fill="#627384" font-size="10" font-family="sans-serif">1-year price history</text></svg>';
  return new Response(svg, {status, headers:{'Content-Type':'image/svg+xml; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; sandbox"}});
}
function trailingYear(rows) {
  const points=rows.filter(row=>row&&DATE_RE.test(row.date)&&Number.isFinite(Number(row.close ?? row.price))&&Number(row.close ?? row.price)>0)
    .map(row=>({date:row.date,price:Number(row.close ?? row.price)}))
    .sort((a,b)=>a.date.localeCompare(b.date));
  if(points.length<2)return [];
  const latest=points[points.length-1].date;
  const cutoff=new Date(latest+'T00:00:00Z');
  cutoff.setUTCFullYear(cutoff.getUTCFullYear()-1);
  const year=points.filter(row=>row.date>=cutoff.toISOString().slice(0,10));
  return year.length>=2?year:[];
}
function render(points,symbol) {
  const width=220,height=76,pad=5,chartBottom=48,chartTop=4;
  const prices=points.map(row=>row.price);
  const low=Math.min(...prices),high=Math.max(...prices),span=high-low||1;
  const coordinates=points.map((p,i)=>{
    const x=pad+(width-2*pad)*i/(points.length-1);
    const y=chartBottom-((p.price-low)/span)*(chartBottom-chartTop);
    return [x.toFixed(2),y.toFixed(2)];
  });
  const up=points.at(-1).price>=points[0].price;
  const color=up?'#16814a':'#bb4138';
  const line=coordinates.map(p=>p.join(',')).join(' ');
  const area=pad+','+chartBottom+' '+line+' '+(width-pad)+','+chartBottom;
  const first=points[0].date,last=points.at(-1).date;
  const lastDate=new Date(last+'T00:00:00Z').getTime();
  const stale=Date.now()-lastDate>45*86400000;
  const label=(stale?'Historical as of ':'As of ')+last;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 76" width="220" height="76" role="img" aria-label="One-year price chart for '+xml(symbol)+' ending '+last+'">'
    +'<title>One-year price history: '+xml(symbol)+', '+first+' through '+last+'</title>'
    +'<polygon points="'+area+'" fill="'+color+'" fill-opacity=".08"/>'
    +'<polyline points="'+line+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'
    +'<circle cx="'+coordinates.at(-1).join('" cy="')+'" r="2.6" fill="'+color+'"/>'
    +'<text x="5" y="68" fill="#526374" font-size="10" font-family="sans-serif">'+xml(label)+'</text>'
    +'</svg>';
}
function diagnosticResponse(stage, details={}) {
  // Only expose sanitized operational status, never headers, credentials or upstream URLs.
  return new Response(JSON.stringify({version:'fmp-chart-diagnostics-v3',stage,...details}),{
    status:200,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
  });
}
export async function GET(request){
  if(request.method!=='GET')return new Response(null,{status:405});
  const url=new URL(request.url);
  const symbol=(url.searchParams.get('symbol')||(url.searchParams.get('diagnostics')==='1'?'SYRA':'')).trim().toUpperCase();
  // Diagnostics report only sanitized stages and boolean configuration flags.
  // No credentials, token contents, proxy base URLs, or response bodies are returned.
  const debug=url.searchParams.get('diagnostics')==='1';
  const fail=(stage,details={})=>debug?diagnosticResponse(stage,details):unavailable(symbol);
  if(!SYMBOL_RE.test(symbol)||!SYMBOLS.has(symbol)){
    return debug?diagnosticResponse('invalid_symbol'):unavailable('symbol',400);
  }
  const { proxyKey: token, proxyBaseUrl: base, configured: fmpConfigured } = getFmpConfig();
  if(!fmpConfigured)return fail('configuration_missing',{proxyKeyPresent:Boolean(token),proxyBasePresent:Boolean(base)});
  try{
    const configured=new URL(base);
    if(configured.protocol!=='https:'||configured.username||configured.password||configured.search||configured.hash)
      return fail('proxy_base_invalid');
    const upstream=new URL((configured.href.endsWith('/') ? configured.href.slice(0,-1) : configured.href)+'/historical-price-eod/full');
    upstream.searchParams.set('symbol',symbol);
    let response;
    try{
      response=await fetch(upstream,{
        headers:{'Authorization':'Bearer '+token,'Accept':'application/json'},
        signal:AbortSignal.timeout(10000)
      });
    }catch(error){
      return fail('proxy_connection_failed',{reason:error?.name==='TimeoutError'?'timeout':'connection'});
    }
    if(!response.ok)return fail('proxy_http_error',{upstreamStatus:response.status});
    const body=await response.text();
    if(body.length>1500000)return fail('proxy_response_too_large');
    let parsed;
    try{parsed=JSON.parse(body)}catch{return fail('proxy_invalid_json')}
    const rows=Array.isArray(parsed)?parsed:(Array.isArray(parsed?.historical)?parsed.historical:null);
    if(!rows)return fail('unexpected_data_shape',{
      topLevel:Array.isArray(parsed)?'array':(parsed===null?'null':typeof parsed),
      keys:parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?Object.keys(parsed).slice(0,8):[]
    });
    const points=trailingYear(rows);
    if(points.length<2)return fail('insufficient_price_history',{
      totalRows:rows.length,
      sampleFields:rows.length&&rows[0]&&typeof rows[0]==='object'?Object.keys(rows[0]).slice(0,8):[]
    });
    if(debug)return diagnosticResponse('ok',{points:points.length,firstDate:points[0].date,lastDate:points.at(-1).date});
    const svg=render(points,symbol);
    return new Response(svg,{headers:{'Content-Type':'image/svg+xml; charset=utf-8','Cache-Control':'public, max-age=300, s-maxage=21600','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; sandbox"}});
  }catch{
    return fail('internal_error');
  }
}