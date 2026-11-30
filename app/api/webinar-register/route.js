import { researchEnabled, makeSessionCookie } from '../../../lib/research-auth.js';

// Server-side Zoom Webinar registration for development branch only.
// Credentials must be configured as Netlify Functions environment variables.
// This endpoint deliberately rejects production and unexpected hosts until launch approval.
const allowedHost = 'development--msecosystem.netlify.app';
const zoomRegisterPage = 'https://us02web.zoom.us/webinar/register/WN_d10wsW-oS7alXLzcmV_vkw';

function respond(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

export async function POST(request) {
  const host = new URL(request.url).hostname.toLowerCase();
  if (host !== allowedHost) return respond(403, { error: 'not_enabled', message: 'Conference registration is not enabled on this site.' });

  const { ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET, ZOOM_WEBINAR_ID } = process.env;
  if (![ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET, ZOOM_WEBINAR_ID].every(Boolean)) {
    return respond(503, { error: 'not_configured', message: 'Registration is being configured. Please try again later.' });
  }
  if (!/^\d{9,12}$/.test(ZOOM_WEBINAR_ID)) return respond(503, { error: 'not_configured', message: 'Registration is not configured correctly.' });

  if (!(request.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
    return respond(415, { error: 'invalid_format', message: 'Invalid submission format.' });
  }
  let input;
  try {
    if (Number(request.headers.get('content-length')) > 4096) throw new Error('Too large');
    input = await request.json();
  } catch {
    return respond(400, { error: 'invalid_input', message: 'Please check your registration information.' });
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return respond(400, { error: 'invalid_input', message: 'Please check your registration information.' });
  // Honeypot submissions are accepted without hitting Zoom.
  if (input.bot_field) return respond(200, { ok: true });
  const first_name = String(input.first_name || '').trim();
  const last_name = String(input.last_name || '').trim();
  const email = String(input.email || '').trim();
  if (!first_name || first_name.length > 100 || last_name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return respond(400, { error: 'invalid_input', message: 'Please enter your first name and a valid email address.' });
  }

  try {
    const credentials = Buffer.from(ZOOM_CLIENT_ID + ':' + ZOOM_CLIENT_SECRET).toString('base64');
    const tokenResponse = await fetch('https://zoom.us/oauth/token', {
      method: 'POST',
      headers: { Authorization: 'Basic ' + credentials, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'account_credentials', account_id: ZOOM_ACCOUNT_ID }),
      signal: AbortSignal.timeout(10000)
    });
    if (!tokenResponse.ok) return respond(502, { error: 'zoom_auth_failed', message: 'Registration is temporarily unavailable. Please try again later.' });
    const token = await tokenResponse.json();
    if (!token.access_token) return respond(502, { error: 'zoom_auth_failed', message: 'Registration is temporarily unavailable. Please try again later.' });
    const registration = await fetch('https://api.zoom.us/v2/webinars/' + encodeURIComponent(ZOOM_WEBINAR_ID) + '/registrants', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token.access_token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ first_name, last_name, email }),
      signal: AbortSignal.timeout(12000)
    });
    if (registration.status === 201 || registration.status === 200) {
      const output = await registration.json();
      if (!output.registrant_id) return respond(502, { error: 'confirmation_unavailable', message: 'Zoom did not confirm the registration. Please check your email or contact the organizer before trying again.' });
      const payload = { ok:true, message:'You are registered for the December 15–16, 2026 virtual conference. Watch your email for Zoom confirmation and joining details.', research_url:'/conferences/december-2026/research/assets/', research_enabled:researchEnabled() };
      if (researchEnabled()) {
        // Research password is returned only after a confirmed Zoom registration;
        // access remains validated server-side, and the browser receives a signed session cookie.
        payload.research_password = process.env.RESEARCH_ACCESS_PASSWORD;
        return new Response(JSON.stringify(payload),{status:200,headers:{
          'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store, private',
          'X-Content-Type-Options':'nosniff','Set-Cookie':makeSessionCookie()
        }});
      }
      return respond(200,payload);
    }
    // Do not surface Zoom responses or personal details to the browser.
    if (registration.status === 429) return respond(503, { error: 'busy', message: 'Registration is busy. Please try again in a moment.' });
    return respond(422, { error: 'registration_rejected', message: 'Zoom could not complete your registration. Please verify the required information or use Zoom’s registration page.', zoom_registration_url: zoomRegisterPage });
  } catch {
    return respond(502, { error: 'connection_failed', message: 'We could not reach Zoom. Please try again shortly. If you received a confirmation email, do not submit again.' });
  }
}
