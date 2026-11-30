import { pageMetadata } from '@/lib/metadata.js';
import { products } from '@/data/products.js';

export const metadata = pageMetadata({
  title: 'Portfolios',
  description: 'Learn about the MS Active Portfolio.',
  pathname: '/portfolios/'
});

export default function PortfoliosPage() {
  const portfolio = products.find(p => p.id === 'active-portfolio');
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Portfolios</p>
        <h1>Follow the investment thinking.</h1>
        <p className="lead">Meet the portfolio offering within the MS Microcaps ecosystem.</p>
      </div>
      <article className="card" style={{ maxWidth: 850 }}>
        <p className="eyebrow">{portfolio.eyebrow}</p>
        <h2>{portfolio.name}</h2>
        <p>{portfolio.description}</p>
        <span className="chip">Existing subscription platform remains separate</span>
      </article>
    </div>
  );
}
