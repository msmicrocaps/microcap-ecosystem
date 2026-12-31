'use client';
import { useEffect } from 'react';

export default function ArchiveBrowser({ archiveSessions, archiveEvents, archiveDescriptions }) {
  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const search = document.getElementById('archive-search'), suggestions = document.getElementById('archive-suggestions');
    const categories = [...document.querySelectorAll('[data-category]')], counter = document.getElementById('archive-counter');
    const results = document.getElementById('archive-results'), empty = document.getElementById('archive-empty'), filters = document.getElementById('archive-current-filters');
    const dialog = document.getElementById('archive-player');
    const frameHolder = document.getElementById('archive-frame');
    const playerTitle = document.getElementById('archive-player-title');
    const playerMeta = document.getElementById('archive-player-meta');
    if (!search || !dialog || !frameHolder || !results) return () => ac.abort();
    const mobilePlayback = () => window.matchMedia('(max-width:760px), (max-height:500px) and (pointer:coarse)').matches;
    function closeDesktopVideo() { if (dialog.open) dialog.close(); frameHolder.replaceChildren(); }
    document.getElementById('archive-player-close').addEventListener('click', closeDesktopVideo, { signal });
    dialog.addEventListener('click', e => { if (e.target === dialog) closeDesktopVideo(); }, { signal });
    dialog.addEventListener('close', () => frameHolder.replaceChildren(), { signal });
    // Continue original archive browser logic with AbortSignal cleanup.
    (function () {
      const state = { category: '', suggestions: [], selected: -1, entity: null };
      const safe = x => String(x ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      const norm = x => String(x || '').toLowerCase().trim().replace(/\s+/g, ' ');
      const dateLabel = iso => { const d = new Date(iso + 'T12:00:00'); return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
      const events = [...archiveEvents].sort((a, b) => b.dates[1].localeCompare(a.dates[1]));
      const conferenceSelect = document.getElementById('archive-conference-select');
      const byId = new Map(archiveSessions.map(s => [s.id, s]));
      results.addEventListener('error', event => {
        const img = event.target;
        if (!(img instanceof HTMLImageElement) || !img.classList.contains('archive-company-logo')) return;
        const alternate = img.dataset.fallback;
        if (alternate) { delete img.dataset.fallback; img.src = alternate; }
        else img.closest('.archive-company-logo-shell')?.remove();
      }, { capture: true, signal });
      const selectedEl = document.getElementById('archive-selected-entity');
      const entities = new Map();
      const addCompany = (ticker, name, symbols, session) => {
        if (!ticker || !name) return;
        const key = 'company:' + norm(ticker);
        if (!entities.has(key)) entities.set(key, { key, type: 'company', name, symbols: new Set(), sessions: new Set(), roles: new Set(), companies: new Set(), formats: new Set() });
        const e = entities.get(key); symbols.forEach(t => e.symbols.add(t)); e.sessions.add(session.id); e.formats.add(session.category);
        if (name.length > e.name.length) e.name = name;
      };
      const addPerson = (name, role, session) => {
        if (!name) return;
        const key = 'person:' + norm(name);
        if (!entities.has(key)) entities.set(key, { key, type: 'person', name, symbols: new Set(), sessions: new Set(), roles: new Set(), companies: new Set(), formats: new Set(), executiveCompanies: new Map(), investorAppearances: 0 });
        const e = entities.get(key); e.sessions.add(session.id); e.formats.add(session.category);
        const executive = session.sessionType === 'Company Presentation';
        if (executive) {
          if (role) e.roles.add(role);
          if (session.company) {
            e.companies.add(session.company);
            if (!e.executiveCompanies.has(session.company)) e.executiveCompanies.set(session.company, new Set());
            (session.symbols || []).forEach(t => e.executiveCompanies.get(session.company).add(t));
          }
        } else {
          if (/^(investor|investors)$/i.test(role) || session.sessionType === 'Stock Pitch' || session.sessionType === 'Roundtable') e.investorAppearances++;
          if (role && !/^(investor|investors)$/i.test(role)) e.roles.add(role);
        }
      };
      archiveSessions.forEach(s => {
        const primary = s.primarySymbols || [];
        const names = primary.length > 1 && s.company.includes(' & ') ? s.company.split(' & ') : [s.company];
        primary.forEach((ticker, i) => {
          const name = (names.length === primary.length ? names[i] : s.company).trim();
          const linkedUs = (s.usSymbols || []).filter(t => t && ((s.symbols || []).includes(t)));
          const symbols = primary.length === 1 ? [ticker, ...linkedUs] : [ticker, ...linkedUs.filter((t, j) => j === i)];
          addCompany(ticker, name, symbols, s);
        });
        const people = String(s.presenter || '').split(/[;,]/).map(v => v.trim()).filter(Boolean);
        const roles = String(s.role || '').split(';').map(v => v.trim());
        people.forEach((person, i) => {
          const role = roles.length === people.length ? roles[i] : roles.length === 1 ? roles[0] : '';
          addPerson(person, role, s);
        });
      });
      const choices = [...entities.values()].map(e => ({
        ...e, symbols: [...e.symbols], sessions: [...e.sessions], roles: [...e.roles],
        companies: [...e.companies], formats: [...e.formats],
        executiveCompanies: e.executiveCompanies ? [...e.executiveCompanies].map(([company, tickers]) => ({ company, symbols: [...tickers] })) : []
      }));
      const entityByKey = new Map(choices.map(e => [e.key, e]));
      const candidateSessions = () => archiveSessions.filter(s => !state.category || s.category === state.category);
      const entityCount = e => candidateSessions().filter(s => e.sessions.includes(s.id)).length;
      const entityLabel = e => e.name;
      const entityMatches = (e, q) => {
        const words = norm(e.name).split(/[\s,.&-]+/).filter(Boolean);
        const symbols = e.symbols.map(norm);
        const n = norm(e.name);
        if (symbols.includes(q)) return 0;
        if (n === q) return 1;
        if (symbols.some(s => s.startsWith(q))) return 2;
        if (words.some(w => w === q)) return 3;
        if (words.some(w => w.startsWith(q))) return 4;
        if (n.startsWith(q)) return 5;
        if (symbols.some(s => s.includes(q))) return 6;
        if (e.type === 'company' && n.includes(q)) return 7;
        return Infinity;
      };
      function matching() {
        const text = norm(search.value);
        return candidateSessions().filter(s => {
          if (state.entity && !state.entity.sessions.includes(s.id)) return false;
          if (!text) return true;
          return [s.symbol, ...(s.symbols || []), s.company, s.title, s.presenter, s.role, s.eventName, s.sessionType].join(' ').toLowerCase().includes(text);
        });
      }
      function card(s) {
        const isCompany = s.category === 'Company Presentations';
        const isPitch = s.category === 'Stock Pitches';
        const isRoundtable = s.category === 'Roundtables';
        const theme = { 'Company Presentations': 'company', 'Stock Pitches': 'pitch', 'Investor Insights': 'insight', 'Roundtables': 'roundtable', 'Expert Insights': 'other' }[s.category] || 'other';
        const primary = s.primarySymbols || [];
        const secondary = s.usSymbols || [];
        const tickers = primary.map(t => '<span class="archive-ticker">' + safe(t) + '</span>').join('') +
          secondary.map(t => '<span class="archive-ticker archive-ticker-us">OTC: ' + safe(t) + '</span>').join('');
        const logos = primary.length ? '<span class="archive-company-logo-group">' + primary.map((ticker, i) => {
          const alternate = secondary.length === primary.length ? secondary[i] : primary.length === 1 ? secondary[0] : '';
          const localLogos = { 'ALCH.V': 'ALCH.V.webp', 'AUUA.V': 'AUUA.V.webp', 'CNS.L': 'CNS.L.webp', 'WOLF.V': 'WOLF.V.webp' };
          const url = localLogos[ticker]
            ? '/assets/company-logos/' + localLogos[ticker]
            : 'https://images.financialmodelingprep.com/symbol/' + encodeURIComponent(ticker) + '.png';
          const fallback = alternate ? ' data-fallback="' + safe('https://images.financialmodelingprep.com/symbol/' + encodeURIComponent(alternate) + '.png') + '"' : '';
          return '<span class="archive-company-logo-shell" title="' + safe(ticker) + '"><img class="archive-company-logo" src="' + safe(url) + '"' + fallback + ' alt="" loading="lazy" decoding="async"></span>';
        }).join('') + '</span>' : '';
        const headline = isRoundtable ? (s.vimeoId === '1216521851' ? 'AI Memory Stocks' : 'Investor Roundtable') :
          isCompany || isPitch ? s.company : s.presenter;
        const subline = isCompany ? '' : isPitch ? '' : isRoundtable ? 'Investor perspectives' :
          s.sessionType === 'InfoArb Case Study' ? 'InfoArb case study' : s.sessionType === 'Special Guest' ? 'Special guest' : '';
        const presenterOnThumb = isCompany
          ? '<span class="archive-thumb-presenter">' + safe(s.presenter) + (s.role ? ' · ' + safe(s.role) : '') + '</span>'
          : isPitch ? '<span class="archive-thumb-presenter">Pitched by ' + safe(s.presenter) + '</span>' : '';
        const presenterBelow = isRoundtable ? '<p class="archive-speaker-note">' + safe(s.presenter) + '</p>' : '';
        const classifications = s.classifications || [];
        const classificationDetails = isCompany && classifications.length
          ? '<div class="archive-classifications" aria-label="Company industry and product">' + classifications.map(item =>
            '<div class="archive-classification-entry">' +
            '<div class="archive-classification-line"><span class="archive-classification-label">Industry</span><span class="archive-classification-value">' + safe(item.industry) + '</span></div>' +
            '<div class="archive-classification-line"><span class="archive-classification-label">Product</span><span class="archive-classification-value">' + safe(item.product) + '</span></div>' +
            '</div>').join('') + '</div>' : '';
        const description = !isCompany ? (archiveDescriptions[s.vimeoId] || '') : '';
        return '<article class="archive-video-card archive-simplified-card' + (isCompany ? ' archive-company-session' : '') + (isPitch ? ' archive-pitch-session' : '') + (s.category === 'Investor Insights' ? ' archive-investor-session' : '') + (isRoundtable ? ' archive-roundtable-session' : '') + (s.category === 'Expert Insights' ? ' archive-expert-session' : '') + '">' +
          '<div class="archive-media-slot"><button class="archive-video-art theme-' + theme + '" type="button" data-play="' + safe(s.id) + '" aria-label="Play ' + safe(s.title) + '">' +
          '<span class="archive-thumb-label">' + safe(s.category) + '</span>' + logos +
          '<span class="archive-thumb-body"><span class="archive-thumb-company">' + safe(headline) + '</span>' +
          (subline ? '<span class="archive-thumb-symbol">' + safe(subline) + '</span>' : '') +
          ((isCompany || isPitch) && tickers ? '<span class="archive-thumb-tickers">' + tickers + '</span>' : '') +
          presenterOnThumb +
          '</span><span class="archive-thumb-play" aria-hidden="true">▶</span></button></div>' +
          '<div class="archive-video-copy"><time class="archive-video-event" datetime="' + safe(s.date) + '">' + safe(dateLabel(s.date)) + '</time>' +
          presenterBelow + classificationDetails +
          (description ? '<p class="archive-session-description">' + safe(description) + '</p>' : '') +
          '</div></article>';
      }
      function render() {
        const found = matching();
        const typeChip = document.getElementById('archive-type-title');
        typeChip.textContent = state.category ? 'Session type: ' + state.category + ' ×' : 'All Conferences';
        typeChip.disabled = !state.category;
        typeChip.setAttribute('aria-label', state.category ? 'Clear session type: ' + state.category : 'All Conferences');
        counter.textContent = found.length + ' recording' + (found.length === 1 ? '' : 's');
        const grouped = new Map();
        found.forEach(s => { if (!grouped.has(s.eventId)) grouped.set(s.eventId, []); grouped.get(s.eventId).push(s); });
        const visibleEvents = events.filter(e => grouped.has(e.id));
        results.innerHTML = visibleEvents.map(e => {
          const list = grouped.get(e.id).sort((a,b)=>a.order-b.order);
          const sectionId = e.id === 'december-2026' ? e.id + '-recordings' : e.id;
          return '<section id="'+safe(sectionId)+'" class="archive-conference-group archive-conference-anchor" tabindex="-1"><div class="archive-group-heading"><h3>'+safe(e.name)+'</h3><span class="archive-conference-count">'+list.length+' recording'+(list.length===1?'':'s')+'</span></div><div class="archive-video-grid">'+list.map(card).join('')+'</div></section>';
        }).join('');
        empty.hidden = found.length > 0;
        categories.forEach(b => { const active = b.dataset.category === state.category; b.classList.toggle('is-selected', active); b.setAttribute('aria-pressed', String(active)); });
        selectedEl.hidden = !state.entity;
        selectedEl.innerHTML = state.entity ? '<span class="archive-entity-chip"><span>' + safe(entityLabel(state.entity)) + '</span><button type="button" id="archive-entity-clear" aria-label="Remove ' + safe(entityLabel(state.entity)) + ' filter">×</button></span>' : '';
        selectedEl.querySelector('button')?.addEventListener('click', () => { state.entity = null; hideSuggestions(); render(); search.focus(); });
        const active = [];
        if (search.value.trim()) active.push({ label: 'Search: ' + search.value.trim(), clear: () => { search.value = ''; } });
        filters.hidden = !active.length;
        filters.replaceChildren(...active.map(item => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = item.label + ' ×'; b.setAttribute('aria-label', 'Remove ' + item.label);
          b.addEventListener('click', () => { item.clear(); hideSuggestions(); render(); }); return b;
        }));
      }
      function hideSuggestions() {
        state.suggestions = []; state.selected = -1; suggestions.hidden = true; suggestions.replaceChildren();
        search.setAttribute('aria-expanded', 'false'); search.removeAttribute('aria-activedescendant');
      }
      function mark() {
        [...suggestions.querySelectorAll('[role="option"]')].forEach((el, i) => el.setAttribute('aria-selected', String(i === state.selected)));
        if (state.selected >= 0) {
          const el = document.getElementById('archive-suggestion-' + state.selected);
          if (el) { search.setAttribute('aria-activedescendant', el.id); el.scrollIntoView({ block: 'nearest' }); }
        } else search.removeAttribute('aria-activedescendant');
      }
      function suggest() {
        const q = norm(search.value); if (!q) { hideSuggestions(); return; }
        const applicable = choices.map(e => ({ e, score: entityMatches(e, q), count: entityCount(e) }))
          .filter(x => Number.isFinite(x.score) && x.count > 0)
          .sort((a, b) => (a.e.type === 'company' ? 0 : 1) - (b.e.type === 'company' ? 0 : 1) || a.score - b.score || b.count - a.count || a.e.name.localeCompare(b.e.name))
          .slice(0, 8);
        state.suggestions = applicable.map(x => ({ ...x.e, count: x.count }));
        state.selected = -1;
        if (!state.suggestions.length) { hideSuggestions(); return; }
        let currentType = '';
        suggestions.innerHTML = state.suggestions.map((e, i) => {
          const type = e.type === 'company' ? 'Companies' : 'Presenters & investors';
          const heading = type === currentType ? '' : '<div class="archive-suggestion-heading" role="presentation">' + type + '</div>';
          currentType = type;
          const symbols = e.symbols.map(s => '<span class="archive-suggestion-symbol">(' + safe(s) + ')</span>').join(' ');
          const isInvestor = e.investorAppearances > 0;
          const roleText = e.roles.filter(r => !/^(investor|investors)$/i.test(r)).slice(0, 2).join(', ');
          const executiveDetail = e.executiveCompanies.length === 1
            ? e.executiveCompanies[0].company + ' ' + e.executiveCompanies[0].symbols.map(t => '(' + t + ')').join(' ')
            : e.executiveCompanies.length > 1 ? 'Presented for ' + e.executiveCompanies.length + ' companies' : '';
          const formatText = e.formats.map(t => t === 'Stock Pitches' ? 'Stock pitches' : t === 'Roundtables' ? 'Roundtables' : t === 'Investor Insights' ? 'Investor insights' : t === 'Expert Insights' ? 'Expert insights' : t).join(' · ');
          const detail = e.type === 'company' ? symbols :
            [isInvestor ? 'Investor / participant' : roleText, isInvestor ? formatText : executiveDetail].filter(Boolean).map(safe).join(' · ');
          return heading + '<button type="button" role="option" id="archive-suggestion-' + i + '" data-index="' + i + '" aria-selected="false">' +
            '<span class="archive-suggestion-text"><strong>' + safe(e.name) + '</strong><span class="archive-suggestion-context">' + detail + '</span></span>' +
            '<small class="archive-suggestion-count">' + e.count + ' recording' + (e.count === 1 ? '' : 's') + '</small></button>';
        }).join('');
        suggestions.hidden = false; search.setAttribute('aria-expanded', 'true'); search.removeAttribute('aria-activedescendant');
      }
      function applyChoice(index) {
        const e = state.suggestions[index]; if (!e) return;
        state.entity = entityByKey.get(e.key);
        search.value = ''; hideSuggestions(); render(); search.focus();
        document.getElementById('recordings').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      search.addEventListener('input', () => {
        if (state.entity) state.entity = null;
        render(); suggest();
      }, { signal });
      search.addEventListener('keydown', e => {
        if (e.key === 'Escape') { hideSuggestions(); return; }
        if (e.key === 'Tab') { hideSuggestions(); return; }
        if (suggestions.hidden) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); state.selected = state.selected < 0 ? 0 : (state.selected + 1) % state.suggestions.length; mark(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); state.selected = state.selected < 0 ? state.suggestions.length - 1 : (state.selected - 1 + state.suggestions.length) % state.suggestions.length; mark(); }
        if (e.key === 'Enter') { e.preventDefault(); applyChoice(state.selected < 0 ? 0 : state.selected); }
      }, { signal });
      suggestions.addEventListener('click', e => {
        const button = e.target.closest('[data-index]');
        if (button) applyChoice(Number(button.dataset.index));
      }, { signal });
      document.addEventListener('pointerdown', e => {
        if (!e.target.closest('.archive-search-combobox')) hideSuggestions();
      }, { signal });
      document.addEventListener('focusin', e => {
        if (!e.target.closest('.archive-search-combobox')) hideSuggestions();
      }, { signal });
      search.addEventListener('focus', () => { if (search.value.trim()) suggest(); }, { signal });
      function reset() { search.value = ''; state.category = ''; state.entity = null; hideSuggestions(); render(); }
      // Conference links are navigation, not filters. Restore all sessions only
      // when the current filters hide the requested conference.
      function jumpToConference(id, focus = false) {
        if (!events.some(event => event.id === id)) {
          if (conferenceSelect) conferenceSelect.value = '';
          return;
        }
        let section = document.getElementById(id);
        if (!section) {
          reset();
          section = document.getElementById(id);
        }
        if (!section) return;
        if (conferenceSelect) conferenceSelect.value = id;
        if (focus) section.focus({ preventScroll: true });
        section.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      function jumpFromHash() {
        let id;
        try { id = decodeURIComponent(window.location.hash.slice(1)); }
        catch { return; }
        jumpToConference(id);
      }
      conferenceSelect?.addEventListener('change', () => {
        const id = conferenceSelect.value;
        if (!id) return;
        if (window.location.hash !== '#' + id) {
          window.history.pushState(window.history.state, '', '#' + id);
        }
        jumpToConference(id, true);
      }, { signal });
      window.addEventListener('hashchange', jumpFromHash, { signal });
      window.addEventListener('popstate', jumpFromHash, { signal });
      categories.forEach(b => b.addEventListener('click', () => {
        state.category = b.dataset.category;
        if (state.entity && !entityCount(state.entity)) state.entity = null;
        hideSuggestions(); render();
        document.getElementById('recordings').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, { signal }));
      document.getElementById('archive-clear').addEventListener('click', reset, { signal });
      document.getElementById('archive-empty-reset').addEventListener('click', reset, { signal });
      results.addEventListener('click', event => {
        const button = event.target.closest('[data-play]');
        if (!button) return;
        const s = byId.get(button.dataset.play);
        if (!s || !/^\d+$/.test(s.vimeoId)) return;
        const iframe = document.createElement('iframe');
        const mobile = mobilePlayback();
        iframe.src = 'https://player.vimeo.com/video/' + s.vimeoId + (mobile ? '?autoplay=0&muted=0&playsinline=1&title=0&byline=0' : '?autoplay=1&title=0&byline=0');
        iframe.title = s.title;
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        playerTitle.textContent = s.title;
        playerMeta.textContent = s.eventName + ' · ' + dateLabel(s.date);
        frameHolder.replaceChildren(iframe);
        dialog.showModal();
      }, { signal });
      render();
      // The archive cards are rendered after hydration, so initial deep links
      // need a second scroll once their target section exists.
      jumpFromHash();
    })();
    return () => {
      ac.abort();
      frameHolder.replaceChildren();
      results.replaceChildren();
      suggestions.replaceChildren();
      suggestions.hidden = true;
    };
  }, [archiveSessions, archiveEvents, archiveDescriptions]);

  return null;
}
