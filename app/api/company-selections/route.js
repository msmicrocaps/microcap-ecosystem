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
export async function POST(){return response(410,{message:'This request form has closed. Please visit the December post-conference page.',request_url:'/conferences/december-2026/#request-one-on-one'});}
