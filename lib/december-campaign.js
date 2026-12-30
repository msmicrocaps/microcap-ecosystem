import {campaignQuery,campaignSource} from './january-campaign.js';
export {campaignSource};
export const decemberPath='/conferences/december-2026/';
export const decemberRequestPath=decemberPath+'#request-one-on-one';
export const otherSuggestionsId='other-company-suggestions';
export function decemberRedirect(params={}){return decemberPath+campaignQuery(params)+'#request-one-on-one';}
export function validEmail(email){return typeof email==='string'&&email.trim().length<=180&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());}
export function uniqueSuggestions(values){
 const seen=new Set();return values.map(v=>v.trim()).filter(v=>{const key=v.toLowerCase().replace(/^\$/,'').replace(/\s+/g,' ');if(!key||seen.has(key))return false;seen.add(key);return true;});
}
