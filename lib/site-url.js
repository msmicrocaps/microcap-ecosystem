// Stable, public origins for canonical links and social preview images on Vercel.
const PRODUCTION_SITE = 'https://conferences.infoarb.io';
const DEVELOPMENT_SITE = 'https://microcap-ecosystem-dev.vercel.app';

export function getSiteUrl() {
  // Preview builds on dev must advertise the stable development alias, not a
  // deployment-specific hostname that may require Vercel authentication.
  if (process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_GIT_COMMIT_REF === 'dev') {
    return DEVELOPMENT_SITE;
  }
  return PRODUCTION_SITE;
}
