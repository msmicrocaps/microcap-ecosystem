export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <a className="footer-conference-wordmark" href="/" aria-label="Microcap Conferences by MS Microcaps and GeoInvesting, powered by InfoArb Monitor">
            <span className="footer-conference-title">Microcap Conferences</span>
            <span className="footer-conference-subtitle"><span>MS Microcaps + GeoInvesting</span><span className="conference-powered-by">Powered by <strong>InfoArb Monitor</strong></span></span>
          </a>
          <p>Virtual microcap conferences from MS Microcaps and GeoInvesting, with research, investor conversations and tools for discovering overlooked public companies (<a className="footer-infoarb-link" href="https://infoarb.io/">InfoArb.io</a>).</p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <a href="/products/">Our Products</a>
          <a href="/conferences/">Virtual Conferences</a>
        </div>
        <div>
          <p className="eyebrow">About</p>
          <a href="/about/">Our Story</a>
          <a href="/conferences/archive/">Conference Archive</a>
          <p className="eyebrow" style={{ marginTop: 16 }}>Legal</p>
          <a href="/disclaimer/">Disclaimer</a>
          <a href="/privacy/">Privacy Policy</a>
          <a href="/terms/">Terms of Use</a>
          <p className="footer-note">© {year} MS Microcaps.</p>
        </div>
      </div>
    </footer>
  );
}
