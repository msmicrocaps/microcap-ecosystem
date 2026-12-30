# Conference registration administration

Open `/conferences/admin` from the conference-site footer. Production shows only production registrations; previews show only preview registrations. The private Blob store is the source of truth. CSV exports are scoped to the selected event. Add future events to `lib/conference-admin-events.js` and use the same event ID in their form's registration storage.

## Server-only environment variables

Set `CONFERENCE_ADMIN_USERNAME`, `CONFERENCE_ADMIN_PASSWORD_HASH` (salt and scrypt hash, see auth module), `CONFERENCE_ADMIN_SESSION_SECRET` (random secret), and the existing private Blob token. Rotate the password and session secret together. Never commit credentials. Redeploy after changing settings.

## Optional Google Sheets sync

Enable Google Sheets API for a dedicated Google Cloud service account. Share only the two intended spreadsheets with its service-account email as Editor. Store its credential JSON as a sensitive production-only `CONFERENCE_ADMIN_GOOGLE_SERVICE_ACCOUNT_JSON` Vercel variable; December requests, historical January requests and other company suggestions target the existing One-on-One Conference Spreadsheet using separate dedicated tabs, `December 2026 – Vercel Requests`, `January 2027 – Vercel Requests`, and `Other Company Suggestions – Vercel`. Florida retains its own spreadsheet and `Vercel Registrations` tab. Redeploy. The sync action is available only in production and leaves historical tabs alone. The dedicated tab is a replaceable export of the private Vercel records, not a place for manual edits. Export a CSV for offline use at any time.
