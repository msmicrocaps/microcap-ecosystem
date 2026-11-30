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
