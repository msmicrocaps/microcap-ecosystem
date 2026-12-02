'use client';
import { useEffect } from 'react';

export default function AssetsAccessCheck() {
  useEffect(() => {
    (async () => {
      const loading = document.getElementById('research-access-loading');
      const content = document.getElementById('protected-research-content');
      try {
        const response = await fetch('/api/research-assets', { credentials: 'same-origin', cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          const available = new Set(Array.isArray(data.availablePdfs) ? data.availablePdfs : []);
          content.querySelectorAll('[data-pdf-id]').forEach(cell => {
            const ready = available.has(cell.dataset.pdfId);
            const pending = cell.querySelector('[data-pdf-pending]');
            const actions = cell.querySelector('[data-pdf-actions]');
            if (pending && actions) {
              pending.hidden = ready;
              actions.hidden = !ready;
            }
          });
          loading.hidden = true;
          content.hidden = false;
          return;
        }
      } catch {}
      // The Research Hub is the one place to register or enter the password.
      window.location.replace('/conferences/december-2026/research/');
    })();
  }, []);

  return null;
}
