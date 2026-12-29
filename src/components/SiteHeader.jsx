import { conferenceNav } from '../data/events.js';
export default function SiteHeader({ pathname = '/' }) {
  const active = pathname.startsWith('/conferences/january-2027/') || pathname.startsWith('/conferences/post-conference-one-on-ones/') ? '/conferences/january-2027/' : pathname.startsWith('/conferences/december-2026/') || pathname.startsWith('/conferences/archive/') ? '/conferences/archive/' : pathname === '/products/' ? '/products/' : pathname==='/' || pathname.startsWith('/conferences/') ? '/conferences/' : pathname;
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-head"><div className="header-inner shell">
      <a className="brand-logo conference-wordmark" href="/conferences/" aria-label="Microcap Conferences by MS Microcaps and GeoInvesting, powered by InfoArb Monitor">
        <span className="conference-wordmark-title">Microcap Conferences</span><span className="conference-wordmark-subtitle"><span>MS Microcaps + GeoInvesting</span><span className="conference-powered-by">Powered by <strong>InfoArb Monitor</strong></span></span>
      </a>
      <a className="series-monitor-return" href="https://infoarb.io/"><span aria-hidden="true">←</span> InfoArb Monitor</a>
    </div></header>
    <nav className="circuit-subnav series-main-nav" aria-label="Main navigation"><div className="shell circuit-subnav-inner">
      {conferenceNav.map(item=><a key={item.href} href={item.href} aria-current={active===item.href?'page':undefined}>{item.title}</a>)}
    </div></nav>
  </>;
}
