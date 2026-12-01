# December 15, 2026 protected research (development)

## Purpose
The public Research Hub at `/conferences/december-2026/research/` remains open for issuer details, 1-year FMP charts and InfoArb Monitor news links. The new attendee research page at `/conferences/december-2026/research/assets/` requires a shared conference password or an existing signed session.

**There are no analyst materials in this repository or on the new protected page.** Its authenticated API returns descriptive placeholders. Never put restricted PDF, spreadsheet, or report bytes under `public/`, inside a static Astro page, or in client JavaScript: those paths are public regardless of whether the page shows a login form.

## Required Netlify configuration (development branch)

In Netlify site settings > Environment Variables, set these **as secret variables**, available to **Functions** on the development branch:

- `RESEARCH_ACCESS_PASSWORD`: independently generated, random, non-reused conference password (recommend at least 24 random characters).
- `RESEARCH_SESSION_SECRET`: a distinct, independently generated random secret of at least 32 characters (recommend 64+ random characters).

Do not commit either value, paste them into issues, expose them via public build variables, or put them into HTML. Redeploy the **development** branch after saving. Both variables must exist for the gate to enable. Keep them stable after launch or existing sessions will be invalidated.

Research routes and Zoom integration currently function on `development--msecosystem.netlify.app` and on local Next.js hosts during development (when env vars are set). Production go-live requires an explicit review and allowlisting of production hosts via `ALLOWED_INTEGRATION_HOSTS` (or updating `lib/env.js`).


## Registration flow
1. Attendee registers via either embedded site registration form.
2. `/api/webinar-register` first waits for successful Zoom Webinar registration.
3. On verified success, if both private research secrets are configured, it sets a signed, HttpOnly, Secure, SameSite=Lax research session cookie with a 30-day duration and sends the shared conference password **in the successful registration JSON response only**. It never outputs the password for failed registrations or unauthenticated GETs.
4. The success dialog shows the password, a copy button, and a direct link to the protected research page. Since the cookie is already set, the research opens immediately in that browser.
5. A returning user, or an attendee registered directly through Zoom, can enter the shared password at the protected research page. A successful check sets the same 30-day browser cookie.
6. The API `/api/research-assets` refuses requests without a valid signed session. Currently it returns placeholders only.

The browser remembers access with the cookie, not with a stored plaintext password. Cookies are browser/device-specific, expire after 30 days, and are invalidated by changing the session secret. Users can also save the password using their browser's password manager.

## Zoom confirmation email (must be configured manually)

Website registration confirmation and **Zoom's separate email confirmation are different systems**. The site cannot automatically insert the private password into a Zoom-owned email template. The Zoom account owner must update the December 15, 2026 Webinar's confirmation email content *if Zoom allows a custom text field with the shared password and link*, or configure a separate approved transactional email workflow for all verified registrants, including those signing up on Zoom directly.

Suggested message for the registration confirmation email:

> Your registration for the December 15, 2026 Virtual Microcap Conference includes complimentary pre-conference research. Visit https://development--msecosystem.netlify.app/conferences/december-2026/research/assets/ and enter your research access password: [INSERT PASSWORD THROUGH PRIVATE ZOOM ADMIN CONFIGURATION]. Keep this email for future visits. Your joining link for the conference is provided separately by Zoom.

Do not publish that example with an actual password in this document. Before launch, replace the development link with an approved production URL after the production registration and research host restrictions have been deliberately enabled.

## Adding analyst resources

The protected endpoint currently returns only section headings and descriptive text. Once the analyst materials arrive, build a server-side asset manifest and authenticated content endpoints for downloadable reports or data rows. Ensure **every download endpoint** checks the same signed research session, and use private/non-public storage. Do not directly link to public file URLs that bypass access checks. Validate financial metrics and disclaimers before publication. A shared password is an easy registration gate, **not** per-user identity verification; registrants may forward it.

## Smoke-test checklist

- Unregistered visitor opening research-assets page: sees the password form and free registration prompt.
- Unauthenticated `/api/research-assets`: HTTP 401.
- Invalid password: HTTP 401, no cookie.
- Valid password: session cookie set, protected placeholders visible.
- Reload same browser: content remains unlocked.
- Private/incognito browser: requires password again.
- Successful website Zoom registration: shows research password and automatically unlocks access.
- Failed Zoom registration: never reveals password or sets access cookie.
- Direct Zoom registrant: can use shared password sent in confirmation email once Zoom email configuration is completed.
- `main` / production domain: research and Zoom registration remain disabled until explicitly enabled.
