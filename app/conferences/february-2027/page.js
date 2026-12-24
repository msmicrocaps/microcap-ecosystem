import EventInterestForm from '@/components/EventInterestForm.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import { conferenceEvents } from '@/data/events.js';
const event=conferenceEvents.find(e=>e.id==='february-2027');
export const metadata=pageMetadata({title:event.title,description:event.summary,pathname:event.href});
export default function FebruaryPage(){return <div className="shell">
  <header className="pagehead"><p className="eyebrow line">In person · Florida</p><h1>Prime Microcaps Conference</h1><h2>February 25–26, 2027</h2><p className="lead">We’re planning two days with 7 to 10 handpicked microcap companies, including presentations, fireside chats and one-on-one meetings with management.</p><p>Venue, participating companies and meeting schedule to be announced. In person only; no livestream.</p><a href="#interest" className="btn btn-primary">I’m interested →</a></header>
  <section className="event-detail-grid"><article className="event-card"><h2>What we're planning</h2><ul><li>Company presentations and fireside chats</li><li>One-on-one meetings with management, subject to availability and final event rules</li><li>Two days of in-person conversations in Florida</li></ul><p>Travel and lodging are yours to arrange. We'll share hotel options once the venue is set.</p><p className="inline-note">Company participation may involve compensation; specific disclosures will accompany confirmed participation where required. <a href="/disclaimer/">Read our disclaimer.</a></p><a className="link-arrow" href="/conferences/archive/#recordings">Explore past conference sessions →</a></article>
    <article className="event-card" id="interest"><h2>Express your interest</h2><p>This is an expression of interest, not a confirmed registration or reserved seat.</p><EventInterestForm eventId={event.id}/></article></section>
</div>}
