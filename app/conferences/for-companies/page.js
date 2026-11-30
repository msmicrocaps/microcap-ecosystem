import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import ForCompaniesClient from './ForCompaniesClient.jsx';

export const metadata = pageMetadata({
  title: 'For Companies \u00b7 Our Virtual Conferences',
  description: 'An introduction for selected public companies to MS Microcaps virtual conferences, including session formats, expectations and real presentation examples.',
  pathname: '/conferences/for-companies/'
});

const benefits = [
  { number: '01', title: 'Put your business in focus', copy: 'Give investors a clear picture of your products, customers, markets and plans, directly from management.' },
  { number: '02', title: 'Go beyond the press release', copy: 'Discuss recent developments, growth opportunities, operating priorities and the factors that could shape your business.' },
  { number: '03', title: 'Answer investor questions', copy: 'Our moderators help make the conversation useful, and investors can ask questions during the live session.' },
  { number: '04', title: 'Reach microcap investors', copy: 'Speak to investors who spend their time researching smaller public companies and looking for businesses they may not already know.' },
  { number: '05', title: 'Give investors a session to revisit', copy: 'Our conference video archive gives investors a way to watch past management sessions and revisit the discussion after the live event.' }
];

const stages = [
  { number: '01', title: 'Confirm the session', copy: 'We coordinate the session date, format, executive participants and practical requirements with your team.' },
  { number: '02', title: 'Get ready together', copy: 'We learn about your business in advance, work through the planned topics and coordinate any presentation materials.' },
  { number: '03', title: 'Join virtually', copy: 'Connect for the scheduled session through the event webinar. Participation is remote, without conference travel.' },
  { number: '04', title: 'Talk with investors', copy: 'Walk through the business or have a moderated discussion, with time for questions as the format allows.' },
  { number: '05', title: 'Make the session available afterward', copy: 'The recording gives investors who missed the live event an opportunity to hear your presentation and discussion.' }
];

const examples = [
  { id: '1241697911', company: 'Covalon Technologies', ticker: 'COV.V', presenter: 'Brent Ashton · CEO & Director', label: 'Management conversation', description: 'Watch a management team explain its business and answer questions in a previous conference session.', date: 'October 2026' },
  { id: '1063132933', company: 'IEH Corporation', ticker: 'IEHC', presenter: 'David Offerman · Chairman & CEO', label: 'Company presentation', description: 'Watch a previous company presentation to see the format firsthand.', date: 'March 2025' }
];

