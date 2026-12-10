import ConferenceCTA from '@/components/ConferenceCTA.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import ResearchRegistration from '@/components/ResearchRegistration.jsx';
import ResearchHubClient from './ResearchHubClient.jsx';
import { event } from '@/data/site.js';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Conference Research Hub',
  description: 'Company research matrix for the December 15\u201316, 2026 conference, including InfoArb Monitor company news feeds.',
  pathname: '/conferences/december-2026/research/'
});

const industries = {'SYRA':'Population Health, Behavioral Health, and Workforce Solutions','POWW':'Outdoor marketplace','INX.V':'Customer experience analytics','CNO.V':'Advanced materials','ASYS':'Semiconductor equipment','ELWT':'Managed fiber internet','BOF':'Food products'};
const companyNames = {
  'SYRA': 'Syra Health Corp.',
  'POWW': 'Outdoor Holding Company',
  'INX.V': 'Intouch Insight Ltd.',
  'CNO.V': 'California Nanotechnologies Corp.',
  'ASYS': 'Amtech Systems',
  'ELWT': 'Elauwit Connection Inc.',
  'BOF': 'BranchOut Food'
};

export default function ResearchPage() {
  const companies = event.participants
    .filter(p => p.ticker || p.name || p.presenter || p.placeholder)
    .map(p => ({
      ...p,
      companyName: p.name
        ? `${p.name} · ${p.topic}`
        : (p.presenter ? 'TBD' : (p.placeholder ? 'Surprise Company' : (companyNames[p.ticker] || p.ticker)))
    }));

  return (
    <div className="shell">
      <section className="research-hub-hero" aria-label="Conference research and attendee access">
        <div className="pagehead research-hub-intro">
          <p className="eyebrow line">Conference Circuit / December 15–16, 2026 / Research</p>
          <h1>Conference Research Hub</h1>
          <p className="lead">Explore the participating companies and company news below. Everyone can attend for free, including subscribers to any of our services. One registration covers both days.</p>
          <p>Any paid subscription in our ecosystem includes additional conference research and post-conference benefits. <a href="/products/" className="link-arrow">After you register, explore our Premium ecosystem →</a></p>
          <p className="research-password-notice"><strong>Your research access password is provided in your registration confirmation on this website. Save it for use on another device.</strong></p>
        </div>
        <aside className="research-hub-access" aria-labelledby="hub-access-title">
          <p className="eyebrow">Complimentary attendee research</p>
          <h2 id="hub-access-title">Unlock Pre-Conference Research</h2>
          <p><strong>All attendees</strong>, including subscribers to any of our services, must register for the conference. Your free pass includes complimentary pre-conference research. No paid subscription required.</p>
          <button type="button" className="btn btn-primary research-hub-register" data-research-cta data-research-registration>
            Register to Attend for Free <Icon name="arrow" size={17} />
          </button>
          <div className="research-hub-login">
            <h3>Already registered?</h3>
            <p>Enter your research access password. This browser can remember your access for up to 30 days.</p>
            <form id="hub-research-password-form">
              <label htmlFor="hub-research-password">Research access password</label>
              <p id="hub-research-feedback" role="alert" aria-live="polite" hidden></p>
              <div className="research-password-row">
                <input id="hub-research-password" name="password" type="password" autoComplete="current-password" required />
                <button type="button" id="hub-password-visibility" aria-label="Show password" aria-pressed="false">Show</button>
              </div>
              <button className="btn btn-primary" type="submit">Go To Pre-Conference Research <Icon name="arrow" size={16} /></button>
            </form>
          </div>
          <div className="research-hub-unlocked" id="hub-research-unlocked" hidden>
            <p><strong>Research access is unlocked in this browser.</strong></p>
            <a className="btn btn-primary" href="/conferences/december-2026/research/assets/">Go To Pre-Conference Research <Icon name="arrow" size={17} /></a>
          </div>
        </aside>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="research-view-panel research-company-list">
          <div className="research-table-wrapper">
            <table className="research-table">
              <thead>
                <tr>
                  <th>Company / Session</th>
                  <th>1-Year Chart</th>
                  <th>Pre-Conference Research Assets</th>
                  <th>Company News on InfoArb Monitor</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((p, i) => (
                  <tr key={i}>
                    <td>
                      {p.presenter || p.name ? (
                        <>
                          <strong>{p.presenter || p.name}</strong>
                          {p.presenter && <p className="research-company-name">MS Microcaps / GeoInvesting Analyst</p>}
                          {p.name && <p className="research-company-name">{p.organization} · {p.topic}</p>}
                        </>
                      ) : (
                        <>
                          <strong className={p.placeholder ? 'surprise-label' : undefined}>{p.placeholder ? 'Surprise Company' : p.ticker}</strong>
                          {p.displayTicker && <p className="research-company-name">OTC: {p.displayTicker}</p>}
                          <p className="research-company-name">{p.placeholder ? 'Infrastructure · To be announced' : p.companyName}</p>
                          {industries[p.ticker] && <p className="research-company-name">{industries[p.ticker]}</p>}
                        </>
                      )}
                      {p.pitches && <p className="research-pitched-stocks">Featuring {p.pitches.map(item => `${item.name} (${item.ticker})`).join(' · ')}</p>}
                      <p className="research-confirmed-caption">Day {p.day} · {p.placeholder ? 'Session to be confirmed' : p.type}</p>
                    </td>
                    <td className="research-chart-cell">
                      <span className="research-mobile-chart-label">1-Year Price Chart</span>
                      <div className="research-mini-chart">
                        {p.ticker
                          ? <img
                              src={`/api/fmp-mini-chart?symbol=${encodeURIComponent(p.ticker === 'INX.V' ? 'INXSF' : p.ticker)}`}
                              alt={`One-year price chart for ${p.companyName}; date and availability shown in chart`}
                              width="220" height="76" loading="lazy" decoding="async"
                            />
                          : <span className="research-chart-pending">
                              {p.presenter ? 'Pitch revealed during conference' : (p.placeholder ? 'Company to be announced' : '')}
                            </span>
                        }
                      </div>
                    </td>
                    <td>
                      {p.name ? null : p.presenter ? <span className="research-chart-pending">Revealed during conference</span> : p.placeholder ? <span className="research-chart-pending">To be announced</span> : <div className="asset-badges">
                        <button
                          type="button"
                          className="research-asset-cta"
                          data-research-cta
                          data-research-registration
                          aria-label={`Register to attend for free and access pre-conference research`}
                        >
                          Register to Attend for Free <Icon name="arrow" size={15} />
                        </button>
                      </div>}
                    </td>
                    <td className="research-news-cell">
                      {p.pitches?.length ? (
                        <div className="research-pitch-news-list" aria-label="Company news for James Sbrolla's session">
                          {p.pitches.map(item => (
                            <a
                              key={item.ticker}
                              className="research-pitch-news-link"
                              href={`https://monitor.infoarb.io/news-feed?sortType=date&sortOrder=desc&symbol=${encodeURIComponent(item.ticker)}`}
                              target="_blank" rel="noopener noreferrer"
                            >
                              <span>{item.name} ({item.ticker})</span>
                              <span className="research-pitch-news-action">News <Icon name="external" size={14} /></span>
                            </a>
                          ))}
                        </div>
                      ) : p.ticker ? (
                        <a
                          className="profile-link"
                          href={`https://monitor.infoarb.io/news-feed?sortType=date&sortOrder=desc&symbol=${encodeURIComponent(p.ticker)}`}
                          target="_blank" rel="noopener noreferrer"
                        >
                          View All News <Icon name="external" size={16} />
                        </a>
                      ) : (
                        <span className="research-chart-pending research-news-unavailable">
                          {p.presenter ? 'Pitch revealed during conference' : (p.placeholder ? 'Company to be announced' : 'No company news available')}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="inline-note" style={{ marginTop: 16 }}>Registered attendees can unlock the protected research area using their conference research password. Company news links are available publicly through InfoArb Monitor.</p>
        </div>
      </section>

      <ConferenceCTA research />
      <ResearchRegistration />
      <ResearchHubClient />
    </div>
  );
}
