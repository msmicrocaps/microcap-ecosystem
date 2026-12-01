import { createHmac, timingSafeEqual } from 'node:crypto';
import { shouldUseSecureCookies } from './env.js';

const COOKIE = 'dec2026_research_session';
const DURATION = 30 * 24 * 60 * 60;
const AUDIENCE = 'december-15-2026-research';

export const researchEnabled = () => Boolean(
  process.env.RESEARCH_ACCESS_PASSWORD &&
  process.env.RESEARCH_ACCESS_PASSWORD.length >= 8 &&
  process.env.RESEARCH_SESSION_SECRET &&
  process.env.RESEARCH_SESSION_SECRET.length >= 32
);

const secret = () => process.env.RESEARCH_SESSION_SECRET || '';
const sign = (payload) => createHmac('sha256', secret()).update(payload).digest('base64url');

export function constantTimePasswordMatch(value) {
  if (!researchEnabled() || typeof value !== 'string' || value.length > 256) return false;
  const expected = createHmac('sha256', secret()).update(process.env.RESEARCH_ACCESS_PASSWORD).digest();
  const provided = createHmac('sha256', secret()).update(value).digest();
  return timingSafeEqual(expected, provided);
}

export function makeSessionCookie(request) {
  if (!researchEnabled()) return null;
  const expiry = Math.floor(Date.now() / 1000) + DURATION;
  const payload = Buffer.from(JSON.stringify({ a: AUDIENCE, exp: expiry })).toString('base64url');
  const value = payload + '.' + sign(payload);
  const secure = request ? shouldUseSecureCookies(request) : process.env.NODE_ENV === 'production';
  return (
    COOKIE + '=' + value +
    '; Path=/; Max-Age=' + DURATION +
    '; HttpOnly' +
    (secure ? '; Secure' : '') +
    '; SameSite=Lax'
  );
}

export function isAuthenticated(request) {
  if (!researchEnabled()) return false;
  const entry = (request.headers.get('cookie') || '').split(';').map((s) => s.trim()).find((s) => s.startsWith(COOKIE + '='));
  if (!entry) return false;
  const value = entry.slice(COOKIE.length + 1);
  const parts = value.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  try {
    const expected = Buffer.from(sign(parts[0]));
    const actual = Buffer.from(parts[1]);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return false;
    const obj = JSON.parse(Buffer.from(parts[0], 'base64url').toString());
    return obj.a === AUDIENCE && Number.isSafeInteger(obj.exp) && obj.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
      ...extra
    }
  });
}
