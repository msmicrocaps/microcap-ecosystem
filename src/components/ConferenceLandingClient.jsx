'use client';
import { useEffect } from 'react';

export default function ConferenceLandingClient() {
  useEffect(() => {
    const modal = document.getElementById('circuit-sample-dialog');
    const holder = document.getElementById('circuit-sample-frame');
    const modalTitle = document.getElementById('circuit-sample-title');
    if (!modal || !holder || !modalTitle) return;

    const mobilePlayback = () => window.matchMedia('(max-width:760px), (max-height:500px) and (pointer:coarse)').matches;

    function closeModal() {
      if (modal.open) modal.close();
      holder.replaceChildren();
    }

    const closeBtn = document.getElementById('circuit-sample-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    modal.addEventListener('close', () => holder.replaceChildren());

    // Format carousel controls
    const track = document.getElementById('format-samples');
    const position = document.getElementById('format-position');
    const prev = document.getElementById('format-prev');
    const next = document.getElementById('format-next');
    if (track && position && prev && next) {
      const items = [...track.querySelectorAll('.format-card')];
      const current = () => Math.max(0, items.reduce((best, item, i) =>
        Math.abs((item.offsetLeft - items[0].offsetLeft) - track.scrollLeft) <
        Math.abs((items[best].offsetLeft - items[0].offsetLeft) - track.scrollLeft) ? i : best, 0));
      const update = () => {
        const i = current();
        position.textContent = (i + 1) + ' of ' + items.length;
        prev.disabled = i === 0;
        next.disabled = i === items.length - 1;
      };
      const move = direction => {
        const i = Math.max(0, Math.min(items.length - 1, current() + direction));
        track.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
      };
      prev.addEventListener('click', () => move(-1));
      next.addEventListener('click', () => move(1));
      track.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    }

    // Video button handler
    const trackElement = document.getElementById('format-samples');
    function handleVideoClick(event) {
      const trigger = event.target.closest('[data-sample-video]');
      if (!trigger || !/^\d+$/.test(trigger.dataset.sampleVideo)) return;
      const iframe = document.createElement('iframe');
      const mobile = mobilePlayback();
      iframe.src = 'https://player.vimeo.com/video/' + trigger.dataset.sampleVideo +
        (mobile ? '?autoplay=0&muted=0&playsinline=1&title=0&byline=0' : '?autoplay=1&title=0&byline=0');
      iframe.title = trigger.dataset.sampleTitle || 'Conference session';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      modalTitle.textContent = iframe.title;
      holder.replaceChildren(iframe);
      modal.showModal();
    }
    trackElement?.addEventListener('click', handleVideoClick);

    return () => {
      closeBtn?.removeEventListener('click', closeModal);
      trackElement?.removeEventListener('click', handleVideoClick);
    };
  }, []);

  return null;
}
