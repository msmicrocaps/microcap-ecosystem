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
      tabDisposed = true;
      cancelAnimationFrame(tabFrame);
      prev?.removeEventListener('click', movePrev);
      next?.removeEventListener('click', moveNext);
      strip?.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', showActiveTab);
      if (circuit) {
        document.removeEventListener('click', handleOutsideClick);
        document.removeEventListener('keydown', handleEscape);
      }
    };
  }, [pathname]);

  return null;
}
