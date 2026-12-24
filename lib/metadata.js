import { getSiteUrl } from './site-url.js';

const socialImages = {
  '/': '/social/conferences.png',
  '/products/': '/social/products.png',
  '/about/': '/social/story.png',
  '/conferences/': '/social/conferences.png',
  '/conferences/december-2026/': '/social/december-2026.png',
  '/conferences/december-2026/research/': '/social/research-hub.png',
  '/conferences/quick-registration/': '/social/conferences.png',
  '/conferences/virtual/': '/social/conferences.png',
  '/conferences/in-person/': '/social/conferences.png',
  '/conferences/january-2027/': '/social/conferences.png',
  '/conferences/february-2027/': '/social/conferences.png',
  '/conferences/archive/': '/social/archive.png',
  '/conferences/for-companies/': '/social/for-companies.png'
};

export function pageMetadata({
  title = 'MS Microcaps',
  description = 'Discover what’s overlooked by the market.',
  pathname = '/'
}) {
  const site = getSiteUrl();
  const socialImage = socialImages[pathname] || '/social/default.png';
  const canonicalUrl = new URL(pathname, site).toString();
  const twitterImageUrl = new URL(socialImage, site).toString();
  const ogImageUrl = new URL(socialImage.replace(/\.png$/, '-og.png'), site).toString();
  const socialTitle = `${title} | MS Microcaps`;

  return {
    // absolute avoids the root layout title template doubling "| MS Microcaps"
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      siteName: 'MS Microcaps + GeoInvesting',
      title: socialTitle,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: 'image/png',
          width: 1200,
          height: 630,
          alt: socialTitle
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [twitterImageUrl]
    }
  };
}
