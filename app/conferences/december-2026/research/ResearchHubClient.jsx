'use client';
import { useEffect } from 'react';

export default function ResearchHubClient() {
  useEffect(() => {
    const form = document.getElementById('hub-research-password-form');
    const input = document.getElementById('hub-research-password');
    const feedback = document.getElementById('hub-research-feedback');
    const toggle = document.getElementById('hub-password-visibility');
    const unlocked = document.getElementById('hub-research-unlocked');
    const login = document.querySelector('.research-hub-login');
    if (!form || !input || !feedback || !toggle || !unlocked || !login) return;

    if (location.hash === '#hub-research-password') requestAnimationFrame(() => input.focus());

    function handleToggle() {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      toggle.textContent = showing ? 'Show' : 'Hide';
      toggle.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      toggle.setAttribute('aria-pressed', String(!showing));
    }
    toggle.addEventListener('click', handleToggle);

    // Check if already authenticated
    fetch('/api/research-access', { credentials: 'same-origin', cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.authenticated) {
          login.hidden = true;
          unlocked.hidden = false;
          document.querySelector('.research-hub-register')?.setAttribute('hidden', '');
        }
      }).catch(() => {});

    async function handleSubmit(event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const submit = form.querySelector('[type="submit"]');
      if (submit.disabled) return;
      submit.disabled = true;
      feedback.hidden = true;
      feedback.textContent = '';
      try {
        const response = await fetch('/api/research-access', {
          method: 'POST', credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: input.value })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          feedback.textContent = result.message || 'Unable to unlock research. Please try again.';
          feedback.hidden = false;
          return;
        }
        input.value = '';
        window.location.assign('/conferences/december-2026/research/assets/');
      } catch {
        feedback.textContent = 'Could not verify research access right now. Please try again.';
        feedback.hidden = false;
      } finally {
        submit.disabled = false;
      }
    }
    form.addEventListener('submit', handleSubmit);

    return () => {
      toggle.removeEventListener('click', handleToggle);
      form.removeEventListener('submit', handleSubmit);
    };
  }, []);

  return null;
}
