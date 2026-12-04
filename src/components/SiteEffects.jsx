'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function withTrailingSlash(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export default function SiteEffects() {
  const pathname = withTrailingSlash(usePathname());

  useEffect(() => {
    // Research CTA state script — rebinds on route changes because CTAs live on specific pages.
    const hub = '/conferences/december-2026/research/';
    const assets = '/conferences/december-2026/research/assets/';
    const flag = 'dec2026_research_registered';
    const buttons = [...document.querySelectorAll('[data-research-cta]')];
    let registered = false;
    try { registered = localStorage.getItem(flag) === 'yes'; } catch {}
    let state = registered ? 'locked' : 'new';
    const textNode = (el) => [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    const refresh = () => {
      for (const el of buttons) {
        if (state === 'new') {
          if (el.dataset.researchOriginalText !== undefined) {
            const node = textNode(el);
            if (node) node.textContent = el.dataset.researchOriginalText;
          }
          if (el.dataset.researchOriginalAria !== undefined) {
            if (el.dataset.researchOriginalAria) el.setAttribute('aria-label', el.dataset.researchOriginalAria);
            else el.removeAttribute('aria-label');
          }
        } else {
          const label = state === 'unlocked' ? 'View Research Assets' : 'Unlock Research';
          const node = textNode(el); if (node) node.textContent = label + ' ';
          el.setAttribute('aria-label', state === 'unlocked'
            ? 'View the protected pre-conference research assets'
            : 'Enter your password to unlock pre-conference research');
        }
      }
    };
    buttons.forEach(el => {
      el.dataset.researchOriginalText = textNode(el)?.textContent || '';
      el.dataset.researchOriginalAria = el.getAttribute('aria-label') || '';
    });
    if (buttons.length) refresh();

    let cancelled = false;
    const verify = () => fetch('/api/research-access', { credentials: 'same-origin', cache: 'no-store' })
      .then(r => r.ok ? r.json() : null).then(data => {
        if (cancelled || !buttons.length) return;
        if (data?.authenticated) {
          state = 'unlocked';
          try { localStorage.setItem(flag, 'yes'); } catch {}
        } else {
          let stored = false; try { stored = localStorage.getItem(flag) === 'yes'; } catch {}
          state = stored ? 'locked' : 'new';
        }
        refresh();
      }).catch(() => {});
    if (buttons.length) verify();

    function onRegistrationComplete() {
      state = 'locked'; try { localStorage.setItem(flag, 'yes'); } catch {}
      refresh(); verify();
    }
    function onResearchClick(event) {
      const el = event.target.closest('[data-research-cta]');
      if (!el || !buttons.includes(el) || state === 'new') return;
      event.preventDefault();
      event.stopPropagation();
      const currentPath = withTrailingSlash(window.location.pathname);
      if (state === 'locked' && currentPath === hub) {
        const input = document.getElementById('hub-research-password');
        if (input) { input.focus(); return; }
      }
      window.location.assign(state === 'unlocked' ? assets : hub + '#hub-research-password');
    }
    document.addEventListener('research-registration-complete', onRegistrationComplete);
    document.addEventListener('click', onResearchClick, true);

    // Keep the selected tab visible on mobile and enable same-row scrolling.
    const strip = document.getElementById('conference-tab-strip');
    const prev = document.querySelector('[data-circuit-scroll="-1"]');
    const next = document.querySelector('[data-circuit-scroll="1"]');
    const mobile = window.matchMedia('(max-width:760px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateArrows = () => {
      if (!strip || !prev || !next) return;
      const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
      prev.disabled = strip.scrollLeft <= 2;
      next.disabled = strip.scrollLeft >= max - 2;
    };
    const showActiveTab = () => {
      if (!strip) return;
      const active = strip.querySelector('[aria-current="page"]');
      if (active && mobile.matches) {
        const bounds = strip.getBoundingClientRect();
        const tab = active.getBoundingClientRect();
        if (tab.left < bounds.left || tab.right > bounds.right) {
          strip.scrollLeft += tab.left - bounds.left - (bounds.width - tab.width) / 2;
        }
      }
      updateArrows();
    };
    const moveTabs = direction => strip?.scrollBy({
      left: direction * Math.max(120, strip.clientWidth * .72),
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
    const movePrev = () => moveTabs(-1);
    const moveNext = () => moveTabs(1);
    prev?.addEventListener('click', movePrev);
    next?.addEventListener('click', moveNext);
    strip?.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', showActiveTab);
    const tabFrame = requestAnimationFrame(showActiveTab);
    let tabDisposed = false;
    document.fonts?.ready.then(() => { if (!tabDisposed) showActiveTab(); });

    // Circuit dropdown close script
    const circuit = document.getElementById('circuit-dropdown');
    function handleOutsideClick(e) {
      if (circuit && !circuit.contains(e.target)) circuit.open = false;
    }
    function handleEscape(e) {
      if (circuit && e.key === 'Escape' && circuit.open) {
        circuit.open = false;
        circuit.querySelector('summary')?.focus();
      }
    }
    if (circuit) {
      document.addEventListener('click', handleOutsideClick);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      cancelled = true;
      tabDisposed = true;
      cancelAnimationFrame(tabFrame);
      prev?.removeEventListener('click', movePrev);
      next?.removeEventListener('click', moveNext);
      strip?.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', showActiveTab);
      document.removeEventListener('research-registration-complete', onRegistrationComplete);
      document.removeEventListener('click', onResearchClick, true);
      if (circuit) {
        document.removeEventListener('click', handleOutsideClick);
        document.removeEventListener('keydown', handleEscape);
      }
    };
  }, [pathname]);

  return null;
}
