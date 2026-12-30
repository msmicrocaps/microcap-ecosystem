import {decemberCampaignId,decemberCompanies} from '../../../lib/december-one-on-one-companies.js';
import {validEmail,campaignSource} from '../../../lib/december-campaign.js';
import {handleDecemberRequest} from '../../../lib/december-request-handler.js';
export const runtime='nodejs';
export function validateOneOnOneRequest(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.bot_field||!validEmail(input.email)||!Array.isArray(input.selected)||!input.selected.length||input.selected.length>16||input.suggestions?.length)return null;
 const companies=new Map(decemberCompanies.flatMap(c=>[c.ticker,...c.aliases].map(t=>[t,c])));
 if(input.selected.some(t=>typeof t!=='string'||!companies.has(t)))return null;
 const selected=[...new Map(input.selected.map(t=>{const c=companies.get(t);return [c.ticker,{ticker:c.ticker,name:c.name}];})).values()];
 return {event_id:decemberCampaignId,email:input.email.trim().toLowerCase(),selected,...campaignSource(input)};
}
export async function POST(request){return handleDecemberRequest(request,validateOneOnOneRequest);}
