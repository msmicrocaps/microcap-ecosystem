import '@/styles/global.css';
import '@/styles/conference-series.css';
import { getSiteUrl } from '@/lib/site-url.js';
import SiteChrome from '@/components/SiteChrome.jsx';

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: 'MS Microcaps', template: '%s | MS Microcaps' },
  description: 'Discover what\u2019s overlooked by the market.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    siteName: 'MS Microcaps + GeoInvesting',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0d2c44',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Libre+Baskerville:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
