import {decemberCampaignId,decemberCompanies} from './december-one-on-one-companies.js';
import {validEmail,campaignSource,uniqueSuggestions,otherSuggestionsId} from './december-campaign.js';

// A single visitor submission may write to both existing private admin lists.
export function validateCombinedRequest(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.bot_field||!validEmail(input.email)||typeof input.first_name!=='string')return null;
 const first_name=input.first_name.trim();
 if(!first_name||first_name.length>100||!Array.isArray(input.selected)||!Array.isArray(input.suggestions)||input.selected.length>16||input.suggestions.length>30)return null;
 const companies=new Map(decemberCompanies.flatMap(c=>[c.ticker,...c.aliases].map(t=>[t,c])));
 if(input.selected.some(t=>typeof t!=='string'||!companies.has(t))||input.suggestions.some(v=>typeof v!=='string'||v.trim().length>200))return null;
 const selected=[...new Map(input.selected.map(t=>{const c=companies.get(t);return [c.ticker,{ticker:c.ticker,name:c.name}];})).values()];
 const suggestions=uniqueSuggestions(input.suggestions);
 if(!selected.length&&!suggestions.length)return null;
 const common={first_name,email:input.email.trim().toLowerCase(),...campaignSource(input)};
 return [...(selected.length?[{event_id:decemberCampaignId,...common,selected}]:[]),...(suggestions.length?[{event_id:otherSuggestionsId,...common,suggestions}]:[])];
}
