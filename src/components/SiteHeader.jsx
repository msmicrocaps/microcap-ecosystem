import Icon from './Icon.jsx';
import { event } from '../data/site.js';

export default function SiteHeader({ pathname = '/' }) {
  const isOverviewV2 = pathname === '/overview-v2/';
  const isConferences = pathname === '/' || isOverviewV2 || pathname.startsWith('/conferences/');
  const isQuickRegistration = pathname === '/conferences/quick-registration/';
  const isProducts = pathname === '/products/';
  const isLegal = ['/disclaimer/', '/privacy/', '/terms/'].includes(pathname);

  const circuitActive = isConferences;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-head">
        <div className="header-inner shell">
          <a className="brand-logo conference-wordmark" href="/" aria-label="Microcap Conferences by MS Microcaps and GeoInvesting, powered by InfoArb Monitor">
            <span className="conference-wordmark-title">Microcap Conferences</span>
            <span className="conference-wordmark-subtitle"><span>MS Microcaps + GeoInvesting</span><span className="conference-powered-by">Powered by <strong>InfoArb Monitor</strong></span></span>
          </a>
          <nav className="nav" id="primary-nav" aria-label="Main navigation">
            <details className="nav-circuit" id="circuit-dropdown">
              <summary className={['nav-circuit-trigger', circuitActive && 'is-active'].filter(Boolean).join(' ')}>
                Conferences <Icon name="chevron" size={15} />
              </summary>
              <div className="circuit-menu circuit-menu-focused">
                <div className="circuit-menu-platform">
                  <p className="circuit-menu-kicker">Discover the Circuit</p>
                  <a href="/conferences/" className="circuit-menu-primary"><span>About Our Conference Platform</span><Icon name="arrow" size={17} /></a>
                  <nav className="circuit-menu-shortcuts" aria-label="Other Conference Circuit pages">
                    <a href="/conferences/december-2026/">December 15–16, 2026 Event</a>
                    <a href="/conferences/december-2026/research/">Conference Research Hub</a>
                    <a href="/conferences/archive/">Past Conferences</a>
                    <a href="/products/">Our Ecosystem</a>
                    <a href="/conferences/quick-registration/">Quick Registration</a>
                  </nav>
                </div>
                <div className="circuit-menu-feature">
                  <p className="circuit-menu-kicker">Upcoming virtual conference</p>
                  <h3>December 15–16, 2026</h3>
                  <p>Everyone can attend for free. <strong>All attendees</strong>, including subscribers to any of our services, must register once for both days.</p>
                  <div className="ticker-strip">
                    {event.participants.filter(p => p.ticker && p.type !== 'Investor Pitch').map(p => (
                      <span key={p.ticker}>{p.ticker}</span>
                    ))}
                  </div>
                  <p className="circuit-feature-pitch">Expert Insights: James Sbrolla (BRM.V, YES.V, YAY.V) · Investor Pitch: Diego La Torre</p>
                  <div className="circuit-menu-actions">
                    <a className="btn btn-gold btn-small" href="/conferences/december-2026/">Event Details <Icon name="arrow" size={16} /></a>
                    <button type="button" className="btn btn-outline-light btn-small" data-free-pass>Register to Attend for Free</button>
                  </div>
                </div>
              </div>
            </details>
            <a
              className="mobile-conference-link"
              href="/"
              aria-current={isConferences ? 'page' : undefined}
            >
              Conferences
            </a>
            <a className="monitor-return-cta" href="https://infoarb.io/">
              <span aria-hidden="true">←</span> Back to InfoArb Monitor
            </a>
            <button
              type="button"
              className={`header-pass-cta${isConferences || isProducts ? ' header-pass-mobile' : ''}`}
              data-free-pass
              aria-label="Register to attend the December 15–16, 2026 conference for free"
            >
              Register to Attend for Free
            </button>
          </nav>
        </div>
      </header>

      {(isConferences || isProducts) && (
        <nav className="circuit-subnav circuit-subnav-scroll" aria-label="Conference Circuit sections">
          <div className="circuit-subnav-frame">
          <button type="button" className="circuit-scroll-arrow circuit-scroll-prev" data-circuit-scroll="-1" aria-label="Scroll conference tabs left" aria-controls="conference-tab-strip"><span aria-hidden="true" /></button>
          <div className="shell circuit-subnav-inner" id="conference-tab-strip">
            <a href="/conferences/" aria-current={pathname === '/conferences/' || isOverviewV2 ? 'page' : undefined}>About</a>
            <a href="/conferences/december-2026/" aria-current={pathname === '/conferences/december-2026/' ? 'page' : undefined}>December 15–16, 2026 Event</a>
            <a href="/conferences/december-2026/research/" aria-current={pathname.startsWith('/conferences/december-2026/research/') ? 'page' : undefined}>Conference Research Hub</a>
            <a href="/conferences/archive/" aria-current={pathname === '/conferences/archive/' ? 'page' : undefined}>Past Conferences</a>
            <a href="/products/" aria-current={pathname === '/products/' ? 'page' : undefined}>Our Ecosystem</a>
            <a href="/conferences/quick-registration/" aria-current={isQuickRegistration ? "page" : undefined}>Quick Registration</a>
            {!isQuickRegistration && <button type="button" className="header-pass-cta subnav-pass-cta" data-free-pass aria-label="Register to attend the December 15–16, 2026 conference for free">
              Register to Attend for Free
            </button>}
          </div>
          <button type="button" className="circuit-scroll-arrow circuit-scroll-next" data-circuit-scroll="1" aria-label="Scroll conference tabs right" aria-controls="conference-tab-strip"><span aria-hidden="true" /></button>
          </div>
        </nav>
      )}

      {isLegal && (
        <nav className="circuit-subnav legal-subnav" aria-label="Legal pages">
          <div className="shell circuit-subnav-inner">
            <a href="/disclaimer/" aria-current={pathname === '/disclaimer/' ? 'page' : undefined}>Disclaimer</a>
            <a href="/privacy/" aria-current={pathname === '/privacy/' ? 'page' : undefined}>Privacy Policy</a>
            <a href="/terms/" aria-current={pathname === '/terms/' ? 'page' : undefined}>Terms of Use</a>
          </div>
        </nav>
      )}
    </>
  );
}
