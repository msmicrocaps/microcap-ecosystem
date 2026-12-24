export default function ConferenceCTA({ compact = false }) {
  return <section className={`conference-universal-cta${compact ? ' is-compact' : ''}`} aria-label="Upcoming conferences">
    <div><h2>Explore upcoming conferences</h2><p>Discover our next virtual and in-person microcap events.</p></div>
    <div className="conference-universal-actions"><a className="btn btn-primary" href="/conferences/#upcoming">Upcoming Conferences →</a><a className="link-arrow" href="/conferences/archive/">Watch past sessions →</a></div>
  </section>;
}
