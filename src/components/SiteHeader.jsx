import Icon from './Icon.jsx';
import { conferenceNav } from '../data/events.js';
export default function SiteHeader({ pathname = '/' }) {
  const active = pathname.startsWith('/conferences/february-2027/') ? '/conferences/in-person/' : pathname.startsWith('/conferences/january-2027/') ? '/conferences/virtual/' : pathname.startsWith('/conferences/december-2026/') ? '/conferences/archive/' : pathname;
  const links = conferenceNav.map(item => <a key={item.href} href={item.href} aria-current={active === item.href ? 'page' : undefined}>{item.title}</a>);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-head"><div className="header-inner shell">
      <a className="brand-logo conference-wordmark" href="/conferences/" aria-label="Microcap Conferences by MS Microcaps and GeoInvesting, powered by InfoArb Monitor">
        <span className="conference-wordmark-title">Microcap Conferences</span><span className="conference-wordmark-subtitle"><span>MS Microcaps + GeoInvesting</span><span className="conference-powered-by">Powered by <strong>InfoArb Monitor</strong></span></span>
      </a>
      <nav className="nav" id="primary-nav" aria-label="Main navigation">
        <details className="nav-circuit" id="circuit-dropdown"><summary className="nav-circuit-trigger">Conferences <Icon name="chevron" size={15}/></summary>
          <div className="circuit-menu circuit-menu-focused"><div className="circuit-menu-platform"><nav className="circuit-menu-shortcuts" aria-label="Conference sections">{links}</nav></div><div className="circuit-menu-feature"><h3>Upcoming Conferences</h3><p>Explore the next virtual and in-person events.</p><a className="btn btn-gold btn-small" href="/conferences/#upcoming">View upcoming events →</a></div></div>
        </details>
        <a className="mobile-conference-link" href="/conferences/">Conferences</a>
        <a className="monitor-return-cta" href="https://infoarb.io/"><span aria-hidden="true">←</span> Back to InfoArb Monitor</a>
        <a className="header-pass-cta header-pass-mobile" href="/conferences/#upcoming">Upcoming Conferences</a>
      </nav>
    </div></header>
    <nav className="circuit-subnav circuit-subnav-scroll" aria-label="Conference sections"><div className="circuit-subnav-frame">
      <button type="button" className="circuit-scroll-arrow circuit-scroll-prev" data-circuit-scroll="-1" aria-label="Scroll conference tabs left" aria-controls="conference-tab-strip"><span aria-hidden="true"/></button>
      <div className="shell circuit-subnav-inner" id="conference-tab-strip">{links}<a className="header-pass-cta subnav-pass-cta" href="/conferences/#upcoming">Upcoming Conferences</a></div>
      <button type="button" className="circuit-scroll-arrow circuit-scroll-next" data-circuit-scroll="1" aria-label="Scroll conference tabs right" aria-controls="conference-tab-strip"><span aria-hidden="true"/></button>
    </div></nav>
  </>;
}
