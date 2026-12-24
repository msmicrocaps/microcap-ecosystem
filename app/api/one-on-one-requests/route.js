import {appendRegistration, RegistrationConfigurationError} from '../../../lib/conference-registration-sheets.js';
import {decemberCampaignId,decemberCompanies} from '../../../lib/december-one-on-one-companies.js';
import {sourceTags} from '../../../src/data/events.js';
export const runtime='nodejs';
const response=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export function validateOneOnOneRequest(input){
 if(!input||Array.isArray(input)||typeof input!=='object'||input.bot_field)return null;
 const email=typeof input.email==='string'?input.email.trim().toLowerCase():'';
 if(email.length>180||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||email.split('@').length!==2)return null;
 if(!Array.isArray(input.selected)||!input.selected.length||input.selected.length>decemberCompanies.length)return null;
 // Do not permit free text, arbitrary companies or a visitor-supplied destination.
 const byTicker=new Map(decemberCompanies.flatMap(c=>[c.ticker,...c.aliases].map(t=>[t,c])));
 if(input.selected.some(t=>typeof t!=='string'||!byTicker.has(t)))return null;
 const selected=[...new Map(input.selected.map(t=>{const c=byTicker.get(t);return [c.ticker,{ticker:c.ticker,name:c.name}];})).values()];
 return {event_id:decemberCampaignId,email,selected,src:sourceTags.includes(input.src)?input.src:'direct'};
}
export async function POST(request){
 if(!(request.headers.get('content-type')||'').includes('application/json'))return response(415,{message:'Invalid submission format.'});
 const origin=request.headers.get('origin');if(origin&&origin!==new URL(request.url).origin)return response(403,{message:'Invalid request origin.'});
 let input;try{if(Number(request.headers.get('content-length')||0)>6000)throw Error();const raw=await request.text();if(raw.length>6000)throw Error();input=JSON.parse(raw);}catch{return response(400,{message:'Invalid submission.'});}
 const selection=validateOneOnOneRequest(input);
 if(!selection)return response(400,{message:'Please enter a valid email address and select at least one of the December conference companies.'});
 try{await appendRegistration(selection);return response(200,{ok:true});}
 catch(error){if(error instanceof RegistrationConfigurationError)return response(503,{message:'Requests are not accepting submissions yet. Please check back shortly.'});return response(502,{message:'Could not save your request. Please try again shortly.'});}
}
