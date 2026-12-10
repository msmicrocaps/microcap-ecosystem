import { conferenceAccess } from '../data/conference-access.js';

export default function ConferenceCTA({ research = false, compact = false }) {
  return (
    <section className={`conference-universal-cta${compact ? ' is-compact' : ''}`} aria-label="Conference registration">
      <div>
        <h2>{conferenceAccess.heading}</h2>
        <p><strong>All attendees</strong>{conferenceAccess.registration.slice("All attendees".length)}</p>
        <p>{conferenceAccess.premium}</p>
      </div>
      <div className="conference-universal-actions">
        <button type="button" className="btn btn-primary" {...(research ? {'data-research-cta':true,'data-research-registration':true} : {'data-free-pass':true})}>{conferenceAccess.button} →</button>
        <a href="/products/" className="link-arrow">{conferenceAccess.premiumButton} →</a>
      </div>
    </section>
  );
}
