import CompanySelectionForm from '@/components/CompanySelectionForm.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import { conferenceEvents } from '@/data/events.js';
import {getJanuaryRoster} from '@/lib/january-company-roster.js';
const event=conferenceEvents.find(e=>e.id==='january-2027');
export const metadata=pageMetadata({title:event.title,description:event.summary,pathname:event.href});
export const dynamic='force-dynamic';
export default function JanuaryPage(){
 const roster=getJanuaryRoster();
 return <div className="shell"><header className="pagehead"><p className="eyebrow line">January One-on-One Virtual Event</p><h1>Which companies would you like to meet?</h1><p className="lead">Select the companies you're interested in, or suggest another microcap you'd like us to invite. We'll use your input as we plan the event.</p></header><CompanySelectionForm companies={roster.companies} complete={roster.complete}/></div>;
}
