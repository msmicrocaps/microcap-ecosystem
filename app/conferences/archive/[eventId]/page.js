import {notFound,redirect} from 'next/navigation';
import {archiveEvents} from '@/data/archiveCatalog.js';
export function generateStaticParams(){return [...archiveEvents.map(e=>({eventId:e.id})),{eventId:'december-2026'}];}
export default async function EventArchive({params}){
 const {eventId}=await params;
 if(eventId!=='december-2026'&&!archiveEvents.some(e=>e.id===eventId))notFound();
 redirect('/conferences/archive/#'+eventId);
}
