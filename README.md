# MS Microcaps — showcase website (draft v0.1)

A **public showcase** for Research, Portfolios, Conference Circuit, and Technology. Not a members portal. The latest design mockup informs the typography, palette and homepage hierarchy.

Built with **Next.js** (App Router) and deployed on Netlify.

## Start locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321`. To build: `npm run build`. Preview the production build with `npm run preview`.

### Local environment variables

Create a gitignored `.env.local` with Zoom, research, and FMP values for local API testing. Restart `npm run dev` after changing it.

Showcase pages work without env vars. These backend features need secrets:

- Zoom / Free Pass registration → `ZOOM_*`
- Protected research access → `RESEARCH_ACCESS_PASSWORD`, `RESEARCH_SESSION_SECRET`
- FMP mini-charts → `FMP_PROXY_BASE_URL`, `FMP_PROXY_KEY`

## Deploy on Netlify

1. Create a Git repository with these files and connect it to Netlify.
2. Netlify recognizes `netlify.toml`: command `npm run build`. Use the Netlify Next.js runtime (do not set a static `publish` folder).
3. Deploy to a Netlify preview URL first. Do not change DNS until reviewed.
4. Optional `NEXT_PUBLIC_SITE_URL` (or `PUBLIC_SITE_URL`) sets the canonical deployment hostname; change it if the umbrella domain changes.
5. Zoom registration and research access enable on `development--msecosystem.netlify.app` (and local Next.js during development) when the required Function environment variables are set. Production/custom domains stay disabled until explicitly allowlisted via `ALLOWED_INTEGRATION_HOSTS`.
6. Change brand tokens in `src/styles/global.css`, copy in `src/data/site.js`, and shared chrome in `src/components/SiteHeader.jsx` / `SiteFooter.jsx`.

## Archive: Google Sheet → exported CSV tabs

Maintain a Google Sheet with **one tab per event** and identical columns, then download each tab as CSV to `data/conferences/`, named for the event. Run `npm run import:conferences` or just `npm run build`.

Required columns: `Date`, `Symbol`, `Company`, `Vimeo Link`, `Session Type`, `Presenter`, `InfoArb Profile`.

Recommended: `Session Title`, `Description`, `Access`, `Display Order`.

`Access` is `public`, `restricted`, or `unverified` (default); embedded playback is offered **only** when marked public and a Vimeo/YouTube ID is parseable. Separately verify host/domain-level embed settings and entitlement before setting `public`. Video links marked restricted are links to the original source, not embeds. The importer checks URL shapes, not playback permissions.

This first pass imports **local CSV exports** at build time rather than live-editing Google Sheets. A future authenticated scheduled sync may update Git content or trigger rebuilds, without exposing Google credentials to site visitors.

### Important sheet hygiene

- Spreadsheet tab names should be exact event names, with date prefix when possible; CSV filenames preserve those names.
- Dates should be ISO `YYYY-MM-DD` where possible.
- Do not invent company names or company profile URLs from ticker symbols; populate only verified destinations.
- Keep multi-person panelist names in `Presenter`, separated by semicolons; for multi-company roundtables, `Symbol` can list multiple tickers separated by semicolons.
- Vimeo player URL permissions are set at Vimeo, not by this site.

## Current content statuses

- December 15 lineup and free-registration proposition are drawn from Maj's existing prototype; **must be confirmed before publication**.
- Session times/timezone, presenter names, exact company identities and registration system are **unconfirmed**.
- Historical event names from the prototype are listed for orientation; no session videos are shown until verified from your Sheet.
- Featured Conversation is a design showcase and **not linked to a made-up recording**.
- Research/portfolio/tool pages contain editorial placeholders where detailed approved material or destinations have not been supplied.

## Review before public launch

- Connect registration and verify end-to-end email deliverability, privacy text, consent and spam controls.
- Validate event information and time zone, add a real join link workflow and calendar download only after times are confirmed.
- Replace illustrative graphic and placeholder tiles with approved brand visuals / real content.
- Validate video playback, rights, Vimeo domain permissions, accessibility, mobile, SEO, analytics and social-sharing images.
- Confirm all outgoing service URLs, copy and legal notices.
- Development branch for website updates and previews.
