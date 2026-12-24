import Icon from './Icon.jsx';
import { products } from '../data/products.js';
import styles from './ProductGrid.module.css';

const productGroups = [
  { title: 'Research & Coverage', ids: ['cliff-notes', 'geoinvesting'] },
  { title: 'Research Tools', ids: ['infoarb', 'ihound'] },
  { title: 'Conversations & Interviews', ids: ['skull-sessions'] }
];

const productById = new Map(products.map(product => [product.id, product]));

function ProductCard({ p, featured = false }) {
  const Heading = featured ? 'h2' : 'h3';
  return (
        <article className={['product-showcase-card', featured && 'is-highlighted'].filter(Boolean).join(' ')}>
          <div className="product-card-top">
            <p className="eyebrow">{p.eyebrow}</p>
            <a
              className={['product-status-badge', `is-${p.badgeTone}`].join(' ')}
              href={p.externalUrl || p.path}
              target={p.externalUrl ? '_blank' : undefined}
              rel={p.externalUrl ? 'noopener noreferrer' : undefined}
              aria-label={`${p.badge} — explore ${p.name}`}
            >
              <span className="product-status-name">{p.badge.split(' - ')[0]}</span>
              <span className="product-status-state">{p.badge.split(' - ')[1]}</span>
            </a>
          </div>
          <div className="product-heading-row">
            {p.logo && <img className="product-logo" src={p.logo} alt="" width="58" height="58" loading="lazy" decoding="async" />}
            <Heading className={featured ? undefined : styles.cardHeading}>{p.name}</Heading>
          </div>
          <p className="product-description">{p.description}</p>
          <div className="product-price">
            <strong>{p.annualPrice === 0 ? 'Free' : String.fromCharCode(36) + p.annualPrice.toLocaleString('en-US')}</strong>
            {p.annualPrice > 0 && <span> / year</span>}
            {p.id === 'infoarb' && <small>Currently free for a limited time</small>}
          </div>
          <a
            className="link-arrow product-offering-link"
            href={p.externalUrl || p.path}
            target={p.externalUrl ? '_blank' : undefined}
            rel={p.externalUrl ? 'noopener noreferrer' : undefined}
          >
            {p.cta} <Icon name={p.externalUrl ? 'external' : 'arrow'} size={16} />
          </a>
        </article>
  );
}

export default function ProductGrid({ compact = false }) {
  const gridClass = ['product-showcase-grid', styles.groupGrid, compact && 'is-compact'].filter(Boolean).join(' ');
  return (
    <div className={styles.catalog}>
      <div className={`${gridClass} ${styles.single}`}>
        <ProductCard p={productById.get('active-portfolio')} featured />
      </div>
      {productGroups.map((group, index) => (
        <section key={group.title} aria-labelledby={`product-group-${index}`}>
          <h2 className={styles.groupTitle} id={`product-group-${index}`}>{group.title}</h2>
          <div className={`${gridClass}${group.ids.length === 1 ? ` ${styles.single}` : ''}`}>
            {group.ids.map(id => <ProductCard key={id} p={productById.get(id)} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
