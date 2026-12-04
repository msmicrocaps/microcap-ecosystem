'use client';
import { useEffect } from 'react';

export default function FreePass() {
  useEffect(() => {
    const dialog = document.getElementById('free-pass-dialog');
    const form = document.getElementById('free-pass-form');
    const feedback = document.getElementById('free-pass-feedback');
    if (!dialog || !form) return;

    function handleClick(event) {
      const trigger = event.target.closest('[data-free-pass]');
      if (trigger) {
        event.preventDefault();
        document.getElementById('circuit-dropdown')?.removeAttribute('open');
        if (!dialog.open) dialog.showModal();
        dialog.querySelector('input[name="first_name"]')?.focus();
      }
      if (event.target.closest('[data-close-free-pass]')) dialog.close();
      if (event.target === dialog) dialog.close();
    }

    async function handleSubmit(event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('button[type="submit"]');
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = 'Registering with Zoom…';
      feedback.textContent = '';
      const inputs = new FormData(form);
      try {
        const response = await fetch('/api/webinar-register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            first_name: inputs.get('first_name'),
            last_name: inputs.get('last_name'),
            email: inputs.get('email'),
            bot_field: inputs.get('bot-field') || ''
          })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) {
          feedback.textContent = result.message || 'Registration could not be completed. Please try again.';
          if (result.zoom_registration_url && /^https:\/\/us02web\.zoom\.us\/webinar\/register\//.test(result.zoom_registration_url)) {
            const a = document.createElement('a');
            a.href = result.zoom_registration_url;
            a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Use Zoom registration instead';
            feedback.append(' ', a);
          }
          return;
        }
        try { localStorage.setItem('dec2026_research_registered', 'yes'); } catch {}
        document.dispatchEvent(new Event('research-registration-complete'));
        inputs.set('name', [inputs.get('first_name'), inputs.get('last_name')].filter(Boolean).join(' '));
        let preferenceSaved = true;
        try {
          const saved = await fetch('/', {
            method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(inputs).toString()
          });
          preferenceSaved = saved.ok;
        } catch { preferenceSaved = false; }
        const content = dialog.querySelector('.free-pass-inner');
        const resultBox = document.createElement('div');
        resultBox.className = 'free-pass-success';
        resultBox.setAttribute('role', 'status');
        dialog.querySelector('#free-pass-title').textContent = "You're registered!";
        dialog.querySelector('.free-pass-intro').hidden = true;
        dialog.querySelector('.free-pass-close').setAttribute('aria-label', 'Close confirmation');
        const confirmed = document.createElement('p');
        confirmed.className = 'free-pass-success-status';
        confirmed.textContent = 'Registration confirmed for the December 15–16, 2026 MS Microcaps Virtual Conference.';
        const next = document.createElement('p');
        next.textContent = 'Check your inbox for an email from Zoom with your joining details for the December 15 and 16 sessions.';
        const tip = document.createElement('p');
        tip.className = 'free-pass-success-tip';
        tip.textContent = "Keep that email handy for both December 15 and 16, 2026. If you don't see it, check your spam or promotions folder.";
        resultBox.append(confirmed, next, tip);
        const researchInfo = document.createElement('div');
        researchInfo.className = 'registration-research-access';
        const researchHeading = document.createElement('h3'); researchHeading.textContent = 'Your complimentary research access';
        const researchCopy = document.createElement('p');
        researchCopy.textContent = result.research_enabled
          ? 'Your research area is unlocked in this browser. Save the password below to use on another device.'
          : 'Pre-conference research is included with your registration. Research access details will be provided when the research area is activated.';
        researchInfo.append(researchHeading, researchCopy);
        if (result.research_enabled && result.research_password) {
          const credential = document.createElement('div'); credential.className = 'registration-research-credential';
          const secret = document.createElement('code'); secret.textContent = result.research_password;
          const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copy password';
          copy.addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(result.research_password); copy.textContent = 'Copied!'; }
            catch { copy.textContent = 'Select and copy the password above'; }
          });
          credential.append(secret, copy); researchInfo.append(credential);
        }
        const researchLink = document.createElement('a');
        researchLink.href = result.research_url || '/conferences/december-2026/research/assets/';
        researchLink.className = 'btn btn-primary'; researchLink.textContent = 'Access Your Research →';
        researchInfo.append(researchLink); resultBox.append(researchInfo);
        if (!preferenceSaved && inputs.get('marketing_opt_in') === 'yes') {
          const note = document.createElement('p');
          note.textContent = 'Your Zoom registration is confirmed, but your optional future-event updates preference could not be saved. Please contact MS Microcaps if you want to subscribe.';
          resultBox.append(note);
        }
        const premium = document.createElement('div');
        premium.className = 'registration-premium-benefits';
        const premiumText = document.createElement('p');
        premiumText.textContent = 'Your conference registration is complete. Any paid subscription in our ecosystem includes additional research and post-conference benefits. No second registration is needed.';
        const premiumLink = document.createElement('a');
        premiumLink.href = '/products/'; premiumLink.className = 'link-arrow'; premiumLink.textContent = 'Explore Our Premium Ecosystem →';
        premium.append(premiumText, premiumLink); resultBox.append(premium);
        const done = document.createElement('button'); done.type = 'button'; done.className = 'free-pass-submit';
        done.textContent = 'Close'; done.addEventListener('click', () => dialog.close());
        resultBox.append(done);
        form.hidden = true;
        content.querySelector('.free-pass-disclosure').hidden = true;
        content.append(resultBox);
      } catch {
        feedback.textContent = 'Could not confirm registration. If you already received a Zoom confirmation email, please do not register again. Otherwise, try again shortly.';
      } finally {
        button.disabled = false; button.textContent = 'Complete free registration →';
      }
    }

    function handleClose() {
      feedback.textContent = '';
      form.reset();
      form.hidden = false;
      dialog.querySelector('.free-pass-disclosure').hidden = false;
      dialog.querySelector('.free-pass-intro').hidden = false;
      dialog.querySelector('#free-pass-title').textContent = 'Register to Attend for Free';
      dialog.querySelector('.free-pass-close').setAttribute('aria-label', 'Close registration');
      dialog.querySelector('.free-pass-success')?.remove();
    }

    document.addEventListener('click', handleClick);
    form.addEventListener('submit', handleSubmit);
    dialog.addEventListener('close', handleClose);
    return () => {
      document.removeEventListener('click', handleClick);
      form.removeEventListener('submit', handleSubmit);
      dialog.removeEventListener('close', handleClose);
    };
  }, []);

  return (
    <dialog id="free-pass-dialog" className="free-pass-dialog" aria-labelledby="free-pass-title">
      <div className="free-pass-inner">
        <button className="free-pass-close" type="button" data-close-free-pass aria-label="Close registration">×</button>
        <p className="eyebrow">December 15–16, 2026 · Virtual</p>
        <h2 id="free-pass-title">Register to Attend for Free</h2>
        <p className="free-pass-intro">Everyone can attend for free. All attendees, including Premium members, must register. One registration covers both days and includes complimentary pre-conference research. Zoom will email your joining details and reminders. Your research password is provided in the website confirmation.</p>
        <form id="free-pass-form" name="december-2026-free-pass" method="POST" action="/products/" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="december-2026-free-pass" />
          <input type="hidden" name="event" value="December 15–16, 2026 Virtual Microcap Conference" />
          <p className="hidden-honeypot"><label>Leave this blank <input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p>
          <label htmlFor="free-pass-first-name">First name</label>
          <input id="free-pass-first-name" type="text" name="first_name" autoComplete="given-name" maxLength={100} required />
          <label htmlFor="free-pass-last-name">Last name (optional)</label>
          <input id="free-pass-last-name" type="text" name="last_name" autoComplete="family-name" maxLength={100} />
          <input type="hidden" name="name" value="" />
          <label htmlFor="free-pass-email">Email</label>
          <input id="free-pass-email" type="email" name="email" autoComplete="email" maxLength={180} required />
          <label className="free-pass-checkbox"><input type="checkbox" name="marketing_opt_in" value="yes" /><span>Also send me occasional updates about future events. (Optional)</span></label>
          <button className="free-pass-submit" type="submit">Complete free registration →</button>
          <p className="free-pass-feedback" id="free-pass-feedback" role="status" aria-live="polite"></p>
        </form>
        <p className="free-pass-disclosure">Registration is processed by Zoom. You will receive a separate confirmation email from Zoom, including your personal joining information. Optional future-event marketing consent is separate.</p>
      </div>
    </dialog>
  );
}
