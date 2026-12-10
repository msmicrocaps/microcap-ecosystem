import ConferenceCTA from '@/components/ConferenceCTA.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import ProductGrid from '@/components/ProductGrid.jsx';
import ConferencePassReceived from './ConferencePassReceived.jsx';

export const metadata = pageMetadata({
  title: 'Our Products',
  description: 'Discover how GeoInvesting grew into the MS Microcaps ecosystem of research, investing perspectives, conversations and technology.',
  pathname: '/products/'
});

export default function ProductsPage() {
  return (
    <div className="shell">
      <div id="conference-pass-received" className="notice conference-received" role="status" hidden>
        <strong>Conference registration submitted.</strong> Check your inbox for Zoom confirmation. In the meantime, explore our offerings below.
      </div>
      <div className="pagehead products-intro">
        <div className="products-intro-copy">
          <p className="eyebrow line">Our ecosystem</p>
          <h1>Six ways to explore the microcap market.</h1>
          <p className="lead">Our journey began in May 2008 with the founding of GeoInvesting and grew into a broader ecosystem of microcap research, community, and investing tools. Over the years, we've added new features and websites to provide investors with an investing edge.</p>
          <p className="products-origin-story">We often hear questions about how these offerings fit together and where to find them. This page is a quick guide to each offering within the MS Microcaps and GeoInvesting ecosystem.</p><p><strong>Everyone can attend our virtual conferences for free.</strong> <strong>All attendees</strong>, including subscribers to any of our services, must register. Any paid subscription in our ecosystem includes additional conference benefits.</p>
        </div>
        <aside className="products-member-note" aria-label="Conference registration"><ConferenceCTA compact /></aside>
      </div>
      <ProductGrid />
      <section className="section-tight products-footnote">
        <p className="inline-note">Each offering remains on its existing website. Any paid subscription includes additional conference research and post-conference benefits.</p>
      </section>
      <ConferenceCTA />
      <ConferencePassReceived />
    </div>
  );
}
