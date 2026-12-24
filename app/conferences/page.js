import '../overview-v2/overview-v2.css';
import { pageMetadata } from '@/lib/metadata.js';
import ConferenceLandingV2 from '@/components/ConferenceLandingV2.jsx';

export const dynamic = 'force-dynamic';
export const metadata = pageMetadata({
  title: 'Microcap Conferences',
  description: 'Explore upcoming virtual and in-person microcap conferences and past sessions.',
  pathname: '/conferences/'
});

export default function ConferencesPage() {
  return <ConferenceLandingV2 />;
}
