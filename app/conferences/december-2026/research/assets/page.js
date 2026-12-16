import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import AssetsAccessCheck from './AssetsAccessCheck.jsx';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Protected Conference Research',
  description: 'Registered-attendee research for the December 15\u201316, 2026 Virtual Microcap Conference.',
  pathname: '/conferences/december-2026/research/'
});

const researchRows = [
  ['POWW', 'Outdoor Holding Company', 'Company Presentation', 'POWW'],
  ['INX.V / INXSF', 'Intouch Insight Ltd.', 'Company Presentation', 'INXSF'],
  ['SYRA', 'Syra Health Corp.', 'Company Presentation', 'SYRA'],
  ['CNO.V / CANOF', 'California Nanotechnologies Corp.', 'Fireside Chat', 'CNO.V'],
  ['ASYS', 'Amtech Systems', 'Company Presentation', 'ASYS'],
  ['TGEN', 'Tecogen Inc.', 'Expert Insights · Natural Gas Cooling Solutions for Data Centers', 'TGEN'],
  ['ELWT', 'Elauwit Connection Inc.', 'Fireside Chat', 'ELWT'],
  ['BOF', 'BranchOut Food', 'Company Presentation', 'BOF'],
  ['???', "Diego La Torre's Mystery Stock", 'Investor Pitch']
];

export default function AssetsPage() {
  return (
    <div className="shell protected-research-page">
      <div className="pagehead">
        <p className="eyebrow line">Conference Circuit / December 15–16, 2026 / Research</p>
        <h1>Pre-Conference Research</h1>
        <p className="lead">Prepare for the upcoming virtual conference with complimentary company research available exclusively to registered attendees. Additional resources are available to subscribers to <a className="research-offerings-link" href="/products/">any of our services</a>.</p>
      </div>
      <section id="research-access-loading" className="research-private-content" role="status" aria-live="polite">
        <p>Checking research access…</p>
      </section>
      <section id="protected-research-content" className="research-private-content" hidden aria-labelledby="protected-research-title">
        <p className="eyebrow">Complimentary attendee research</p>
        <h2 id="protected-research-title">Company Research One-Pagers</h2>
        <p>Select a research PDF to view or download.</p>
        <div className="attendee-research-table-wrap">
          <table className="attendee-research-table" aria-label="Company research one-pagers">
            <thead><tr><th scope="col">Symbol</th><th scope="col">Company</th><th scope="col">Session Type</th><th scope="col">Research PDF</th></tr></thead>
            <tbody>
              {researchRows.map(([symbol, company, session, pdfId]) => (
                <tr key={symbol}>
                  <th scope="row">{symbol.split(' / ')[0]}{symbol.includes(' / ') && <span className="attendee-secondary-symbol">OTC: {symbol.split(' / ')[1]}</span>}</th>
                  <td>{company}</td>
                  <td className="attendee-session-type">{session}</td>
                  <td className="attendee-pdf-status" data-pdf-id={pdfId}>
                    <span data-pdf-pending>Coming Soon</span>
                    {pdfId && <span className="attendee-pdf-actions" data-pdf-actions hidden>
                      <a href={`/api/research-pdf?symbol=${encodeURIComponent(pdfId)}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${symbol} research PDF (opens in new tab)`}>View PDF</a>
                      <a href={`/api/research-pdf?symbol=${encodeURIComponent(pdfId)}&download=1`} aria-label={`Download ${symbol} research PDF`}>Download</a>
                    </span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="link-arrow" href="/conferences/december-2026/research/">Back to Conference Research Hub <Icon name="arrow" size={17} /></a>
      </section>
      <AssetsAccessCheck />
    </div>
  );
}
