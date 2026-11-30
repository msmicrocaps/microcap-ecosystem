'use client';
import { useEffect } from 'react';

export default function ForCompaniesClient() {
  useEffect(() => {
    const dialog = document.getElementById('fc-video-dialog');
    const holder = document.getElementById('fc-video-frame');
    const heading = document.getElementById('fc-video-dialog-title');
    if (!dialog || !holder || !heading) return;

    const close = () => { if (dialog.open) dialog.close(); holder.replaceChildren(); };
    const closeBtn = document.getElementById('fc-video-close');
    closeBtn?.addEventListener('click', close);
    dialog.addEventListener('close', () => holder.replaceChildren());
    dialog.addEventListener('click', e => { if (e.target === dialog) close(); });

    function handleVideoClick(event) {
      const trigger = event.target.closest('[data-company-video]');
      if (!trigger) return;
      const id = trigger.dataset.companyVideo || '';
      if (!/^\d{8,12}$/.test(id)) return;
      event.preventDefault();
      const iframe = document.createElement('iframe');
      iframe.src = 'https://player.vimeo.com/video/' + id + '?autoplay=1&title=0&byline=0&playsinline=1';
      iframe.title = trigger.dataset.companyTitle || 'Recorded conference presentation';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      heading.textContent = iframe.title;
      holder.replaceChildren(iframe);
      dialog.showModal();
    }
    document.addEventListener('click', handleVideoClick);

    return () => {
      closeBtn?.removeEventListener('click', close);
      document.removeEventListener('click', handleVideoClick);
    };
  }, []);

  return null;
}
