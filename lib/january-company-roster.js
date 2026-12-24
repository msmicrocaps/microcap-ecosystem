// Public candidate labels only, never disclose portfolio weights, trade records or other internal data.
// The organizer-supplied roster is bundled; optional server-only additions remain supported.
import {uploadedJanuaryCompanies} from './january-company-roster-data.js';
const previousCompanies=[
 {name:'Syra Health Corp.',ticker:'SYRA'},
 {name:'Intouch Insight Ltd.',ticker:'INX.V',aliases:['INXSF']},
 {name:'Outdoor Holding Company',ticker:'POWW'},
 {name:'California Nanotechnologies Corp.',ticker:'CNO.V',aliases:['CANOF']},
 {name:'Tecogen Inc.',ticker:'TGEN'},
 {name:'Elauwit Connection Inc.',ticker:'ELWT'},
 {name:'Amtech Systems',ticker:'ASYS'},
 {name:'BranchOut Food',ticker:'BOF'}
];
const normName=name=>name.toLowerCase().replace(/[^a-z0-9]/g,'');
const cleanTicker=v=>typeof v==='string'?v.trim().toUpperCase():'';
export function deduplicateCompanies(rows){
 if(!Array.isArray(rows))return [];
 const result=[];
 for(const row of rows){
  const ticker=cleanTicker(row?.ticker),name=typeof row?.name==='string'?row.name.trim():'';
  if(!ticker||!name||ticker.length>32||name.length>200||!/^[A-Z0-9.:-]+$/.test(ticker))continue;
  const aliases=Array.isArray(row.aliases)?row.aliases.map(cleanTicker).filter(v=>v&&v.length<=32&&/^[A-Z0-9.:-]+$/.test(v)):[];
  const tickers=new Set([ticker,...aliases]);
  const matches=result.filter(item=>normName(item.name)===normName(name)||[item.ticker,...item.aliases].some(t=>tickers.has(t)));
  if(matches.length){
    const first=matches[0];first.aliases=[...new Set([...first.aliases,ticker,...aliases,...matches.slice(1).flatMap(m=>[m.ticker,...m.aliases])])].filter(t=>t!==first.ticker);
    for(const m of matches.slice(1))result.splice(result.indexOf(m),1);
  }else result.push({name,ticker,aliases:[...new Set(aliases)].filter(t=>t!==ticker)});
 }
 return result.sort((a,b)=>a.name.localeCompare(b.name)||a.ticker.localeCompare(b.ticker));
}
export function getJanuaryRoster(env=process.env){
 let rows=[];try{rows=JSON.parse(env.JANUARY_COMPANY_ROSTER||'[]');}catch{}
 const companies=deduplicateCompanies([...previousCompanies,...uploadedJanuaryCompanies,...(Array.isArray(rows)?rows:[])]);
 return {companies,complete:true};
}
