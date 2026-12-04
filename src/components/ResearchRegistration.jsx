'use client';
import { useEffect } from 'react';

export default function ResearchRegistration() {
  useEffect(() => {
    const dialog = document.getElementById('research-registration-dialog');
    const form = document.getElementById('research-registration-form');
    const feedback = document.getElementById('research-registration-feedback');
    if (!dialog || !form || !feedback) return;

    function handleClick(event) {
      const open = event.target.closest('[data-research-registration]');
      if (open) {
        event.preventDefault();
        if (!dialog.open) dialog.showModal();
        form.querySelector('[name="first_name"]')?.focus();
      }
      if (event.target.closest('[data-close-research-registration]')) dialog.close();
      if (event.target === dialog) dialog.close();
    }

    async function handleSubmit(event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('[type="submit"]');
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
            const link = document.createElement('a');
            link.href = result.zoom_registration_url;
            link.target = '_blank'; link.rel = 'noopener noreferrer';
            link.textContent = 'Register directly with Zoom instead';
            feedback.append(' ', link);
          }
          return;
        }
        try { localStorage.setItem('dec2026_research_registered', 'yes'); } catch {}
        document.dispatchEvent(new Event('research-registration-complete'));
        inputs.set('name', [inputs.get('first_name'), inputs.get('last_name')].filter(Boolean).join(' '));
        let saved = true;
        try {
          const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(inputs).toString() });
          saved = r.ok;
        } catch { saved = false; }
        dialog.querySelector('#research-registration-title').textContent = "You're registered!";
        dialog.querySelector('.free-pass-intro').hidden = true;
        const message = document.createElement('div');
        message.className = 'free-pass-success';
        message.setAttribute('role', 'status');
        const confirmation = document.createElement('p');
        confirmation.className = 'free-pass-success-status';
        confirmation.textContent = 'Your December 15–16, 2026 virtual conference registration is confirmed.';
        const research = document.createElement('p');
        research.textContent = 'Your registration includes access to the protected pre-conference research area.';
        const zoom = document.createElement('p');
        zoom.textContent = 'Check your inbox for your separate Zoom joining details.';
        message.append(confirmation, research, zoom);
        const access = document.createElement('div'); access.className = 'registration-research-access';
        const heading = document.createElement('h3'); heading.textContent = 'Your complimentary research access';
        access.append(heading);
        const detail = document.createElement('p');
        detail.textContent = result.research_enabled
          ? 'Research is unlocked on this browser. Copy the password below for access on another device.'
          : 'Research access instructions will be provided when the protected research area is activated.';
        access.append(detail);
        if (result.research_enabled && result.research_password) {
          const credential = document.createElement('div'); credential.className = 'registration-research-credential';
          const secret = document.createElement('code'); secret.textContent = result.research_password;
          const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copy password';
          copy.addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(result.research_password); copy.textContent = 'Copied!'; }
            catch { copy.textContent = 'Select and copy the password above'; }
          });
          credential.append(secret, copy); access.append(credential);
        }
        const link = document.createElement('a'); link.className = 'btn btn-primary';
        link.href = result.research_url || '/conferences/december-2026/research/assets/';
        link.textContent = 'Access Your Research →'; access.append(link);
        message.append(access);
        if (!saved && inputs.get('marketing_opt_in') === 'yes') {
          const note = document.createElement('p');
          note.textContent = 'Your conference registration succeeded, but we could not save your optional future-event updates preference.';
          message.append(note);
        }
        const premium = document.createElement('div');
        premium.className = 'registration-premium-benefits';
        const premiumText = document.createElement('p');
        premiumText.textContent = 'Your conference registration is complete. Any paid subscription in our ecosystem includes additional research and post-conference benefits. No second registration is needed.';
        const premiumLink = document.createElement('a');
        premiumLink.href = '/products/'; premiumLink.className = 'link-arrow'; premiumLink.textContent = 'Explore Our Premium Ecosystem →';
        premium.append(premiumText, premiumLink); message.append(premium);
        const close = document.createElement('button'); close.type = 'button'; close.className = 'free-pass-submit';
        close.textContent = 'Close'; close.addEventListener('click', () => dialog.close()); message.append(close);
        form.hidden = true;
        dialog.querySelector('.free-pass-disclosure').hidden = true;
        dialog.querySelector('.free-pass-inner').append(message);
      } catch {
        feedback.textContent = 'Could not confirm registration. If you already received a Zoom confirmation, do not register again. Otherwise, please try later.';
      } finally {
        button.disabled = false;
        button.textContent = 'Complete free registration →';
      }
    }

    function handleClose() {
      feedback.textContent = '';
      form.reset(); form.hidden = false;
      dialog.querySelector('.free-pass-intro').hidden = false;
      dialog.querySelector('.free-pass-disclosure').hidden = false;
      dialog.querySelector('#research-registration-title').textContent = 'Register to Attend for Free';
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
    <dialog id="research-registration-dialog" className="free-pass-dialog" aria-labelledby="research-registration-title">
      <div className="free-pass-inner">
        <button className="free-pass-close" type="button" data-close-research-registration aria-label="Close research registration">×</button>
        <p className="eyebrow">December 15–16, 2026 · Virtual Conference</p>
        <h2 id="research-registration-title">Register to Attend for Free</h2>
        <p className="free-pass-intro">Everyone can attend for free. All attendees, including Premium members, must register. One registration covers both days and includes complimentary pre-conference research. Zoom will email your joining details and reminders. Your research password is provided in the website confirmation.</p>
        <form id="research-registration-form" name="december-2026-research-registration" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="december-2026-research-registration" />
          <input type="hidden" name="event" value="December 15–16, 2026 Virtual Microcap Conference" />
          <input type="hidden" name="registration_source" value="conference-research-hub" />
          <p className="hidden-honeypot"><label>Leave this blank <input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p>
          <label htmlFor="research-registration-first">First name</label>
          <input id="research-registration-first" type="text" name="first_name" autoComplete="given-name" maxLength={100} required />
          <label htmlFor="research-registration-last">Last name (optional)</label>
          <input id="research-registration-last" type="text" name="last_name" autoComplete="family-name" maxLength={100} />
          <input type="hidden" name="name" value="" />
          <label htmlFor="research-registration-email">Email</label>
          <input id="research-registration-email" type="email" name="email" autoComplete="email" maxLength={180} required />
          <label className="free-pass-checkbox"><input type="checkbox" name="marketing_opt_in" value="yes" /><span>Also send me occasional updates about future events. (Optional)</span></label>
          <button className="free-pass-submit" type="submit">Register for Free Research &amp; Conference Access →</button>
          <p className="free-pass-feedback" id="research-registration-feedback" role="status" aria-live="polite"></p>
        </form>
        <p className="free-pass-disclosure">Zoom processes your conference registration and sends your personal joining information. Research access is provided through the protected attendee research area. When enabled, your research password appears immediately after registration. Optional future-event marketing is a separate choice.</p>
      </div>
    </dialog>
  );
}
