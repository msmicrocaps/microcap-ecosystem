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
        <strong>Free pass request submitted.</strong> Conference joining details will be emailed when available. In the meantime, explore our offerings below.
      </div>
      <div className="pagehead products-intro">
        <div className="products-intro-copy">
          <p className="eyebrow line">Our ecosystem</p>
          <h1>Six ways to explore the microcap market.</h1>
          <p className="lead">Our journey began in May 2008 with the founding of GeoInvesting and grew into a broader ecosystem of microcap research, community, and investing tools. Over the years, we've added new features and websites to provide investors with an investing edge.</p>
          <p className="products-origin-story">We often hear questions about how these offerings fit together and where to find them. This page is a quick guide to each offering within the MS Microcaps and GeoInvesting ecosystem.</p>
        </div>
        <aside className="products-member-note" aria-label="Virtual conference participation options">
          <p className="eyebrow">Two Ways to Join</p>
          <h2>Virtual Conferences: Free and Premium Access</h2>
          <p><strong>Free Access:</strong> Attend our live virtual conferences, participate in Q&amp;A, and explore pre-conference research assets. No subscription required.</p>
          <p><strong>Premium Access:</strong> Subscribe to any paid offering in our ecosystem for access to that offering, all post-conference research assets, and unembargoed conference replays.</p>
          <a className="link-arrow" href="/conferences/">Learn About Our Conferences →</a>
        </aside>
      </div>
      <ProductGrid />
      <section className="section-tight products-footnote">
        <p className="inline-note">Each offering remains on its existing website. Full Conference Circuit benefits are included with any paid subscription.</p>
      </section>
      <ConferencePassReceived />
    </div>
  );
}
