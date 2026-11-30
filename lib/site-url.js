// Netlify branch deployments must serve their own social preview URLs.
// DEPLOY_PRIME_URL is stable for the development branch; production can use
// PUBLIC_SITE_URL / NEXT_PUBLIC_SITE_URL when the final public domain is selected.
export function getSiteUrl() {
  return (
    process.env.DEPLOY_PRIME_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.PUBLIC_SITE_URL ||
    process.env.URL ||
    'https://msmicrocaps.com'
  );
}