export default function ForCompaniesPage() {
  return (
    <div className="for-companies-page">
      <section className="fc-hero">
        <div className="shell fc-hero-inner">
          <div className="fc-hero-copy">
            <p className="fc-eyebrow">Conference Circuit / For Companies</p>
            <h1>Get your company in front of<br /><span>microcap investors.</span></h1>
            <p className="fc-hero-lead">What invited public companies can expect from an MS Microcaps virtual conference.</p>
            <p className="fc-hero-support">We bring executives together with investors who actively follow smaller public companies. You can explain your business, discuss the developments that matter, and answer questions directly.</p>
            <a href="#what-to-expect" className="fc-hero-link">What to expect <Icon name="arrow" size={18} /></a>
          </div>
          <div className="fc-hero-aside">
            <div className="fc-hero-aside-top"><span>THE FORMAT</span><Icon name="video" size={26} /></div>
            <p className="fc-hero-aside-title">Your company.<br />Your perspective.</p>
            <div className="fc-hero-divider"></div>
            <p>Virtual sessions · Management perspectives · Moderated discussion · Investor Q&amp;A</p>
            <div className="fc-hero-aside-foot"><span>MS Microcaps</span><span>GeoInvesting</span></div>
          </div>
        </div>
      </section>
      <section className="shell fc-section fc-about" aria-labelledby="fc-about-title">
        <div className="fc-section-label"><span className="fc-section-number">01 / THE PURPOSE</span></div>
        <div className="fc-about-layout">
          <div>
            <h2 id="fc-about-title">Let investors hear it from you.</h2>
            <p className="fc-lead">Investors want to understand the business behind the ticker. A live conversation gives management room to explain it.</p>
          </div>
          <div className="fc-about-right">
            <p>At GeoInvesting and MS Microcaps, we have spent years researching underfollowed companies. Our virtual conferences bring that curiosity into the room, giving management an opportunity to discuss its business with investors who are already interested in the microcap market.</p>
            <p>We select participating companies based on our research interests and the themes we want to explore with investors.</p>
          </div>
        </div>
      </section>
      <section className="fc-benefit-band" aria-labelledby="fc-benefits-title">
        <div className="shell">
          <div className="fc-section-label"><span className="fc-section-number">02 / WHY PARTICIPATE</span></div>
          <div className="fc-section-heading">
            <h2 id="fc-benefits-title">Why participate?</h2>
            <p>Give investors a closer look at your company, directly from the people running it.</p>
          </div>
          <div className="fc-benefits">
            {benefits.map(b => (
              <article key={b.number} className="fc-benefit">
                <span className="fc-benefit-number">{b.number}</span>
                <h3>{b.title}</h3>
                <p>{b.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="shell fc-section fc-formats" aria-labelledby="fc-formats-title">
        <div className="fc-section-label"><span className="fc-section-number">03 / SESSION FORMATS</span></div>
        <div className="fc-section-heading">
          <h2 id="fc-formats-title">How your session works</h2>
          <p>Choose a conversational fireside chat or a more structured presentation with investor questions.</p>
        </div>
        <div className="fc-format-grid">
          <article className="fc-format-card">
            <div className="fc-format-icon"><Icon name="video" size={29} /></div>
            <span className="fc-format-kicker">FORMAT A</span>
            <h3>Fireside Chat</h3>
            <p>A conversation led by our moderator, covering your business, industry, recent developments and management priorities. No formal slide deck is needed.</p>
            <span className="fc-format-foot">Conversation-led · Management Q&amp;A</span>
          </article>
          <article className="fc-format-card">
            <div className="fc-format-icon"><Icon name="screen" size={29} /></div>
            <span className="fc-format-kicker">FORMAT B</span>
            <h3>Company Presentation</h3>
            <p>Walk investors through your business using your own presentation materials, followed by questions and discussion.</p>
            <span className="fc-format-foot">Company-led · Presentation and discussion</span>
          </article>
        </div>
      </section>
      <section className="fc-process-band" id="what-to-expect" aria-labelledby="fc-process-title">
        <div className="shell">
          <div className="fc-section-label"><span className="fc-section-number">04 / WHAT TO EXPECT</span></div>
          <div className="fc-section-heading">
            <h2 id="fc-process-title">What to expect</h2>
            <p>We coordinate the details with your team so you know how the session will run.</p>
          </div>
          <div className="fc-process-list">
            {stages.map(s => (
              <div key={s.number} className="fc-process-step">
                <span className="fc-process-index">{s.number}</span>
                <div><h3>{s.title}</h3><p>{s.copy}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="shell fc-section fc-examples" aria-labelledby="fc-examples-title">
        <div className="fc-section-label"><span className="fc-section-number">05 / SEE THE EXPERIENCE</span></div>
        <div className="fc-section-heading fc-video-section-heading">
          <div><h2 id="fc-examples-title">See a conference session</h2><p>Watch management presentations from previous events to see the experience for yourself.</p></div>
          <a className="fc-text-link" href="/conferences/archive/">Explore the full video archive <Icon name="arrow" size={17} /></a>
        </div>
        <div className="fc-video-grid">
          {examples.map(e => (
            <article key={e.id} className="fc-video-card">
              <button type="button" className="fc-video-cover" data-company-video={e.id} data-company-title={e.company} aria-label={`Watch ${e.company} session`}>
                <span className="fc-video-tag">{e.label}</span>
                <span className="fc-video-play"><Icon name="play" size={32} /></span>
                <span className="fc-video-overlay"><strong>{e.company}</strong><span>{e.ticker} · {e.date}</span></span>
              </button>
              <div className="fc-video-info">
                <h3>{e.company}</h3>
                <p className="fc-video-presenter">{e.presenter}</p>
                <p>{e.description}</p>
                <button type="button" className="fc-watch-link" data-company-video={e.id} data-company-title={e.company}>Watch the session <Icon name="arrow" size={16} /></button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="fc-ecosystem-band" aria-labelledby="fc-ecosystem-title">
        <div className="shell fc-ecosystem-layout">
          <div>
            <div className="fc-section-label"><span className="fc-section-number">06 / THE BROADER ECOSYSTEM</span></div>
            <h2 id="fc-ecosystem-title">Part of the GeoInvesting and MS Microcaps ecosystem</h2>
            <p>Our conferences are one part of a broader effort to follow overlooked public companies. Through GeoInvesting, MS Microcaps, Cliff Notes, InfoArb Monitor and Skull Sessions, we research companies and share investor conversations throughout the year.</p>
          </div>
          <div className="fc-ecosystem-links">
            <div><strong>GeoInvesting</strong><span>Independent microcap research and company coverage</span></div>
            <div><strong>Microcap Investing Cliff Notes</strong><span>Research ideas and ongoing company updates</span></div>
            <div><strong>InfoArb Monitor</strong><span>Company news, filings, earnings calls and research tools</span></div>
            <div><strong>Conference Circuit &amp; Skull Sessions</strong><span>Management conversations and investor perspectives</span></div>
          </div>
        </div>
        <div className="shell fc-bottom">
          <p>We look forward to hearing more about your company.</p>
          <a href="/conferences/" className="fc-text-link">About our virtual conferences <Icon name="arrow" size={17} /></a>
        </div>
      </section>
      <dialog id="fc-video-dialog" className="archive-video-dialog" aria-labelledby="fc-video-dialog-title">
        <div className="archive-player-head">
          <div><p className="eyebrow">Conference Circuit / Recorded session</p><h2 id="fc-video-dialog-title">Previous conference session</h2></div>
          <button type="button" id="fc-video-close" aria-label="Close video">×</button>
        </div>
        <div className="archive-player-frame" id="fc-video-frame"></div>
      </dialog>
      <ForCompaniesClient />
    </div>
  );
}
