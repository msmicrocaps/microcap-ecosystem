import { researchEnabled, isAuthenticated, json } from '../../../lib/research-auth.js';
import { availableResearchPdfs } from '../../../lib/research-pdfs.js';
import { isIntegrationHostAllowed } from '../../../lib/env.js';

export async function GET(request) {
  if (!isIntegrationHostAllowed(request)) {
    return json(403, { ok: false, message: 'Not enabled on this site.' });
  }
  if (!researchEnabled() || !isAuthenticated(request)) {
    return json(401, { ok: false, message: 'Enter your research password to continue.' });
  }
  // Protected research data must be served from this function or other authenticated
  // server endpoints. Do not place analyst PDFs/spreadsheets under public/ or dist/.
  const availablePdfs = await availableResearchPdfs();
  return json(200, {
    ok: true,
    event: 'December 15–16, 2026 Virtual Microcap Conference',
    assetsReady: availablePdfs.length > 0,
    availablePdfs,
    sections: [
      { title: 'Company Research Materials', description: 'Pre-conference research notes, one-pagers and related materials will appear here as they are prepared.' },
      { title: 'Financial & Valuation Research', description: 'Analyst financial tables and supporting research will be added here when delivered.' }
    ]
  });
}
