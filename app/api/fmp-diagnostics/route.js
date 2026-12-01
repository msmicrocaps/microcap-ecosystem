import { getFmpConfig } from '../../../lib/env.js';

// Temporary diagnostics for the FMP mini-chart on the development site.
// Returns only sanitized status. Never include credentials, proxy URLs,
// authorization headers, or raw upstream responses.
function reply(stage, details = {}) {
  return new Response(JSON.stringify({version:"fmp-proxy-check-2",stage,...details},null,2),{
    headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}
  });
}
export async function GET(request) {
  if(request.method!=="GET")return new Response(null,{status:405});
  const { proxyKey: token, proxyBaseUrl: base, configured } = getFmpConfig();
  if(!configured)return reply("environment_missing",{
    proxyKeyPresent:Boolean(token),proxyBasePresent:Boolean(base)
  });
  let endpoint;
  try{
    const url=new URL(base);
    if(url.protocol!=="https:"||url.username||url.password||url.search||url.hash)
      return reply("proxy_base_invalid");
    const clean=url.href.endsWith("/")?url.href.slice(0,-1):url.href;
    endpoint=new URL(clean+"/historical-price-eod/full");
    endpoint.searchParams.set("symbol","SYRA");
  }catch{return reply("proxy_base_invalid")}
  let result;
  try{
    result=await fetch(endpoint,{headers:{"Authorization":"Bearer "+token,"Accept":"application/json"},
      signal:AbortSignal.timeout(10000)});
  }catch(e){
    // Read only the machine-readable transport error code, never the error message
    // (which can contain the proxy hostname or upstream URL).
    const allowed=new Set(["ENOTFOUND","EAI_AGAIN","ECONNREFUSED","ECONNRESET","ETIMEDOUT","EHOSTUNREACH","ENETUNREACH","CERT_HAS_EXPIRED","UNABLE_TO_VERIFY_LEAF_SIGNATURE","SELF_SIGNED_CERT_IN_CHAIN","ERR_TLS_CERT_ALTNAME_INVALID","ERR_SSL_WRONG_VERSION_NUMBER","UND_ERR_CONNECT_TIMEOUT","UND_ERR_HEADERS_TIMEOUT"]);
    const candidates=[e?.cause?.code,...(Array.isArray(e?.cause?.errors)?e.cause.errors.map(item=>item?.code):[])];
    const code=candidates.find(value=>allowed.has(value));
    return reply("proxy_unreachable",{reason:e?.name==="TimeoutError"?"timeout":"connection",networkCode:code||"unclassified"});
  }
  if(!result.ok)return reply("proxy_http_error",{upstreamStatus:result.status});
  let parsed;
  try{
    const body=await result.text();
    if(body.length>2000000)return reply("response_too_large");
    parsed=JSON.parse(body);
  }catch{return reply("invalid_json")}
  const rows=Array.isArray(parsed)?parsed:Array.isArray(parsed?.historical)?parsed.historical:null;
  if(!rows)return reply("unexpected_shape",{
    responseType:Array.isArray(parsed)?"array":typeof parsed,
    topLevelKeys:parsed&&typeof parsed==="object"&&!Array.isArray(parsed)?Object.keys(parsed).slice(0,8):[]
  });
  const first=rows.find(row=>row&&typeof row==="object");
  const valid=rows.filter(row=>row&&typeof row.date==="string"&&Number.isFinite(Number(row.close??row.price))&&Number(row.close??row.price)>0);
  return reply(valid.length>=2?"ok":"unusable_price_rows",{
    totalRows:rows.length,validRows:valid.length,
    sampleKeys:first?Object.keys(first).slice(0,12):[],
    latestDate:valid.map(x=>x.date).sort().at(-1)||null
  });
}