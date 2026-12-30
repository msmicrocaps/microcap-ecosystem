import {validEmail,campaignSource,uniqueSuggestions,otherSuggestionsId} from '../../../lib/december-campaign.js';
import {handleDecemberRequest} from '../../../lib/december-request-handler.js';
export const runtime='nodejs';
export function validateOtherSuggestions(input){
 if(!input||typeof input!=='object'||Array.isArray(input)||input.bot_field||!validEmail(input.email)||!Array.isArray(input.suggestions)||!input.suggestions.length||input.suggestions.length>30||input.selected?.length)return null;
 if(input.suggestions.some(v=>typeof v!=='string'||v.trim().length>200))return null;
 const suggestions=uniqueSuggestions(input.suggestions);if(!suggestions.length)return null;
 return {event_id:otherSuggestionsId,email:input.email.trim().toLowerCase(),suggestions,...campaignSource(input)};
}
export async function POST(request){return handleDecemberRequest(request,validateOtherSuggestions);}
