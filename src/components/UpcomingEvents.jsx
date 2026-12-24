import { upcomingEvents } from '../data/events.js';
export default function UpcomingEvents({ format, heading = true }) {
  const events = upcomingEvents.filter(e => !format || e.format === format);
  return <section className="section event-upcoming" id="upcoming" aria-label="Upcoming conferences">
    {heading && <div className="section-heading"><h2>Upcoming Conferences</h2></div>}
    <div className="event-card-grid">{events.map(e => <article className="event-card" key={e.id}>
      <span className="chip">{e.format}</span><h3>{e.title}</h3><p className="event-card-date">{e.date}{e.location ? ' · '+e.location : ''}</p>
      <p>{e.summary}</p><a className="btn btn-primary" href={e.href}>{e.cta} →</a>
    </article>)}</div>
  </section>;
}
