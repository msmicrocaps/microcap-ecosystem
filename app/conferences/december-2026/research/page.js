import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import { decemberSessionId, decemberSessionReplayHref } from '@/lib/december-replays.js';
import { event } from '@/data/site.js';
import { availableResearchPdfs } from '@/lib/research-pdfs.js';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Conference Research Hub',
  description: 'Company research matrix for the December 15\u201316, 2026 conference, including InfoArb Monitor company news feeds.',
  pathname: '/conferences/december-2026/research/'
});

const industries = {'SYRA':'Population Health, Behavioral Health, and Workforce Solutions','POWW':'Outdoor marketplace','INX.V':'Customer experience analytics','CNO.V':'Advanced materials','ASYS':'Semiconductor equipment','TGEN':'Natural Gas Cooling Solutions for Data Centers','ELWT':'Managed fiber internet','BOF':'Food products'};
const companyNames = {
  'SYRA': 'Syra Health Corp.',
  'POWW': 'Outdoor Holding Company',
  'INX.V': 'Intouch Insight Ltd.',
  'CNO.V': 'California Nanotechnologies Corp.',
  'ASYS': 'Amtech Systems',
  'TGEN': 'Tecogen Inc.',
  'ELWT': 'Elauwit Connection Inc.',
  'BOF': 'BranchOut Food'
};

export default async function ResearchPage() {
  const available = new Set(await availableResearchPdfs());
  const companies = event.participants
    .filter(p => p.ticker || p.name || p.presenter)
    .map(p => ({
      ...p,
      companyName: p.name
        ? `${p.name} · ${p.topic}`
        : (p.presenter ? 'Investor Pitch' : (companyNames[p.ticker] || p.ticker))
    }));

  return (
    <div className="shell">
      <header className="pagehead">
        <p className="eyebrow line">December 2026 Conference Research</p>
        <h1>Research the Companies Before You Meet Them</h1>
        <p className="lead">Explore our company one-pagers from the December 2026 conference, available to everyone without registration.</p>
      </header>
      <section className="research-future-banner" aria-label="Research for future conferences">
        <div><h2>Our research continues with every upcoming conference.</h2><p>We're preparing company research for every upcoming conference, so you can get familiar with the businesses before hearing from management.</p></div>
        <a className="btn btn-gold" href="/conferences/#upcoming">View Upcoming Conferences →</a>
      </section>
      <div className="section-heading"><h2>December 2026 company one-pagers</h2></div>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="research-view-panel research-company-list">
          <div className="research-table-wrapper">
            <table className="research-table">
              <thead>
                <tr>
                  <th>Company / Session</th>
                  <th>1-Year Chart</th>
                  <th>Company One-Pager</th>
                  <th>Company News on InfoArb Monitor</th><th>Replay</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((p, i) => (
                  <tr key={i} id={'research-'+decemberSessionId(p.day,p)}>
                    <td>
                      {p.presenter || p.name ? (
                        <>
                          <strong>{p.presenter || p.name}</strong>
                          {p.presenter && <p className="research-company-name">MS Microcaps / GeoInvesting Analyst</p>}
                          {p.name && <p className="research-company-name">{p.organization} · {p.topic}</p>}
                        </>
                      ) : (
                        <>
                          <strong>{p.ticker}</strong>
                          {p.displayTicker && <p className="research-company-name">OTC: {p.displayTicker}</p>}
                          <p className="research-company-name">{p.companyName}</p>
                          {industries[p.ticker] && <p className="research-company-name">{industries[p.ticker]}</p>}
                        </>
                      )}
                      {p.pitches && <p className="research-pitched-stocks">Featuring {p.pitches.map(item => `${item.name} (${item.ticker})`).join(' · ')}</p>}
                      <p className="research-confirmed-caption">Day {p.day} · {p.type}</p>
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
                              {p.presenter ? 'Investor pitch' : ''}
                            </span>
                        }
                      </div>
                    </td>
                    <td>
                      {p.ticker && available.has(p.ticker==='INX.V'?'INXSF':p.ticker) ? <div className="public-research-actions"><a className="btn btn-primary btn-small" target="_blank" rel="noopener noreferrer" href={'/api/research-pdf?symbol='+encodeURIComponent(p.ticker==='INX.V'?'INXSF':p.ticker)}>Read One-Pager ↗</a><a className="link-arrow" href={'/api/research-pdf?symbol='+encodeURIComponent(p.ticker==='INX.V'?'INXSF':p.ticker)+'&download=1'}>Download PDF</a></div> : <span className="research-chart-pending">{p.ticker ? 'One-pager not available yet' : 'No company one-pager'}</span>}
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
                          {'No company news available'}
                        </span>
                      )}
                    </td>
                    <td><a className="link-arrow" href={decemberSessionReplayHref(decemberSessionId(p.day,p))}>Replay access →</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="inline-note" style={{ marginTop: 16 }}>December one-pagers are available without registration. Company news links are available publicly through InfoArb Monitor.</p>
        </div>
      </section>

      <section className="section-tight"><a className="btn btn-secondary" href="/conferences/december-2026/">Back to December Conference Details →</a> <a className="link-arrow" href="/products/">Our Products →</a></section>
    </div>
  );
}
