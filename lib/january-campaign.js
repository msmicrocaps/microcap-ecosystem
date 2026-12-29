import {sourceTags} from '../src/data/events.js';
export const januaryPath='/conferences/january-2027/';
export const januaryFormPath=januaryPath+'#request-companies';
export const sourceKeys=['src','utm_source','utm_medium','utm_campaign'];
export function campaignSource(input={}){
 const result={src:sourceTags.includes(input.src)?input.src:'direct'};
 for(const k of sourceKeys.slice(1)){const v=input[k];if(typeof v==='string'&&/^[a-zA-Z0-9_.-]{1,80}$/.test(v))result[k]=v;}
 return result;
}
export function campaignQuery(input={}){
 const source=campaignSource(input);
 if(source.src==='direct')delete source.src;
 const q=new URLSearchParams(source).toString();return q?'?'+q:'';
}
export function januaryRedirect(params={}){
 return januaryPath+campaignQuery(params)+'#request-companies';
}
export const featuredTickers=['ASYS','BOF','CNO.V','ELWT','INX.V','POWW','SYRA','TGEN'];
const names={'ASYS':'Amtech Systems','BOF':'BranchOut Food','CNO.V':'California Nanotechnologies','ELWT':'Elauwit Connection','INX.V':'Intouch Insight','POWW':'Outdoor Holding Company','SYRA':'Syra Health','TGEN':'Tecogen'};
export function featuredCompanies(companies){
 return featuredTickers.map(t=>companies.find(c=>c.ticker===t||c.aliases.includes(t))).filter(Boolean).map((c,i)=>({...c,name:names[featuredTickers[i]]||c.name}));
}
const normalized=v=>v.trim().toLowerCase().replace(/^\$/,'').replace(/[^a-z0-9]/g,'');
export function companyMatch(value,companies){
 const key=normalized(value);return key?companies.find(c=>[c.name,c.ticker,...c.aliases].some(v=>normalized(v)===key)):undefined;
}
export function normalizeSuggestions(selected,suggestions,companies){
 const tickers=new Set(selected),custom=[],seen=new Set();
 for(const raw of suggestions){const value=raw.trim();if(!value)continue;const match=companyMatch(value,companies);if(match){tickers.add(match.ticker);continue;}const key=normalized(value)||value.toLowerCase();if(!seen.has(key)){seen.add(key);custom.push(value);}}
 return {tickers:[...tickers],suggestions:custom};
}
