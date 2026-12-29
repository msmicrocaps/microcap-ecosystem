import {appendRegistration, RegistrationConfigurationError, validRequestId} from '../../../lib/conference-registration-blob.js';
import {getJanuaryRoster} from '../../../lib/january-company-roster.js';
import {campaignSource,normalizeSuggestions} from '../../../lib/january-campaign.js';
export const runtime='nodejs';
const response=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export function validateSelections(input,roster=getJanuaryRoster()){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.bot_field)return null;
 const email=typeof input.email==='string'?input.email.trim().toLowerCase():'';
 if(email.length>180||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return null;
 if(!Array.isArray(input.selected)||!Array.isArray(input.suggestions)||input.selected.length>1000||input.suggestions.length>30)return null;
 const byTicker=new Map(roster.companies.flatMap(c=>[c.ticker,...c.aliases].map(t=>[t,c])));
 if(input.selected.some(v=>typeof v!=='string'||!byTicker.has(v)))return null;
 if(input.suggestions.some(v=>typeof v!=='string'||v.trim().length>200))return null;
 const optional=(key,max)=>input[key]===undefined?'':typeof input[key]==='string'&&input[key].trim().length<=max?input[key].trim():null;
 const full_name=optional('full_name',150),questions=optional('questions',2000),investor_type=optional('investor_type',80);
 if(full_name===null||questions===null||!['','Individual investor','Professional investor / fund manager','Other'].includes(investor_type))return null;
 const normalized=normalizeSuggestions(input.selected.map(t=>byTicker.get(t).ticker),input.suggestions,roster.companies);
 const selected=normalized.tickers.map(t=>{const c=byTicker.get(t);return {ticker:c.ticker,name:c.name};});
 if(!selected.length&&!normalized.suggestions.length)return null;
 return {event_id:'january-2027',email,full_name,selected,suggestions:normalized.suggestions,investor_type,questions,...campaignSource(input)};
}
export async function POST(request){
 if(!(request.headers.get('content-type')||'').includes('application/json'))return response(415,{message:'Invalid submission format.'});
 const origin=request.headers.get('origin');if(origin&&origin!==new URL(request.url).origin)return response(403,{message:'Invalid request origin.'});
 let input;try{const len=Number(request.headers.get('content-length')||0);if(len>32000)throw Error();const raw=await request.text();if(raw.length>32000)throw Error();input=JSON.parse(raw);}catch{return response(400,{message:'Invalid submission.'});}
 const selection=validateSelections(input);if(!selection||input.request_id!==undefined&&!validRequestId(input.request_id))return response(400,{message:'Please enter a valid email and select or suggest at least one company. Check optional fields and try again.'});
 console.info(JSON.stringify({campaign:'january-2027',event:'submit_attempt',src:selection.src}));
 try{await appendRegistration(selection,process.env,undefined,input.request_id);console.info(JSON.stringify({campaign:'january-2027',event:'submit_success',src:selection.src}));return response(200,{ok:true});}
 catch(error){if(error instanceof RegistrationConfigurationError)return response(503,{message:'Requests are temporarily unavailable. Your entries are preserved; please try again shortly.'});return response(502,{message:'Could not save your requests. Please try again shortly.'});}
}
