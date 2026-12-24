import ConferenceCTA from '@/components/ConferenceCTA.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import ProductGrid from '@/components/ProductGrid.jsx';

export const metadata = pageMetadata({
  title: 'Our Products',
  description: 'Discover how GeoInvesting grew into the MS Microcaps ecosystem of research, investing perspectives, conversations and technology.',
  pathname: '/products/'
});

export default function ProductsPage() {
  return (
    <div className="shell">
      <div className="pagehead products-intro">
        <div className="products-intro-copy">
          <p className="eyebrow line">Our ecosystem</p>
          <h1>Beyond the Conference</h1>
          <p className="lead">After a conference, you may want to dig further into a company you heard from, follow its announcements, or see what our research team thinks about it.</p>
          <p className="products-origin-story">We have several research services and investing tools to help with that. Here's what each one does and where to find it.</p>
        </div>
        <aside className="products-member-note" aria-label="Upcoming conferences"><ConferenceCTA compact /></aside>
      </div>
      <ProductGrid />
      <section className="section-tight products-footnote">
        <p className="inline-note">Each offering remains on its existing website. Event access and benefits are announced separately for each conference.</p>
      </section>
    </div>
  );
}
