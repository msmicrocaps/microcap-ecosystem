import ConferenceCTA from './ConferenceCTA.jsx';
import Icon from './Icon.jsx';
import { event } from '../data/site.js';
import { archiveSessions } from '../data/archiveCatalog.js';
import ConferenceLandingClient from './ConferenceLandingClient.jsx';

const examples = [
  { category: 'Company Presentations', label: 'IEH Corporation company presentation with David Offerman', thumbTitle: 'IEH Corporation', thumbMeta: 'IEHC · David Offerman, Chairman & CEO', headline: 'Electronic connectors', detail: "David Offerman discusses IEH's electronic connector business and the markets it serves.", id: '1063132933' },
  { category: 'Stock Pitches', label: 'Diego La Torre stock pitch on Wi2Wi', thumbTitle: 'Wi2Wi · YTY.V', thumbMeta: 'Pitch by Diego La Torre', headline: 'Turnaround: Electronic Timing Components', detail: 'Margin recovery, production capacity and execution considerations.', id: '1241696757' },
  { category: 'Investor Insights', label: 'Kris Tuttle of IPO Candy investor journey', thumbTitle: 'Kris Tuttle', thumbMeta: 'Founder, IPO Candy', headline: 'The investor journey', detail: 'Investing philosophy, experiences and perspective on opportunities.', id: '1062901775' },
  { category: 'Roundtables', label: 'AI memory stocks bull versus bear roundtable', thumbTitle: 'AI Memory Stocks', thumbMeta: 'Bull vs. Bear', headline: 'The memory investment debate', detail: 'The industry cycle, AI demand and investing implications.', id: '1216521851' },
  { category: 'Expert Insights', label: 'John Sutter on the Andrew Left conviction', thumbTitle: 'John Sutter', thumbMeta: 'Andrew Left conviction', headline: 'Short-selling legal perspectives', detail: 'Trading disclosures, research commentary and legal questions.', id: '1200500726' }
];

const samples = examples.map(e => ({ ...e, session: archiveSessions.find(s => s.vimeoId === e.id) }));
const companies = event.participants.filter(p => p.ticker);

export default function ConferenceLanding() {
  return (
    <div className="circuit-page">
      <section className="circuit-hero">
        <div className="shell">
          <p className="eyebrow">Virtual conference platform</p>
          <h1>Conference Circuits</h1>
          <h2 className="circuit-mission-heading">Meet the companies. Find your next idea.</h2>
          <p className="lead circuit-mission-copy">We handpick microcap companies from GeoInvesting and the MS Microcaps Quality Index for live virtual conferences. Hear directly from management, ask your questions live, and join from anywhere around the world.</p>
          <p className="circuit-mission-formats">Company presentations, fireside chats, investor pitches, expert insights, and roundtables.</p>
          <div className="circuit-join-heading">
            <div><p className="eyebrow">Free Conference Access & Premium Benefits</p><h2>Everyone can attend for free.</h2></div>
            <p><strong>All attendees</strong>, including subscribers to any of our services, must register. One registration covers both days.</p>
          </div>
          <div className="circuit-access">
            <article className="circuit-access-free">
              <span className="access-tag">All Attendees · Free Registration</span>
              <h2>Come for the conversation.</h2>
              <ul className="circuit-access-benefits">
                <li>Attend live company presentations and investor pitches</li>
                <li>Ask questions during moderated Q&amp;A</li>
                <li>Explore pre-conference research assets</li>
              </ul>
              <button type="button" className="access-cta" data-free-pass>Register to Attend for Free →</button>
            </article>
            <article className="member">
              <span className="access-tag">Additional benefits with any paid subscription in our ecosystem</span>
              <h2>Keep researching after the event.</h2>
              <ul className="circuit-access-benefits">
                <li>Everything available to all attendees</li>
                <li>Access to the paid offering you subscribe to, plus all post-conference research assets</li>
                <li>Unembargoed access to conference replays</li>
              </ul>
              <button type="button" className="access-cta" data-free-pass>Register to Attend for Free →</button><a href="/products/" className="access-cta">After you register, explore our Premium ecosystem →</a>
            </article>
          </div>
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

      <section className="conference-lower shell">
        <div className="conference-columns conference-columns-single">
          <article className="conference-panel conference-panel-dark">
            <p className="eyebrow">Upcoming two-day virtual conference</p>
            <h2>{event.dateLabel}</h2>
            <p>Two days of company sessions, investor insights, and fireside chats. One free registration covers both days, December 15 and 16, 2026.</p>
            <div className="conference-mini-agenda">
              <p><strong>Day 1 · December 15, 2026</strong></p>
              <div className="company-mini-grid">
                {event.participants.filter(p => p.day === 1).map((p, i) => (
                  <div key={i} className={['company-mini', p.placeholder && 'surprise-company', Boolean(p.name || p.presenter) && 'company-mini-pitch'].filter(Boolean).join(' ')}>
                    <strong>{p.placeholder ? 'Surprise Company' : (p.name || p.presenter || p.ticker)}</strong>
                    {p.displayTicker && <small className="company-mini-secondary">OTC: {p.displayTicker}</small>}
                    {p.pitches
                      ? <><small>{p.type} · {p.topic}</small><span className="company-mini-pitch-stocks">{p.pitches.map(s => `${s.name} (${s.ticker})`).join(' · ')}</span></>
                      : p.presenter
                        ? <small>{p.type}</small>
                        : <small>{p.placeholder ? 'To be announced' : p.type}</small>
                    }
                  </div>
                ))}
              </div>
              <p><strong>Day 2 · December 16, 2026</strong></p>
              <div className="company-mini-grid">
                {event.participants.filter(p => p.day === 2).map((p, i) => (
                  <div key={i} className={['company-mini', p.placeholder && 'surprise-company', Boolean(p.name || p.presenter) && 'company-mini-pitch'].filter(Boolean).join(' ')}>
                    <strong>{p.placeholder ? 'Surprise Company' : (p.name || p.presenter || p.ticker)}</strong>
                    {p.displayTicker && <small className="company-mini-secondary">OTC: {p.displayTicker}</small>}
                    {p.pitches
                      ? <><small>{p.type} · {p.topic}</small><span className="company-mini-pitch-stocks">{p.pitches.map(s => `${s.name} (${s.ticker})`).join(' · ')}</span></>
                      : p.presenter
                        ? <small>{p.type} · MS Microcaps / GeoInvesting Analyst</small>
                        : <small>{p.placeholder ? 'To be announced' : p.type}</small>
                    }
                  </div>
                ))}
              </div>
            </div>
            <p className="inline-note">View the schedule on the Event page.</p>
            <div className="hero-actions">
              <a href="/conferences/december-2026/" className="btn btn-gold btn-small">View Two-Day Schedule <Icon name="arrow" size={17} /></a>
               
            </div>
            <ConferenceCTA compact />
          </article>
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
