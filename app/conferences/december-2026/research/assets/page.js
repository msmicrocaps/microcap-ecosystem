import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import AssetsAccessCheck from './AssetsAccessCheck.jsx';

export const metadata = pageMetadata({
  title: 'December 15\u201316, 2026 Protected Conference Research',
  description: 'Registered-attendee research for the December 15\u201316, 2026 Virtual Microcap Conference.',
  pathname: '/conferences/december-2026/research/'
});

const researchRows = [
  ['POWW', 'Outdoor Holding Company', 'Company Presentation'],
  ['INXSF / INX.V', 'Intouch Insight Ltd.', 'Company Presentation'],
  ['SYRA', 'Syra Health Corp.', 'Company Presentation'],
  ['CANOF / CNO.V', 'California Nanotechnologies Corp.', 'Fireside Chat'],
  ['ASYS', 'Amtech Systems', 'Company Presentation'],
  ['ELWT', 'Elauwit Connection Inc.', 'Fireside Chat'],
  ['BOF', 'BranchOut Food', 'Company Presentation'],
  ['???', "Diego La Torre's Mystery Stock", 'Investor Pitch']
];

export default function AssetsPage() {
  return (
    <div className="shell protected-research-page">
      <div className="pagehead">
        <p className="eyebrow line">Conference Circuit / December 15–16, 2026 / Research</p>
        <h1>Pre-Conference Research</h1>
        <p className="lead">Prepare for the upcoming virtual conference with complimentary company research available exclusively to registered attendees. Additional resources are available to Premium members of <a className="research-offerings-link" href="/products/">any one of our services</a>.</p>
      </div>
      <section id="research-access-loading" className="research-private-content" role="status" aria-live="polite">
        <p>Checking research access…</p>
      </section>
      <section id="protected-research-content" className="research-private-content" hidden aria-labelledby="protected-research-title">
        <p className="eyebrow">Complimentary attendee research</p>
        <h2 id="protected-research-title">Company Research One-Pagers</h2>
        <p>Research PDFs will be available to view or download as they are added.</p>
        <div className="attendee-research-table-wrap">
          <table className="attendee-research-table" aria-label="Company research one-pagers">
            <thead><tr><th scope="col">Symbol</th><th scope="col">Company</th><th scope="col">Session Type</th><th scope="col">Research PDF</th></tr></thead>
            <tbody>
              {researchRows.map(([symbol, company, session]) => (
                <tr key={symbol}>
                  <th scope="row">{symbol}</th>
                  <td>{company}</td>
                  <td className="attendee-session-type">{session}</td>
                  <td className="attendee-pdf-status"><span>Coming Soon</span></td>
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
