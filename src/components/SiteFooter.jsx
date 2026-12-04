export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <a className="brand-logo footer-brand-logo" href="/" aria-label="MS Microcaps and GeoInvesting home">
            <img src="/assets/ms-geo-orbit-header.svg" alt="MS Microcaps and GeoInvesting" width="760" height="180" loading="lazy" decoding="async" />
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
