import { researchEnabled, constantTimePasswordMatch, makeSessionCookie, isAuthenticated, json } from '../../../lib/research-auth.js';
import { isIntegrationHostAllowed } from '../../../lib/env.js';

export async function GET(request) {
  if (!isIntegrationHostAllowed(request)) {
    return json(403, { ok: false, message: 'Research access is not enabled on this site.' });
  }
  return json(200, { ok: true, enabled: researchEnabled(), authenticated: isAuthenticated(request) });
}

export async function POST(request) {
  if (!isIntegrationHostAllowed(request)) {
    return json(403, { ok: false, message: 'Research access is not enabled on this site.' });
  }
  if (!researchEnabled()) {
    return json(503, { ok: false, message: 'Research access is being configured. Please check back soon.' });
  }
  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    return json(415, { ok: false, message: 'Invalid request.' });
  }
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).origin !== new URL(request.url).origin) {
    return json(403, { ok: false, message: 'Invalid origin.' });
  }
  let input;
  try {
    if (Number(request.headers.get('content-length')) > 1024) throw Error('large');
    input = await request.json();
  } catch {
    return json(400, { ok: false, message: 'Invalid request.' });
  }
  if (!constantTimePasswordMatch(input?.password)) {
    return json(401, { ok: false, message: 'Incorrect password. Please try again.' });
  }
  return json(200, { ok: true, authenticated: true }, { 'Set-Cookie': makeSessionCookie(request) });
}
