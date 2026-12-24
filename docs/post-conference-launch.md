# Post-conference rollout · yar-dev
Changes are intended for preview on the dedicated branch only. Do not merge or promote until the owner reviews them.

## Interest lists: January and Florida
Both forms post to `/api/event-interest` and capture event-specific interest, never Zoom registration or a seat. The endpoint returns 503 without configuration and only acknowledges a confirmed spreadsheet write. No unrelated marketing opt-in is implied.

1. Create a private Google Sheet with Kate as an authorized editor (get her exact account from the team); do not use the old Zoom registrant sheet unless approved.
2. In Apps Script, paste `scripts/event-interest-sheet.gs`. In Project Settings set your sheet ID as `SHEET_ID`, and generate a strong random secret for `EVENT_INTEREST_SHEET_SECRET`. Deploy as a web app executed by the sheet owner with the access required for server-to-server requests. The script authenticates the shared secret, uses a lock to deduplicate event + normalized email, and flags company presenter leads. No secret belongs in source control or in NEXT_PUBLIC variables.
3. Set `EVENT_INTEREST_SHEET_WEBHOOK` to the deployed HTTPS web app URL and `EVENT_INTEREST_SHEET_SECRET` to the same value in the Vercel preview environment **scoped to yar-dev**. Confirm script access, monitor quotas/abuse, and add platform rate limiting before a public campaign. Run test submissions only with agreed test addresses, verify the sheet row, update/duplicate behavior, and source attribution. The form shows a confirmation of successful storage; operational update emails must be sent through the team's approved communication flow, not the old Zoom integration.
4. Florida campaign links use one URL with ?src=email-registrants, email-paid, email-free, discord, x, morning, weekly, infoarb or cliffnotes. January uses its own URL and event ID. No registration opens until the team approves format/terms.

## December public replays
Default is fail-closed: no December Vimeo IDs appear in client pages, archive payloads, or metadata until a timezone-qualified timestamp has passed and each recording is explicitly approved. Keep existing premium access on the subscription platforms; research password/session/API behavior is unchanged.
- Set server-only `DECEMBER_PUBLIC_REPLAY_RELEASE_AT` to the organizer-approved exact ISO timestamp (with Z or offset). Do not infer a time from December 27.
- Set server-only `DECEMBER_REPLAY_MANIFEST` to a JSON object keyed by session slug. Example shape (placeholder only): {"syra":{"publicApproved":true,"vimeoId":"<verified numeric ID>","presenter":"<approved presenter>"}}.
- Session keys: opening-day-1, syra, inx-v, poww, james-sbrolla, cno-v, opening-day-2, tgen, diego-la-torre, elwt, asys, bof.
- Verify every approved recording independently in a signed-out browser, including domain/embed permissions, disclosures, titles/presenters, ticker aliases, mobile playback, and the matching product newsletter links. Do not enter restricted or unverified IDs; update specific session disclosures before enabling those sessions.
- December page and archive calculate public recording counts at request time. Prior event videos are unchanged. Individual anchor links are permanent regardless of release.
- Existing research authorization stays unchanged. For preview research testing add the exact approved preview hostname to ALLOWED_INTEGRATION_HOSTS in the preview environment only, and configure dedicated test credentials and authorized storage. Do not copy private research or credentials into git.

## Pending launch decisions
Confirm January date, format and terms; Florida venue, lineup, event disclosures and attendance rules; release time, approved replay URLs and presenter/pitch details; sheet ownership and Kate access; approval by legal owner of revised privacy and terms, particularly existing draft sections 14–15. No fees, deposits, reserved seats, or 1:1s are represented as confirmed. The production domain remains untouched until an approved merge.
