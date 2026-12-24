import OneOnOneRequestTabs from '@/components/OneOnOneRequestTabs.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import { conferenceEvents } from '@/data/events.js';
import {getJanuaryRoster} from '@/lib/january-company-roster.js';
const event=conferenceEvents.find(e=>e.id==='january-2027');
export const metadata=pageMetadata({title:event.title,description:event.summary,pathname:event.href});
export const dynamic='force-dynamic';
export default function JanuaryPage(){
  return <OneOnOneRequestTabs roster={getJanuaryRoster()} initialTab="january"/>;
}
