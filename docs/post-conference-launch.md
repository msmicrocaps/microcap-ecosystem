# Post-conference rollout · yar-dev
Changes are intended for preview on the dedicated branch only. Do not merge or promote until the owner reviews them.

## Private Vercel registration storage
All three forms now store each successful submission in the existing private Vercel Blob store. No Google Sheet or Apps Script deployment is required. The server creates a new UUID record per submission and verifies the stored JSON before returning success. All validation and event-specific fields remain unchanged.

- December: /api/one-on-one-requests; event folder december-2026-one-on-ones.
- January: /api/company-selections; event folder january-2027.
- February: /api/event-interest; event folder february-2027.
- In the Vercel project, open Storage, then the existing private Blob store. Browse conference-registrations/production/<event>/<UTC-date>/<UUID>.json. Preview tests are isolated under conference-registrations/preview/. Only authorized Vercel team members can read these files; there is no public registration data endpoint.
- Existing server-only BLOB_READ_WRITE_TOKEN and RESEARCH_BLOB_HOST must point to the same private store in each environment. Never put secrets or lead data in Git. Do not change the public PDF allowlist.
- Do not delete or migrate historical records in Google Sheets or the old Blob paths automatically. No automated email is sent. Use clearly fictional test submissions and exclude them from attendee follow-up.

## December public replays
Default is fail-closed: no December Vimeo IDs appear in client pages, archive payloads, or metadata until a timezone-qualified timestamp has passed and each recording is explicitly approved. Keep existing premium access on the subscription platforms; research password/session/API behavior is unchanged.
- Set server-only `DECEMBER_PUBLIC_REPLAY_RELEASE_AT` to the organizer-approved exact ISO timestamp (with Z or offset). Do not infer a time from December 27.
- Set server-only `DECEMBER_REPLAY_MANIFEST` to a JSON object keyed by session slug. Example shape (placeholder only): {"syra":{"publicApproved":true,"vimeoId":"<verified numeric ID>","presenter":"<approved presenter>"}}.
- Session keys: opening-day-1, syra, inx-v, poww, james-sbrolla, cno-v, opening-day-2, tgen, diego-la-torre, elwt, asys, bof.
- Verify every approved recording independently in a signed-out browser, including domain/embed permissions, disclosures, titles/presenters, ticker aliases, mobile playback, and the matching product newsletter links. Do not enter restricted or unverified IDs; update specific session disclosures before enabling those sessions.
- December page and archive calculate public recording counts at request time. Prior event videos are unchanged. Individual anchor links are permanent regardless of release.
- Existing research authorization stays unchanged. For preview research testing add the exact approved preview hostname to ALLOWED_INTEGRATION_HOSTS in the preview environment only, and configure dedicated test credentials and authorized storage. Do not copy private research or credentials into git.

## Pending launch decisions
Confirm January date, format and terms; Florida venue, lineup, event disclosures and attendance rules; release time, approved replay URLs and presenter/pitch details; staff access to private storage; approval by legal owner of revised privacy and terms, particularly existing draft sections 14–15. No fees, deposits, reserved seats, or 1:1s are represented as confirmed. The production domain remains untouched until an approved merge.

## Follow-up: January company selection and December public research
- January is now a company-interest survey, not a booking. The organizer-provided December 24 CSV is bundled as ticker/name labels only (no list membership), together with prior December companies. Missing company names use ticker labels. The server-only `JANUARY_COMPANY_ROSTER` can supply additional JSON rows with `name`, `ticker`, and optional `aliases`. The app deduplicates across names/tickers/aliases, supports text search across all entries, paginates 20 companies at a time, and keeps selections across pages.
- New January submissions create separate private Blob records; existing historical records remain untouched.
- December only: the explicit eight-symbol allowlist now streams the one-pagers publicly without a cookie. The storage remains private, and other research API endpoints remain authenticated. The legacy assets page redirects to the public research page. Confirm all eight files return PDFs in fresh browser sessions; no arbitrary paths or other private assets are exposed.
- The main navigation labels are Conferences, Post-Conference One-on-Ones, Archive and Our Products.

## Active December post-conference one-on-one campaign
- The active December conference is not listed in the Archive. Its canonical campaign and conference details page is `/conferences/december-2026/`; its embedded form is at `/conferences/december-2026/#request-one-on-one`. Old campaign URLs redirect to this page; the January survey is separate and the two form tabs have been removed. December public research and authorized replay access remain available.
- December requests post to `/api/one-on-one-requests`. An allowlist accepts only the eight December companies. Email and at least one selection are required. No marketing opt-in is implied; no automated marketing email is sent.
- December requests use the same private Blob integration with the December event-specific folder. Verify a fictional multi-company request and its full record before accepting real registrations. The campaign can move to past status in events.js after the request period closes; stop accepting requests and update campaign messaging at that time.
