import { pageMetadata } from '@/lib/metadata.js';
import Icon from '@/components/Icon.jsx';
import { archiveEvents as olderEvents, archiveSessions as olderSessions } from '@/data/archiveCatalog.js';
import { archiveDescriptions } from '@/data/archiveDescriptions.js';
import ArchiveBrowser from './ArchiveBrowser.jsx';
import ConferenceCTA from '@/components/ConferenceCTA.jsx';
import { pastEvents } from '@/data/events.js';
import { decemberReplayData } from '@/lib/december-replays.js';
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Conference Video Archive',
  description: 'Browse microcap conference recordings by session type, organized by conference.',
  pathname: '/conferences/archive/'
});

const categoryInfo = [
  { name: 'Company Presentations', icon: 'screen' },
  { name: 'Stock Pitches', icon: 'bars' },
  { name: 'Investor Insights', icon: 'layers' },
  { name: 'Roundtables', icon: 'video' },
  { name: 'Expert Insights', icon: 'play' },
  { name: 'Fireside Chats', icon: 'video' },
  { name: 'Opening Comments', icon: 'layers' }
];

export default function ArchivePage() {
  const december = decemberReplayData();
  const decemberArchived = pastEvents.some(e => e.id === 'december-2026');
  const archiveEvents = [...(decemberArchived ? [december.archiveEvent] : []), ...olderEvents];
  const archiveSessions = [...(decemberArchived ? december.archiveSessions : []), ...olderSessions];
  const categories = categoryInfo.map(c => ({
    ...c,
    count: archiveSessions.filter(s => s.category === c.name).length
  }));
  const conferenceCount = archiveEvents.filter(e => !e.isSpecial).length;

  return (
    <div className="archive-page">
      <div className="shell">
        <header className="archive-intro">
          <p className="eyebrow line">Conference Circuit / Archive</p>
          <h1>Conference Archive</h1>
          <p className="lead">Browse recordings organized by conference, or select a session type.</p>
          <div className="archive-stats archive-stats-mobile">
            <span><strong>{conferenceCount}</strong> conferences</span>
            <span><strong>{archiveSessions.length}</strong> recordings</span>
            <span>2024–2026</span>
          </div>
        </header>
        {decemberArchived && <section id="december-2026" className="event-card latest-event archive-conference-anchor" aria-label="December conference" tabIndex={-1}><h2>December 2026 Virtual Microcap Conference</h2><p>December 15–16, 2026 · {december.availableCount ? december.availableCount+' authorized public recordings' : 'Public recordings pending availability.'}</p><a className="link-arrow" href="/conferences/december-2026/">Conference sessions and replay access →</a> · <a className="link-arrow" href="/conferences/december-2026/research/">Conference research →</a></section>}
        <section className="archive-filter-panel" aria-label="Find conference recordings">
          <div className="archive-search-row">
            <div className="archive-conference-jump">
              <label htmlFor="archive-conference-select">Jump to a conference</label>
              <select id="archive-conference-select" defaultValue="">
                <option value="">Select a conference</option>
                {[...archiveEvents].sort((a,b)=>b.dates[1].localeCompare(a.dates[1])).map(event=>(
                  <option key={event.id} value={event.id}>{event.name}</option>
                ))}
              </select>
            </div>
            <div className="archive-search-combobox" hidden>
              <label className="archive-search-label" htmlFor="archive-search">
                <Icon name="search" size={21} />
                <input
                  id="archive-search"
                  type="search"
                  autoComplete="off"
                  placeholder="Company, ticker or presenter…"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded="false"
                  aria-controls="archive-suggestions"
                />
              </label>
              <div id="archive-suggestions" role="listbox" className="archive-suggestions" aria-label="Suggested archive searches" hidden></div>
            </div>
            <button type="button" id="archive-clear" className="archive-reset-icon" hidden title="Reset all archive filters" aria-label="Reset search and session type filters">↺</button>
            <div className="archive-stats archive-stats-desktop" aria-label="Archive at a glance">
              <span><strong>{conferenceCount}</strong> conferences</span>
              <span><strong>{archiveSessions.length}</strong> recordings</span>
              <span>2024–2026</span>
            </div>
          </div>
          <div id="archive-selected-entity" className="archive-selected-entity" hidden></div>
          <div className="archive-categories-heading"><h3>Browse by session type</h3><p>Choose a category to see its conferences below</p></div>
          <div className="archive-category-grid" role="group" aria-label="Session type">
            <button type="button" className="archive-category-card is-selected" data-category="" aria-pressed="true">
              <span className="archive-category-icon"><Icon name="layers" size={26} /></span>
              <strong>All Conferences</strong>
              <small>{archiveSessions.length} recordings</small>
            </button>
            {categories.map(c => (
              <button key={c.name} type="button" className="archive-category-card" data-category={c.name} aria-pressed="false">
                <span className="archive-category-icon"><Icon name={c.icon} size={26} /></span>
                <strong>{c.name}</strong>
                <small>{c.count} recordings</small>
              </button>
            ))}
          </div>
        </section>
        <section id="recordings" className="archive-library" aria-label="Conference recordings">
          <div className="archive-type-heading" aria-live="polite" aria-atomic="true">
            <button type="button" id="archive-type-title" className="archive-type-chip" aria-label="All Conferences" disabled>All Conferences</button>
            <span id="archive-counter" className="archive-type-count">{archiveSessions.length} recordings</span>
          </div>
          <div id="archive-current-filters" className="archive-active-filters" hidden></div>
          <div id="archive-results" className="archive-grouped-results"></div>
          <div id="archive-empty" className="archive-empty" hidden>
            <Icon name="search" size={30} />
            <h3>No recordings match this filter</h3>
            <p>Choose another session type.</p>
            <button type="button" id="archive-empty-reset" className="btn btn-secondary">Clear filters</button>
          </div>
          <p className="archive-player-note">Recordings play on this page in the Vimeo player. Availability depends on Vimeo's embedding permissions.</p>
        </section>
        <ConferenceCTA compact />
      </div>
      <dialog id="archive-player" className="archive-video-dialog" aria-labelledby="archive-player-title">
        <div className="archive-player-head">
          <div>
            <p className="eyebrow">Conference Circuit / Video replay</p>
            <h2 id="archive-player-title">Session recording</h2>
          </div>
          <button type="button" id="archive-player-close" aria-label="Close video">×</button>
        </div>
        <div className="archive-player-frame" id="archive-frame"></div>
        <div className="archive-player-meta" id="archive-player-meta"></div>
      </dialog>
      <ArchiveBrowser
        archiveSessions={archiveSessions}
        archiveEvents={archiveEvents}
        archiveDescriptions={archiveDescriptions}
      />
    </div>
  );
}
