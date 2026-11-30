import { pageMetadata } from '@/lib/metadata.js';
import ConferenceLanding from '@/components/ConferenceLanding.jsx';

export const metadata = pageMetadata({
  title: 'Conference Circuit',
  description: 'The MS Microcaps virtual conference platform. Attend live company presentations, investor pitches and Q&A for free, with additional benefits available through paid offerings.',
  pathname: '/conferences/'
});

export default function ConferencesPage() {
  return <ConferenceLanding />;
}
