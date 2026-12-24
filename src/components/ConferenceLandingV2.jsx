import UpcomingEvents from './UpcomingEvents.jsx';
import { followUpEvents } from '../data/events.js';
import Icon from './Icon.jsx';
import { archiveSessions, archiveEvents } from '../data/archiveCatalog.js';
import ConferenceLandingClient from './ConferenceLandingClient.jsx';

const examples = [
  { category: 'Company Presentations', label: 'IEH Corporation company presentation with David Offerman', thumbTitle: 'IEH Corporation', thumbMeta: 'IEHC · David Offerman, Chairman & CEO', headline: 'Electronic connectors', detail: "David Offerman discusses IEH's electronic connector business and the markets it serves.", id: '1063132933' },
  { category: 'Stock Pitches', label: 'Diego La Torre stock pitch on Wi2Wi', thumbTitle: 'Wi2Wi · YTY.V', thumbMeta: 'Pitch by Diego La Torre', headline: 'Turnaround: Electronic Timing Components', detail: 'Margin recovery, production capacity and execution considerations.', id: '1241696757' },
  { category: 'Investor Insights', label: 'Kris Tuttle of IPO Candy investor journey', thumbTitle: 'Kris Tuttle', thumbMeta: 'Founder, IPO Candy', headline: 'The investor journey', detail: 'Investing philosophy, experiences and perspective on opportunities.', id: '1062901775' },
  { category: 'Roundtables', label: 'AI memory stocks bull versus bear roundtable', thumbTitle: 'AI Memory Stocks', thumbMeta: 'Bull vs. Bear', headline: 'The memory investment debate', detail: 'The industry cycle, AI demand and investing implications.', id: '1216521851' },
  { category: 'Expert Insights', label: 'John Sutter on the Andrew Left conviction', thumbTitle: 'John Sutter', thumbMeta: 'Andrew Left conviction', headline: 'Short-selling legal perspectives', detail: 'Trading disclosures, research commentary and legal questions.', id: '1200500726' }
];

const samples = examples.map(e => ({ ...e, session: archiveSessions.find(s => s.vimeoId === e.id) }));


export default function ConferenceLandingV2() {
  const latest = followUpEvents[0];
  const earlier = archiveEvents.filter(e=>!e.isSpecial).sort((a,b)=>b.dates[1].localeCompare(a.dates[1])).slice(0,4);
  return (
    <div className="circuit-page overview-v2">
      <section className="circuit-hero">
        <div className="shell">
          <h1>Microcap Conferences</h1>
          <h2 className="circuit-mission-heading">Meet the companies. Find your next idea. <span className="free-attendance-accent">Free to attend.</span></h2>
          <p className="lead circuit-mission-copy">Meet management teams, ask questions and discover companies through live conversations with experienced microcap investors. Explore our upcoming virtual and in-person events, or watch previous sessions.</p>
        </div>
      </section>
      <div className="shell">
        {latest && <section className="section follow-up-home" aria-labelledby="follow-up-home-title">
          <article className="event-card campaign-feature">
            <div className="campaign-feature-copy">
              <span className="event-format-badge virtual">December 15–16, 2026 · Virtual</span>
              <h2 id="follow-up-home-title">December Conference: One-on-One Requests Now Open</h2>
              <p>Interested in speaking directly with management from our December conference? Select the companies you'd like to meet and submit your request.</p>
              <p className="inline-note">Open to everyone, including investors who didn't attend the conference.</p>
              <div className="campaign-actions"><a className="btn btn-primary" href={latest.requestUrl}>Request a One-on-One →</a><a className="btn btn-secondary" href={latest.researchUrl}>Explore Conference Research →</a></div>
              <div className="campaign-tertiary"><a className="link-arrow" href={latest.replayUrl}>Replay Access →</a><a className="link-arrow" href={latest.href}>See Conference Details →</a></div>
            </div>
            <div className="campaign-feature-companies"><strong>8 participating companies</strong><p>ASYS · BOF · CANOF · ELWT<br/>INX.V / INXSF · POWW · SYRA · TGEN</p></div>
          </article>
        </section>}
        <UpcomingEvents />
        <section className="section-tight latest-past-section">
          <div className="section-heading"><h2>Past Conferences</h2></div>
          <article className="event-card past-conference-card">
            <ul className="past-conference-list">{earlier.map(e=><li key={e.id}><a href={'/conferences/archive/'+e.id+'/'}><span><strong>{e.name}</strong><small>{new Date(e.dates[0]+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}</small></span><span aria-hidden="true">→</span></a></li>)}</ul>
            <a className="btn btn-secondary series-primary" href="/conferences/archive/">See More →</a>
          </article>
        </section>
      </div>
      <section className="circuit-hero"><div className="shell">
          <div className="circuit-formats">
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <h2>Explore past session formats</h2>
              <a style={{ color: '#cfecfa' }} className="link-arrow" href="/conferences/archive/">Browse Session Archive <Icon name="arrow" size={17} /></a>
            </div>
            <div className="mobile-format-controls" aria-label="Browse the five session formats">
              <span id="format-position" aria-live="polite">1 of 5</span>
              <span className="mobile-swipe-label">Swipe to explore</span>
              <button type="button" id="format-prev" aria-label="Previous session format">‹</button>
              <button type="button" id="format-next" aria-label="Next session format">›</button>
            </div>
            <div className="format-grid" id="format-samples" aria-label="Five sample conference session formats">
              {samples.map(sample => (
                <article key={sample.id} className="format-card">
                  <div className="format-media-slot">
                    <button
                      type="button"
                      className="format-video-button"
                      data-sample-video={sample.id}
                      data-sample-title={sample.label}
                      aria-label={`Play ${sample.label} inline`}
                    >
                      <span className="format-video-category">{sample.category}</span>
                      <span className="format-video-play" aria-hidden="true"><Icon name="play" size={42} /></span>
                      <span className="format-video-identity">
                        <strong>{sample.thumbTitle}</strong>
                        <span>{sample.thumbMeta}</span>
                      </span>
                    </button>
                  </div>
                  <div className="format-video-details"><h3>{sample.headline}</h3><p>{sample.detail}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <dialog id="circuit-sample-dialog" className="archive-video-dialog" aria-labelledby="circuit-sample-title">
        <div className="archive-player-head">
          <div>
            <p className="eyebrow">Conference Circuit / Sample session</p>
            <h2 id="circuit-sample-title">Session video</h2>
          </div>
          <button type="button" id="circuit-sample-close" aria-label="Close video">×</button>
        </div>
        <div className="archive-player-frame" id="circuit-sample-frame"></div>
      </dialog>

      <ConferenceLandingClient />
    </div>
  );
}
