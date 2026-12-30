import { decemberReplayData, decemberReplayListUrl, decemberSessionReplayHref, decemberSessionResearchHref } from '@/lib/december-replays.js';
export const dynamic = 'force-dynamic';
import { pageMetadata } from '@/lib/metadata.js';
import { availableResearchPdfs } from '@/lib/research-pdfs.js';
import { conferenceSchedule } from '@/data/site.js';
import DecemberOneOnOneForm from '@/components/DecemberOneOnOneForm.jsx';
import OtherCompanySuggestionsForm from '@/components/OtherCompanySuggestionsForm.jsx';

export const metadata = pageMetadata({
  title: 'December 2026: Post-Conference One-on-Ones',
  description: 'Request virtual one-on-one conversations with December conference management teams, explore sessions, replays and research.',
  pathname: '/conferences/december-2026/'
});

const companyInfo = {
  POWW: { name: 'Outdoor Holding Company', focus: 'Online marketplace for firearms, ammunition and accessories' },
  'INX.V': { name: 'Intouch Insight', focus: 'Customer experience analytics' },
  SYRA: { name: 'Syra Health', focus: 'Population Health, Behavioral Health, and Workforce Solutions' },
  'CNO.V': { name: 'California Nanotechnologies', focus: 'Advanced materials' },
  ASYS: { name: 'Amtech Systems', focus: 'Semiconductor equipment' },
  TGEN: { name: 'Tecogen Inc.', focus: 'Natural Gas Cooling Solutions for Data Centers' },
  ELWT: { name: 'Elauwit Connection Inc.', focus: 'Managed fiber internet and Wi-Fi networks for multifamily properties' },
  BOF: { name: 'BranchOut Food', focus: 'Dried fruit and vegetable products' }
};

export default async function December2026Page() {
  const {sessions} = decemberReplayData();
  const available = new Set(await availableResearchPdfs());
  return (
    <div className="shell">
      <header className="pagehead december-details-head">
        <p className="eyebrow line">December 15–16, 2026 · Virtual Microcap Conference</p>
        <h1>December 2026: Post-Conference One-on-Ones</h1>
        <p className="lead">Following our December 15–16 Virtual Microcap Conference, we’re organizing virtual one-on-one conversations with the management teams that participated.</p>
        <p className="lead">Choose the companies you’d like to speak with, and we’ll do our best to arrange a meeting.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#request-one-on-one">Request a One-on-One →</a>
          <a className="btn btn-secondary" href={decemberReplayListUrl}>Watch Replays →</a>
          <a className="btn btn-secondary" href="/conferences/december-2026/research/">Explore Conference Research →</a>
        </div>
      </header>
      <section className="section-tight december-request-section" id="request-one-on-one" aria-labelledby="december-request-title">
        <div className="december-request-intro">
          <h2 id="december-request-title">Which Management Teams Would You Like to Meet?</h2>
          <p className="lead">Select one or more companies you’d be interested in meeting. We’ll contact you by email as we organize the sessions.</p>
        </div>
        <DecemberOneOnOneForm/>
      </section>
      <section className="section-tight other-company-suggestions" aria-labelledby="other-company-title">
        <div className="december-request-intro"><h2 id="other-company-title">Interested in Meeting Other Companies?</h2><p>Is there another microcap company whose management team you’d like to speak with? Let us know which companies interest you. We’ll consider your suggestions when organizing future investor conversations.</p></div>
        <OtherCompanySuggestionsForm/>
      </section>
      <section className="section-tight december-research-section" id="conference-research" aria-labelledby="december-research-title">
        <div className="section-heading"><h2 id="december-research-title">Research the Companies Before You Meet Them</h2></div>
        <p className="lead">Explore the company one-pagers from our December conference.</p>
        <div className="december-general-actions">
          <a className="btn btn-primary" href="/conferences/december-2026/research/">Explore Conference Research →</a>
          <a className="btn btn-secondary" href={decemberReplayListUrl}>Watch Replays →</a>
        </div>
        <div className="replay-grid december-session-grid" id="recordings">
          {sessions.map(s => {
            const researchHref = decemberSessionResearchHref(s, available);
            return (
              <article key={s.id} id={s.id} className="replay-card december-session-card">
                <span className="chip">{s.type}</span>
                <h3>{s.title}{s.ticker ? ' (' + s.ticker + (s.otc ? ' / ' + s.otc : '') + ')' : ''}</h3>
                <p className="replay-meta">December {s.day === 1 ? '15' : '16'}, 2026{s.presenter ? ' · ' + s.presenter : ''}</p>
                {s.topic && <p>{s.topic}</p>}
                <div className="december-session-actions">
                  {researchHref && <a className="btn btn-secondary btn-small" href={researchHref}>Conference Research</a>}
                  <a className="btn btn-primary btn-small" href={decemberSessionReplayHref(s.id)}>Replay</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section event-agenda-section" id="schedule">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Conference program</p>
            <h2>Two days of conversations and presentations</h2>
          </div>
          <span className="chip">All times ET</span>
        </div>
        <p className="inline-note">Each day included opening remarks, expert and investor insights, and company sessions.</p>
        <div className="event-agenda-grid">
          {conferenceSchedule.map(day => (
            <article key={day.day} className="event-agenda-day">
              <div className="event-agenda-day-heading">
                <p className="eyebrow">Day {day.day}</p>
                <h3>{day.label}</h3>
              </div>
              <div className="event-agenda-table-wrap">
                <table className="event-agenda-table">
                  <thead><tr><th scope="col">Time (ET)</th><th scope="col">Speaker / Company</th><th scope="col">Session</th></tr></thead>
                  <tbody>
                    {day.sessions.map((session, i) => (
                      <tr key={i}>
                        <td className="agenda-time">{session.time}</td>
                        <td>
                          {session.type === 'Investor Pitch' && session.title === 'Diego La Torre'
                            ? <><strong>{session.title}</strong><span className="agenda-detail">MS Microcaps / GeoInvesting Analyst</span></>
                            : session.ticker && companyInfo[session.ticker]
                              ? <>
                                  <strong>{companyInfo[session.ticker].name} ({session.ticker})</strong>
                                  {session.displayTicker && <span className="agenda-alias">OTC: {session.displayTicker}</span>}
                                  {companyInfo[session.ticker].focus && <span className="agenda-detail">{companyInfo[session.ticker].focus}</span>}
                                </>
                              : <><strong>{session.title}</strong>{session.detail && <span className="agenda-detail">{session.detail}</span>}</>
                          }
                        </td>
                        <td>{session.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-tight"><a className="btn btn-primary" href="/products/">Our Products →</a></section>
      <section className="section-tight" aria-label="Research for future conferences">
        <div className="research-future-banner december-future-research">
          <div><h2>Company research for every upcoming conference</h2><p>We're preparing company research for every upcoming conference, so you can get familiar with the businesses before hearing from management.</p></div>
          <a className="btn btn-gold" href="/conferences/#upcoming">View Upcoming Conferences →</a>
        </div>
      </section>
    </div>
  );
}
