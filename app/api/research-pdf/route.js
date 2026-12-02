import { researchEnabled, isAuthenticated, json } from '../../../lib/research-auth.js';
import { isIntegrationHostAllowed } from '../../../lib/env.js';
import { researchPdfFile, fetchResearchPdf } from '../../../lib/research-pdfs.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!isIntegrationHostAllowed(request)) return json(403, { ok: false, message: 'Not enabled on this site.' });
  if (!researchEnabled() || !isAuthenticated(request)) return json(401, { ok: false, message: 'Enter your research password to continue.' });
  const params = new URL(request.url).searchParams;
  const symbol = params.get('symbol');
  const filename = researchPdfFile(symbol);
  if (!filename) return json(404, { ok: false, message: 'Research PDF not found.' });
  try {
    const response = await fetchResearchPdf(symbol);
    if (!response || response.status === 404) return json(404, { ok: false, message: 'Research PDF not available yet.' });
    if (!response.ok || !response.body) return json(503, { ok: false, message: 'Research PDF temporarily unavailable.' });
    const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/pdf') return json(502, { ok: false, message: 'Unexpected research file type.' });
    return new Response(response.body, { headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': (params.get('download') === '1' ? 'attachment' : 'inline') + '; filename="' + filename + '"',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow, noarchive'
    } });
  } catch {
    return json(503, { ok: false, message: 'Research PDF temporarily unavailable.' });
  }
}
