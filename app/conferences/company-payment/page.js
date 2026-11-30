import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';

export const metadata = pageMetadata({
  title: 'December 2026 Company Participation Payment',
  description: 'Secure $1,500 company-participation payment for the December 15\u201316, 2026 MS Microcaps Virtual Conference.',
  pathname: '/conferences/'
});

const stripePaymentLink = 'https://buy.stripe.com/3cIfZhdiA9qY4LBe3ja3u0o';

export default function CompanyPaymentPage() {
  return (
    <div className="shell company-payment-page">
      <p className="eyebrow company-payment-kicker">Conference Circuit · Company Payment</p>
      <h1>Company Participation Payment</h1>
      <p className="company-payment-event">MS Microcaps Virtual Conference · December 15–16, 2026</p>
      <section className="company-payment-panel" aria-label="Secure company participation payment">
        <p className="company-payment-fee-label">One-time participation fee</p>
        <div className="company-payment-price"><strong>$1,500</strong><span>USD</span></div>
        <a className="btn btn-primary company-payment-cta" href={stripePaymentLink} target="_blank" rel="noopener noreferrer">
          Pay Securely with Stripe <Icon name="external" size={18} />
        </a>
        <p className="company-payment-note">Payment is completed on Stripe's secure checkout page. Please enter your company's billing details when prompted.</p>
      </section>
    </div>
  );
}
