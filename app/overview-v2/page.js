import { notFound } from 'next/navigation';
import ConferenceLandingV2 from '@/components/ConferenceLandingV2.jsx';
import { pageMetadata } from '@/lib/metadata.js';
import './overview-v2.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  ...pageMetadata({
    title: 'Conference Overview — Alternative Preview',
    description: 'Temporary preview of the conference overview layout.',
    pathname: '/'
  }),
  robots: { index: false, follow: false, nocache: true }
};

export default function OverviewV2Page() {
  if (process.env.VERCEL_ENV === 'production') notFound();
  return <ConferenceLandingV2 />;
}
