import {createHash} from 'node:crypto';
import {put} from '@vercel/blob';
import {getJanuaryRoster} from '../../../lib/january-company-roster.js';
import {sourceTags} from '../../../src/data/events.js';
export const runtime='nodejs';
const response=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export function validateSelections(input,roster=getJanuaryRoster()){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.bot_field)return null;
 const email=typeof input.email==='string'?input.email.trim().toLowerCase():'';
 if(email.length>180||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return null;
 if(!Array.isArray(input.selected)||!Array.isArray(input.suggestions)||input.selected.length>1000||input.suggestions.length>30)return null;
 const byTicker=new Map(roster.companies.map(c=>[c.ticker,c]));
 if(input.selected.some(v=>typeof v!=='string'||!byTicker.has(v)))return null;
 if(input.suggestions.some(v=>typeof v!=='string'||v.trim().length>200))return null;
 const selected=[...new Set(input.selected)].map(t=>{const c=byTicker.get(t);return {ticker:c.ticker,name:c.name};});
 const seen=new Set();const suggestions=input.suggestions.map(v=>v.trim()).filter(v=>{const k=v.toLowerCase();if(!v||seen.has(k))return false;seen.add(k);return true;});
 if(!selected.length&&!suggestions.length)return null;
 return {event_id:'january-2027',email,selected,suggestions,src:sourceTags.includes(input.src)?input.src:'direct'};
}
export async function POST(request){
 if(!(request.headers.get('content-type')||'').includes('application/json'))return response(415,{message:'Invalid submission format.'});
 const origin=request.headers.get('origin');if(origin&&origin!==new URL(request.url).origin)return response(403,{message:'Invalid request origin.'});
 let input;try{const len=Number(request.headers.get('content-length')||0);if(len>24000)throw Error();const raw=await request.text();if(raw.length>24000)throw Error();input=JSON.parse(raw);}catch{return response(400,{message:'Invalid submission.'});}
 const selection=validateSelections(input);if(!selection)return response(400,{message:'Please enter a valid email and select or suggest at least one company.'});
 const token=process.env.BLOB_READ_WRITE_TOKEN;if(!token)return response(503,{message:'The selection list is not accepting submissions yet. Please check back shortly.'});
 const fingerprint=createHash('sha256').update(selection.email).digest('hex');
 // Separate preview and production data; never use public access or expose object paths.
 const scope=process.env.VERCEL_ENV==='production'?'production':'preview';
 try{await put('conference-selections/'+scope+'/january-2027/'+fingerprint+'.json',JSON.stringify({...selection,submitted_at:new Date().toISOString()}),{access:'private',token,contentType:'application/json',addRandomSuffix:false,allowOverwrite:true});return response(200,{ok:true});}
 catch{return response(502,{message:'Could not save your selections. Please try again shortly.'});}
}
