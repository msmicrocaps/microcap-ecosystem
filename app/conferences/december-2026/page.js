import { decemberReplayData } from '@/lib/december-replays.js';
export const dynamic = 'force-dynamic';
import { pageMetadata } from '@/lib/metadata.js';
import { event, conferenceSchedule } from '@/data/site.js';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Virtual Microcap Conference',
  description: 'December 15\u201316, 2026 virtual microcap conference with company presentations, fireside chats and investor pitches. View the conference schedule.',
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

export default function December2026Page() {
  const {sessions, availableCount} = decemberReplayData();
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Conference Circuit · Post-Conference One-on-Ones</p><h1>December 15–16, 2026 Virtual Microcap Conference</h1>
        <p className="lead">Eight microcap companies joined us over two days of presentations, fireside chats and investor insights.</p>
        <div className="hero-actions"><a className="btn btn-primary" href="/conferences/post-conference-one-on-ones/request/">Request a One-on-One →</a><a className="btn btn-secondary" href="#recordings">{availableCount ? 'Watch the replays' : 'Replay access'} →</a><a className="btn btn-secondary" href="/conferences/december-2026/research/">Explore conference research</a><a className="link-arrow" href="/conferences/#upcoming">Upcoming Conferences →</a></div>
      </div>
      <section className="section-tight" id="recordings">
        <div className="section-heading"><h2>Conference recordings</h2><span className="chip">{availableCount} public recordings</span></div>
        <p>{availableCount ? 'Watch the authorized public recordings below. Other sessions are listed pending public availability.' : 'Public replay availability is pending publication approval. Paid subscribers can check their subscription for early access. Existing attendee research access remains available.'}</p>
        <div className="replay-grid">{sessions.map(s=><article key={s.id} id={s.id} className="replay-card"><span className="chip">{s.type}</span><h3>{s.title}{s.ticker?' ('+s.ticker+(s.otc?' / '+s.otc:'')+')':''}</h3><p className="replay-meta">December {s.day===1?'15':'16'}, 2026{s.presenter?' · '+s.presenter:''}</p><p>{s.topic}</p>{s.published?<iframe title={s.title+' replay'} src={'https://player.vimeo.com/video/'+s.vimeoId} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen/>:<p className="inline-note">Public replay not yet available.</p>}{s.ticker&&<a className="link-arrow" href={'https://monitor.infoarb.io/news-feed?sortType=date&sortOrder=desc&symbol='+encodeURIComponent(s.ticker)}>Company news →</a>} <a className="link-arrow" href="/conferences/december-2026/research/">Conference research →</a></article>)}</div>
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
      <section className="section-tight"><a className="btn btn-primary" href="/products/">Explore our research ecosystem →</a></section>
    </div>
  );
}
