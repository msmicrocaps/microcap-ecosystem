import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import { products } from '@/data/products.js';

export const metadata = pageMetadata({
  title: 'Research',
  description: 'Explore Microcap Investing Cliff Notes and GeoInvesting.',
  pathname: '/research/'
});

export default function ResearchPage() {
  const research = products.filter(p => p.category === 'Research');
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Research &amp; intelligence</p>
        <h1>Find the details that matter.</h1>
        <p className="lead">Explore the research publications in our microcap investing ecosystem.</p>
      </div>
      <div className="grid-2">
        {research.map(p => (
          <article key={p.id} className="card">
            <p className="eyebrow">{p.eyebrow}</p>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            {p.externalUrl
              ? <a className="link-arrow" href={p.externalUrl} target="_blank" rel="noopener noreferrer">{p.cta} <Icon name="external" size={16} /></a>
              : <span className="chip">Service overview in preparation</span>
            }
          </article>
        ))}
      </div>
      <section className="section-tight">
        <h2>Looking for conference research?</h2>
        <p className="lead">The Conference Research Hub organizes presenting companies and links to public InfoArb Monitor company profiles. Delta Sheets and other materials appear as they are verified.</p>
        <a className="link-arrow" href="/conferences/december-2026/research/">Conference Research Hub <Icon name="arrow" size={16} /></a>
      </section>
    </div>
  );
}
