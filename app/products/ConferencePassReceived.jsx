'use client';
import { useEffect } from 'react';

export default function ConferencePassReceived() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('conference-pass') === 'received') {
      const note = document.getElementById('conference-pass-received');
      if (note) note.hidden = false;
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    }
  }, []);
  return null;
}
