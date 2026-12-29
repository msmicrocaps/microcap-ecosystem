import { upcomingEvents } from '../data/events.js';
export default function UpcomingEvents({ format, heading = true }) {
  const events = upcomingEvents.filter(e => !format || e.format === format);
  return <section className="section event-upcoming" id="upcoming" aria-label="Upcoming conferences">
    {heading && <div className="section-heading"><h2>Upcoming Conferences</h2></div>}
    <div className="event-card-grid">{events.map(e => <article className="event-card series-event-card" key={e.id}>
      <h3>{e.title}</h3><span className={'event-format-badge '+(e.format==='Virtual'?'virtual':'in-person')}>{e.format==='Virtual'?'Virtual':'In-Person'}</span>
      <p className="event-card-date">{e.date}{e.location ? ' · '+e.location : ''}</p>
      <p>{e.summary}</p><a className="btn btn-primary series-primary" href={e.id==="january-2027"?e.href+"#request-companies":e.href}>{e.cta} →</a>
    </article>)}</div>
  </section>;
}
