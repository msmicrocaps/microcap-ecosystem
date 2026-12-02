// Shared server-side env helpers for Zoom, research, and FMP integrations.
// Secrets must never use NEXT_PUBLIC_ / PUBLIC_ prefixes.

const INTEGRATION_HOSTS = new Set(['development--msecosystem.netlify.app', 'microcap-ecosystem-dev.vercel.app', 'conferences.infoarb.io']);
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '0.0.0.0']);

function trim(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function csvHosts(value) {
  return trim(value)
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
}

export function getRequestHost(request) {
  try {
    return new URL(request.url).hostname.toLowerCase();
  } catch {
    return '';
  }
}

export function isLocalHost(host) {
  return LOCAL_HOSTS.has(String(host || '').toLowerCase());
}

/** Hosts allowed for Zoom registration + protected research APIs. */
export function isIntegrationHostAllowed(request) {
  const host = getRequestHost(request);
  if (!host) return false;
  if (INTEGRATION_HOSTS.has(host)) return true;

  const extras = csvHosts(process.env.ALLOWED_INTEGRATION_HOSTS);
  if (extras.includes(host)) return true;

  // Local Next.js only: enable when secrets are present so developers can test end-to-end.
  // Other custom domains stay blocked until explicitly allowlisted.
  if (isLocalHost(host) && process.env.NODE_ENV !== 'production') return true;

  return false;
}

export function getZoomConfig() {
  const accountId = trim(process.env.ZOOM_ACCOUNT_ID);
  const clientId = trim(process.env.ZOOM_CLIENT_ID);
  const clientSecret = trim(process.env.ZOOM_CLIENT_SECRET);
  // Accept pasted IDs with spaces: "873 7298 9704" -> "87372989704"
  const webinarId = trim(process.env.ZOOM_WEBINAR_ID).replace(/\s+/g, '');
  const configured = Boolean(accountId && clientId && clientSecret && webinarId);
  const webinarIdValid = /^\d{9,12}$/.test(webinarId);
  return {
    accountId,
    clientId,
    clientSecret,
    webinarId,
    configured: configured && webinarIdValid,
    webinarIdValid
  };
}

export function getFmpConfig() {
  const proxyKey = trim(process.env.FMP_PROXY_KEY);
  const proxyBaseUrl = trim(process.env.FMP_PROXY_BASE_URL).replace(/\/+$/, '');
  return {
    proxyKey,
    proxyBaseUrl,
    configured: Boolean(proxyKey && proxyBaseUrl)
  };
}

export function shouldUseSecureCookies(request) {
  try {
    const url = new URL(request.url);
    if (url.protocol === 'https:') return true;
    if (isLocalHost(url.hostname)) return false;
    return process.env.NODE_ENV === 'production';
  } catch {
    return process.env.NODE_ENV === 'production';
  }
}
