import Icon from './Icon.jsx';
import { event } from '../data/site.js';
import { archiveSessions } from '../data/archiveCatalog.js';
import ConferenceLandingClient from './ConferenceLandingClient.jsx';

const examples = [
  { category: 'Company Presentations', label: 'IEH Corporation company presentation with David Offerman', thumbTitle: 'IEH Corporation', thumbMeta: 'IEHC · David Offerman, Chairman & CEO', headline: 'Electronic connectors', detail: "David Offerman discusses IEH's electronic connector business and the markets it serves.", id: '1063132933' },
  { category: 'Stock Pitches', label: 'Diego La Torre stock pitch on Wi2Wi', thumbTitle: 'Wi2Wi · YTY.V', thumbMeta: 'Pitch by Diego La Torre', headline: 'Timing components turnaround', detail: 'Margin recovery, production capacity and execution considerations.', id: '1241696757' },
  { category: 'Investor Insights', label: 'Kris Tuttle of IPO Candy investor journey', thumbTitle: 'Kris Tuttle', thumbMeta: 'Founder, IPO Candy', headline: 'The investor journey', detail: 'Investing philosophy, experiences and perspective on opportunities.', id: '1062901775' },
  { category: 'Roundtables', label: 'AI memory stocks bull versus bear roundtable', thumbTitle: 'AI Memory Stocks', thumbMeta: 'Bull vs. Bear', headline: 'The memory investment debate', detail: 'The industry cycle, AI demand and investing implications.', id: '1216521851' },
  { category: 'Expert Insights', label: 'John Sutter on the Andrew Left conviction', thumbTitle: 'John Sutter', thumbMeta: 'Andrew Left conviction', headline: 'Short-selling legal perspectives', detail: 'Trading disclosures, research commentary and legal questions.', id: '1200500726' }
];

const samples = examples.map(e => ({ ...e, session: archiveSessions.find(s => s.vimeoId === e.id) }));
const companies = event.participants.filter(p => p.ticker);

export default function ConferenceLandingV2() {
  return (
    <div className="circuit-page overview-v2">
      <section className="circuit-hero">
        <div className="shell">
          <h1>Conference Circuits</h1>
          <div className="v2-join-intro"><strong>Two ways to join: Free or Premium.</strong><a href="#two-ways-to-join">See what’s included <span aria-hidden="true">↓</span></a></div>
          <h2 className="circuit-mission-heading">Meet the companies. Find your next idea.</h2>
          <p className="lead circuit-mission-copy">We handpick microcap companies from GeoInvesting and the MS Microcaps Quality Index for live virtual conferences. Hear directly from management, ask your questions live, and join from anywhere around the world.</p>
          <div className="circuit-join-heading" id="two-ways-to-join">
            <h2>Choose Your Access</h2>
          </div>
          <div className="v2-access-comparison">
            <table className="v2-access-table" aria-label="Compare free and premium conference access">
              <colgroup><col className="v2-benefit-col" /><col className="v2-free-col" /><col className="v2-premium-col" /></colgroup>
              <thead><tr><th scope="col">What you get</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead>
              <tbody>
                {[
                  ['Live conference sessions', true],
                  ['Moderated Q&A', true],
                  ['Pre-conference research', true],
                  ['All post-conference research', false],
                  ['Replays without an embargo', false],
                  ['All Research', false]
                ].map(([benefit, free]) => (
                  <tr key={benefit}>
                    <th scope="row">{benefit}</th>
                    <td><span className={free ? 'v2-included' : 'v2-not-included'} role="img" aria-label={free ? 'Included' : 'Not included'}>{free ? '✓' : '—'}</span></td>
                    <td><span className="v2-included" role="img" aria-label="Included">✓</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="v2-comparison-footer">
              <div className="v2-comparison-actions">
                <button type="button" className="btn btn-primary" data-free-pass>Get your free pass →</button>
                <a href="/products/" className="btn btn-gold">Explore paid offerings →</a>
              </div>
              <p>Any paid subscription in our ecosystem includes full Conference Circuit access.</p>
            </div>
          </div>
          <aside className="v2-research-card" aria-labelledby="v2-research-title">
            <div>
              <h2 id="v2-research-title">Get Your Free Pre-Conference Research</h2>
              <p>Register for the December 15–16, 2026 virtual conference to access complimentary company research.</p>
            </div>
            <div className="v2-research-actions">
              <a href="/conferences/december-2026/research/" className="btn btn-primary">Get Your Free Research <Icon name="arrow" size={17} /></a>
              <a href="/conferences/december-2026/research/assets/" className="v2-research-existing">Already registered? Access your research</a>
            </div>
          </aside>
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
            <p className="eyebrow">Upcoming Conference</p>
            <h2>{event.dateLabel}</h2>
            <p>Two days of company sessions, investor insights, and fireside chats. One free registration covers both days, December 15 and 16, 2026.</p>
            <div className="conference-mini-agenda">
              <p><strong>Day 1 · December 15, 2026</strong></p>
              <div className="company-mini-grid">
                {event.participants.filter(p => p.day === 1).map((p, i) => (
                  <div key={i} className={['company-mini', Boolean(p.name || p.presenter) && 'company-mini-pitch'].filter(Boolean).join(' ')}>
                    <strong>{p.placeholder ? 'TBD' : (p.name || p.presenter || p.displayTicker || p.ticker)}</strong>
                    {p.pitches
                      ? <><small>{p.type} · {p.topic}</small><span className="company-mini-pitch-stocks">{p.pitches.map(s => `${s.name} (${s.ticker})`).join(' · ')}</span></>
                      : p.presenter
                        ? <small>{p.type}</small>
                        : <small>{p.placeholder ? 'Company to be announced' : p.type}</small>
                    }
                  </div>
                ))}
              </div>
              <p><strong>Day 2 · December 16, 2026</strong></p>
              <div className="company-mini-grid">
                {event.participants.filter(p => p.day === 2).map((p, i) => (
                  <div key={i} className={['company-mini', Boolean(p.name || p.presenter) && 'company-mini-pitch'].filter(Boolean).join(' ')}>
                    <strong>{p.placeholder ? 'TBD' : (p.name || p.presenter || p.displayTicker || p.ticker)}</strong>
                    {p.pitches
                      ? <><small>{p.type} · {p.topic}</small><span className="company-mini-pitch-stocks">{p.pitches.map(s => `${s.name} (${s.ticker})`).join(' · ')}</span></>
                      : p.presenter
                        ? <small>{p.type} · MS Microcaps / GeoInvesting Analyst</small>
                        : <small>{p.placeholder ? 'Company to be announced' : p.type}</small>
                    }
                  </div>
                ))}
              </div>
            </div>
            <p className="inline-note">The lineup is being finalized. Specific session times will be announced soon.</p>
            <div className="hero-actions">
              <a href="/conferences/december-2026/" className="btn btn-gold btn-small">View Two-Day Schedule <Icon name="arrow" size={17} /></a>
              <button type="button" className="btn btn-outline-light btn-small" data-free-pass>Get Free Pass</button>
            </div>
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
