import '../overview-v2/overview-v2.css';
import { pageMetadata } from '@/lib/metadata.js';
import ConferenceLandingV2 from '@/components/ConferenceLandingV2.jsx';

export const metadata = pageMetadata({
  title: 'About Conference Circuit',
  description: 'The MS Microcaps virtual conference platform. Attend live company presentations, investor pitches and Q&A for free, with additional benefits available through paid offerings.',
  pathname: '/conferences/'
});

export default function ConferencesPage() {
  return <ConferenceLandingV2 />;
}
