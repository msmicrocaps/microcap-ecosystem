import Icon from './Icon.jsx';
import { products } from '../data/products.js';

export default function ProductGrid({ compact = false }) {
  return (
    <div className={['product-showcase-grid', compact && 'is-compact'].filter(Boolean).join(' ')}>
      {products.map((p, i) => (
        <article key={p.id || i} className={['product-showcase-card', i === 0 && 'is-highlighted'].filter(Boolean).join(' ')}>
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
            <h2>{p.name}</h2>
          </div>
          <p className="product-description">{p.description}</p>
          <div className="product-price">
            <strong>{p.annualPrice === 0 ? 'Free' : '
          <a
            className="link-arrow product-offering-link"
            href={p.externalUrl || p.path}
            target={p.externalUrl ? '_blank' : undefined}
            rel={p.externalUrl ? 'noopener noreferrer' : undefined}
          >
            {p.cta} <Icon name={p.externalUrl ? 'external' : 'arrow'} size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}
 + p.annualPrice.toLocaleString('en-US')}</strong>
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
      ))}
    </div>
  );
}
