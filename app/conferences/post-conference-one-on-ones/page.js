import { pageMetadata } from '@/lib/metadata.js';
import { followUpEvents } from '@/data/events.js';
import { decemberCompanies } from '@/lib/december-one-on-one-companies.js';
export const metadata = pageMetadata({title:'Post-Conference One-on-Ones',description:'Request follow-up meetings with management teams from our December virtual microcap conference.',pathname:'/conferences/post-conference-one-on-ones/'});
export default function FollowUpPage(){
 return <div className="shell">
   <header className="pagehead follow-up-pagehead">
     <p className="eyebrow line">Post-Conference One-on-Ones</p>
     <h1>Missed the Conference? Meet the Management Teams One-on-One.</h1>
     <p className="lead">Our December Virtual Microcap Conference brought together eight companies for live discussions with investors.</p>
     <p>We're now collecting requests for individual follow-up meetings with their management teams.</p>
     <p>Select the companies you'd like to meet, and we'll use your requests to help coordinate upcoming one-on-one sessions.</p>
     <p><strong>Anyone can submit a request, even if they didn't attend the original conference.</strong></p>
     {followUpEvents.length>0 && <a className="btn btn-primary" href={followUpEvents[0].requestUrl}>Request a One-on-One →</a>}
   </header>
   <section className="section-tight follow-up-card-section">
   {followUpEvents.map(event=><article className="event-card campaign-feature campaign-detail-card" key={event.id}>
     <div className="campaign-feature-copy">
       <span className="event-format-badge virtual">Virtual · Requests open</span>
       <h2>{event.title}</h2><p className="event-card-date">{event.date}</p>
       <p>Express interest in a follow-up meeting with one or more management teams. Sessions depend on management availability and scheduling.</p>
       <div className="campaign-actions"><a className="btn btn-primary" href={event.requestUrl}>Request a One-on-One →</a><a className="btn btn-secondary" href={event.researchUrl}>Explore Conference Research →</a></div>
       <div className="campaign-tertiary"><a className="link-arrow" href={event.replayUrl}>Replay Access →</a><a className="link-arrow" href={event.href}>See Conference Details →</a></div>
     </div>
     <div className="campaign-feature-companies">
       <h3>Participating companies</h3>
       <ul className="campaign-company-list">{decemberCompanies.map(c=><li key={c.ticker}><strong>{c.name}</strong><small>{[c.ticker,...c.aliases.filter(a=>a==='INXSF')].join(' / ')}</small></li>)}</ul>
     </div>
   </article>)}
   </section>
 </div>;
}
