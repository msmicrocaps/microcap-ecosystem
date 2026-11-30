import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import AssetsAccessCheck from './AssetsAccessCheck.jsx';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Protected Conference Research',
  description: 'Registered-attendee research for the December 15\u201316, 2026 Virtual Microcap Conference.',
  pathname: '/conferences/december-2026/research/'
});

export default function AssetsPage() {
  return (
    <div className="shell protected-research-page">
      <div className="pagehead">
        <p className="eyebrow line">Conference Circuit / December 15–16, 2026 / Research</p>
        <h1>Pre-Conference Research</h1>
        <p className="lead">Research prepared for attendees of the December 15–16, 2026 Virtual Microcap Conference, including company materials and analyst research tables.</p>
      </div>
      <section id="research-access-loading" className="research-private-content" role="status" aria-live="polite">
        <p>Checking research access…</p>
      </section>
      <section id="protected-research-content" className="research-private-content" hidden aria-labelledby="protected-research-title">
        <p className="eyebrow">Complimentary attendee research</p>
        <h2 id="protected-research-title">Research Coming Soon</h2>
        <p>Your pre-conference research access is confirmed. We'll add the analyst's research materials here as they become available.</p>
        <a className="link-arrow" href="/conferences/december-2026/research/">Back to Conference Research Hub <Icon name="arrow" size={17} /></a>
      </section>
      <AssetsAccessCheck />
    </div>
  );
}
