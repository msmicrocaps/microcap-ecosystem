import { pageMetadata } from '@/lib/metadata.js';
import FreePass from '@/components/FreePass.jsx';

export const metadata = pageMetadata({
  title: 'Quick Registration — December 15–16, 2026 Virtual Microcap Conference',
  description: 'Register to attend the December 15–16 virtual microcap conference for free. One registration covers both days and complimentary pre-conference research.',
  pathname: '/conferences/quick-registration/'
});

export default function QuickRegistrationPage() {
  return (
    <div className="shell">
      <div className="quick-registration-page">
        <header className="quick-registration-heading"><h1>Virtual Microcap Conference</h1></header>
        <FreePass inline />
        <p className="quick-registration-more"><a className="link-arrow" href="/conferences/december-2026/">Learn more about the conference and presenting companies →</a></p>
      </div>
    </div>
  );
}
