// Server-only private research storage. No PDF bytes or secrets belong in Git.
const files = Object.freeze({
  POWW: 'POWW.pdf',
  INXSF: 'INXSF.pdf',
  SYRA: 'SYRA.pdf',
  'CNO.V': 'CNO.V.pdf',
  ASYS: 'ASYS.pdf',
  TGEN: 'TGEN.pdf',
  ELWT: 'ELWT.pdf',
  BOF: 'BOF.pdf'
});

export function researchPdfFile(symbol) {
  return Object.prototype.hasOwnProperty.call(files, symbol) ? files[symbol] : null;
}

export async function fetchResearchPdf(symbol, method = 'GET') {
  const filename = researchPdfFile(symbol);
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const host = (process.env.RESEARCH_BLOB_HOST || '').trim().toLowerCase();
  if (!filename || !token || !/^[a-z0-9-]+\.private\.blob\.vercel-storage\.com$/.test(host)) return null;
  return fetch('https://' + host + '/' + encodeURIComponent(filename), {
    method, headers: { Authorization: 'Bearer ' + token },
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000)
  });
}

export async function availableResearchPdfs() {
  const results = await Promise.all(Object.keys(files).map(async symbol => {
    try {
      const response = await fetchResearchPdf(symbol, 'HEAD');
      return response?.ok ? symbol : null;
    } catch { return null; }
  }));
  return results.filter(Boolean);
}
