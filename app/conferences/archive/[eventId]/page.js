import {notFound,redirect} from 'next/navigation';
import {archiveEvents,archiveSessions} from '@/data/archiveCatalog.js';
import {pageMetadata} from '@/lib/metadata.js';
export function generateStaticParams(){return archiveEvents.filter(e=>!e.isSpecial).map(e=>({eventId:e.id}));}
export async function generateMetadata({params}){const {eventId}=await params;const event=archiveEvents.find(e=>e.id===eventId&&!e.isSpecial);return event?pageMetadata({title:event.name,description:'Explore conference sessions and recordings.',pathname:'/conferences/archive/'+eventId+'/'}):{};}
export default async function EventArchive({params}){
 const {eventId}=await params;if(eventId==='december-2026')redirect('/conferences/december-2026/');const event=archiveEvents.find(e=>e.id===eventId&&!e.isSpecial);if(!event)notFound();
 const sessions=archiveSessions.filter(s=>s.eventId===eventId).sort((a,b)=>a.order-b.order);
 const dateFormat=new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
 const dates=event.dates.map(d=>dateFormat.format(new Date(d+'T12:00:00Z')));
 return <div className="shell"><header className="pagehead"><p className="eyebrow line">Archive</p><h1>{event.name}</h1><p className="lead">{dates[0]}{dates[0]!==dates[1]?' – '+dates[1]:''} · {sessions.length} recordings</p><a className="btn btn-primary" href="/conferences/archive/">Browse the Archive →</a></header><section className="section-tight"><div className="section-heading"><h2>Conference recordings</h2></div><div className="replay-grid">{sessions.map(s=><article className="replay-card" key={s.id}><span className="chip">{s.sessionType}</span><h3>{s.title}{s.symbol?' ('+s.symbol+')':''}</h3><p>{s.presenter}</p><p className="replay-meta">{dateFormat.format(new Date(s.date+'T12:00:00Z'))}</p>{s.vimeoLink&&<a className="btn btn-secondary" href={s.vimeoLink}>Watch recording →</a>}</article>)}</div></section></div>;
}
