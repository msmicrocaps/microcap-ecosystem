import { conferenceSchedule } from '../src/data/site.js';
const companies={
 'SYRA':['Syra Health','Population health, behavioral health and workforce solutions'],
 'INX.V':['Intouch Insight','Customer experience analytics'],
 'POWW':['Outdoor Holding Company','Outdoor marketplace'],
 'CNO.V':['California Nanotechnologies','Advanced materials'],
 'TGEN':['Tecogen Inc.','Natural gas cooling solutions for data centers'],
 'ELWT':['Elauwit Connection Inc.','Managed fiber internet'],
 'ASYS':['Amtech Systems','Semiconductor equipment'],
 'BOF':['BranchOut Food','Dried fruit and vegetable products']
};
export function decemberSessionId(day,session){return session.ticker?session.ticker.toLowerCase().replace(/[^a-z0-9]+/g,'-'):session.type==='Intro'?'opening-day-'+day:session.type==='Investor Pitch'?'diego-la-torre':'james-sbrolla';}
export const decemberReplayListUrl = 'https://mscliffnotes.substack.com/p/december-2026-virtual-conference';
export function decemberSessionReplayHref(id) {
  return '/conferences/december-2026/replays/' + encodeURIComponent(id) + '/';
}
export function decemberSessionResearchHref(session, available = new Set()) {
  if (session.type === 'Intro') return null;
  const symbol = session.ticker === 'INX.V' ? 'INXSF' : session.ticker;
  if (symbol && available.has(symbol)) return '/api/research-pdf?symbol=' + encodeURIComponent(symbol);
  return '/conferences/december-2026/research/#research-' + session.id;
}
export function decemberReplayData(now=Date.now(),env=process.env){
  const release=env.DECEMBER_PUBLIC_REPLAY_RELEASE_AT||'';
  const publicRelease=/T.*(?:Z|[+-]\d\d:\d\d)$/.test(release)&&Number.isFinite(Date.parse(release))&&now>=Date.parse(release);
  let manifest={};try{manifest=JSON.parse(env.DECEMBER_REPLAY_MANIFEST||'{}')||{};}catch{}
  const sessions=conferenceSchedule.flatMap(day=>day.sessions.map((s,i)=>{
    const id=decemberSessionId(day.day,s), company=companies[s.ticker], record=manifest[id]||{};
    const presenter=s.type==='Intro'?(day.day===1?'Maj Soueidan':'Diego La Torre'):s.ticker==='TGEN'?'Abinand Rangesh':s.ticker?'':s.title;
    // Only explicitly authorized, verified public Vimeo recordings may enter client payloads.
    const published=publicRelease&&record.publicApproved===true&&/^\d+$/.test(String(record.vimeoId||''));
    const title=company?company[0]:s.type==='Intro'?'Opening Comments — '+presenter:s.title+(s.type==='Investor Pitch'?' — Investor Pitch':' — Expert Insights');
    return {id,date:day.date,day:day.day,order:(day.day-1)*6+i,type:s.type,title,ticker:s.ticker||'',otc:s.displayTicker||'',presenter:published&&typeof record.presenter==='string'?record.presenter:presenter,topic:company?.[1]||s.detail||'',vimeoId:published?String(record.vimeoId):'',published:!!published};
  }));
  const available=sessions.filter(s=>s.published);
  const archiveSessions=available.map(s=>{
    const primarySymbols=s.ticker?[s.ticker]:[],usSymbols=s.otc?[s.otc]:[];
    const category={'Company Presentation':'Company Presentations','Fireside Chat':'Fireside Chats','Intro':'Opening Comments','Investor Pitch':'Stock Pitches','Expert Insights':'Expert Insights'}[s.type];
    return {id:'december-2026-'+s.id,eventId:'december-2026',eventName:'December 2026 Conference (Virtual)',date:s.date,symbol:s.ticker,symbols:[...primarySymbols,...usSymbols],primarySymbols,usSymbols,company:s.ticker?s.title:'',sessionType:s.type,category,classifications:[],presenter:s.presenter,role:'',vimeoId:s.vimeoId,vimeoLink:'https://vimeo.com/'+s.vimeoId,embedUrl:'https://player.vimeo.com/video/'+s.vimeoId,infoarbProfiles:primarySymbols.map(ticker=>({ticker,url:'https://monitor.infoarb.io/shared/company?ticker='+encodeURIComponent(ticker)})),infoarbProfile:'',title:s.title,order:s.order};
  });
  return {sessions,archiveSessions,availableCount:available.length,archiveEvent:{id:'december-2026',name:'December 2026 Conference (Virtual)',format:'Virtual',dates:['2026-12-15','2026-12-16'],year:'2026',count:available.length}};
}
