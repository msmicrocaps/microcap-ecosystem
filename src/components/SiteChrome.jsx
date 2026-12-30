'use client';
import { usePathname } from 'next/navigation';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import SiteEffects from './SiteEffects.jsx';
import DecemberCampaignEffects from './DecemberCampaignEffects.jsx';

function withTrailingSlash(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export default function SiteChrome({ children }) {
  const pathname = withTrailingSlash(usePathname());
  return (
    <>
      <SiteHeader pathname={pathname} />
      <main id="main">{children}</main>
      <SiteFooter />
      <SiteEffects />
      <DecemberCampaignEffects pathname={pathname}/>
    </>
  );
}
