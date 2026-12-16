import ConferenceCTA from '@/components/ConferenceCTA.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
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
  TGEN: { name: 'Tecogen Inc.', focus: 'Natural gas-powered cooling and cogeneration systems' },
  ELWT: { name: 'Elauwit Connection Inc.', focus: 'Managed fiber internet and Wi-Fi networks for multifamily properties' },
  BOF: { name: 'BranchOut Food', focus: 'Dried fruit and vegetable products' }
};

export default function December2026Page() {
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Conference Circuit · December 15–16, 2026</p>
        <h1>Meet the companies. Ask better questions.</h1>
        <p className="lead">Join our two-day virtual conference on December 15 and 16, 2026. See the participating companies and session formats below. See the schedule below.</p>
        <ConferenceCTA />
      </div>
      <div className="event-banner">
        <div>
          <p className="eyebrow" style={{ color: '#f3c776' }}>Two-day virtual conference</p>
          <h2>December 15–16, 2026</h2>
          <p>Daily program 10:30 AM–3:30 PM ET</p>
        </div>
      </div>
      <section className="section event-agenda-section" id="schedule">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Conference program</p>
            <h2>Two days of conversations and presentations</h2>
          </div>
          <span className="chip">All times ET</span>
        </div>
        <p className="inline-note">Each day includes opening remarks, expert and investor insights, and company sessions. Session times are subject to change.</p>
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
      <section className="section-tight" id="registration">
        <div className="join-header event-join-header">
          <div><p className="eyebrow">Free Conference Access & Premium Benefits</p><h2>Everyone can attend for free.</h2></div>
          <p><strong>All attendees</strong>, including subscribers to any of our services, must register. One registration covers both days.</p>
        </div>
        <div className="join-grid">
          <article className="join-card join-free">
            <div className="join-card-top"><p className="eyebrow">All Attendees</p><span className="chip">No paid subscription required</span></div>
            <h3>Come for the conversation.</h3>
            <ul>
              <li>Attend company presentations, fireside chats and investor insights across both days</li>
              <li>Submit questions during moderated Q&amp;A</li>
              <li>Explore pre-conference research assets</li>
            </ul>
            <button type="button" data-free-pass className="join-cta">Register to Attend for Free <Icon name="arrow" size={17} /></button>
          </article>
          <article className="join-card join-member">
            <div className="join-card-top"><p className="eyebrow">Additional benefits with any paid subscription in our ecosystem</p></div>
            <h3>Keep researching after the event.</h3>
            <ul>
              <li>Everything available to all attendees</li>
              <li>Access to the paid offering you subscribe to, plus all post-conference research assets</li>
              <li>Unembargoed access to conference replays</li>
            </ul>
            <button type="button" data-free-pass className="join-cta">Register to Attend for Free <Icon name="arrow" size={17} /></button><a href="/products/" className="join-cta">After you register, explore our Premium ecosystem <Icon name="arrow" size={17} /></a>
            <p className="join-footnote">A subscription to any paid offering includes full Conference Circuit access.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
