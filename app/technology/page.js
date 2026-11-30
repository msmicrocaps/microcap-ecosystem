import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import { products } from '@/data/products.js';

export const metadata = pageMetadata({
  title: 'Technology',
  description: 'Explore InfoArb Monitor and iHound.',
  pathname: '/technology/'
});

export default function TechnologyPage() {
  const technology = products.filter(p => p.category === 'Technology');
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Tools &amp; platforms</p>
        <h1>Research faster. See more clearly.</h1>
        <p className="lead">Explore our independent research and discovery tools. Each offering remains on its own platform.</p>
      </div>
      <div className="grid-2">
        {technology.map(p => (
          <article key={p.id} className="card">
            <p className="eyebrow">{p.eyebrow}</p>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            {p.externalUrl
              ? <a className="link-arrow" href={p.externalUrl} target="_blank" rel="noopener noreferrer">{p.cta} <Icon name="external" size={16} /></a>
              : <span className="chip">Verified service destination pending</span>
            }
          </article>
        ))}
      </div>
    </div>
  );
}
