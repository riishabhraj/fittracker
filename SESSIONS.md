# SESSIONS.md

Running log of work sessions on FitTracker (newest first). Add a new entry at the top whenever you or an
assistant changes something, so every machine sees the same history.

**Workflow:** one branch only, `main`. Pushing to `main` deploys to production via Vercel (project `workout-logger`).

**Entry template**

```
## YYYY-MM-DD — short title
- Who/where: (local machine | Claude cloud session)
- Commits: <sha> message
- Changed: ...
- Verified: ... (say what was actually tested, and what was not)
- Open / next: ...
```

---

## 2026-12-15 — Universal access, in-app browser guidance, PWA install
- Who/where: Claude cloud session
- Commits: `cbbf912` feat: universal access — in-app browser guidance, PWA install guides, hardened analytics
- Changed:
  - `lib/platform.ts` + `hooks/use-platform.ts`: central platform detection (iPhone, iPad, Android, desktop, native Capacitor, installed PWA, in-app browsers). Unit tests in `tests/` (`npm test`).
  - `components/install/*`: `InstallProvider` (captures `beforeinstallprompt`/`appinstalled`), iOS/Android install guides, "Continue in your browser" dialog with Copy Link, dashboard `InstallBanner` (shown after first logged workout, dismissal remembered 30/90/365 days).
  - Landing: `GetStartedLink` (in-app guard), contextual install line, tracked Play Store links, `landing_viewed`.
  - Sign-in: in-app guard before web Google sign-in (native flow untouched) and a "Trouble signing in? Open in your browser" link.
  - Removed the three old install prompt components.
  - `/api/analytics`: event allowlist, size caps, per-IP rate limit; excluded from the auth proxy in `proxy.ts` so anonymous landing events are recorded.
  - Assets: `apple-touch-icon.png`, `maskable-192/512.png`, manifest `id` and wording, `browserconfig.xml`. `public/sw.js` no longer caches redirected or failed page responses.
  - `docs/pwa-install-test-checklist.md`: manual device checklist and known limitations.
- Verified (Chromium emulation only): `tsc` unchanged at 19 pre-existing errors, production build passes, 11 unit tests, 17 existing + 59 new Playwright checks.
- NOT verified: any real iPhone or Android device; Google sign-in from an installed iOS PWA; live production behaviour; Vercel deployment status of `cbbf912`.
- Open / next:
  - Run the iPhone Safari and Instagram in-app sections of the checklist.
  - If Google OAuth fails in the installed iOS PWA: in-page Google Identity Services reusing `/api/auth/google-native` (not built).
  - Two stale remote branches still to delete by hand: `claude/zen-brahmagupta-xto74l` and `vercel/react-server-components-cve-vu-xhxzuo` (closes PR #1).

## 2026-12 — Public landing page (web-first)
- Who/where: Claude cloud session
- Commits: `c59e004` landing page at `/` for logged-out visitors · `14758a5` pricing hidden, app presented as free · `2b923a8` copy softened to "free to start"
- Changed:
  - `proxy.ts` rewrites logged-out `GET /` to `/welcome` (URL stays `/`); the dashboard `app/page.tsx` is untouched.
  - Native Android app and installed PWAs are sent straight to `/sign-in` (Capacitor bridge / standalone detection, not user agent).
  - `lib/landing-config.ts`: `SHOW_PRICING = false` hides the pricing section, nav/footer links and Pro badge. Set it to `true` when payments are live.
  - Added `/terms` (DRAFT, needs review), `robots.txt`, `sitemap.xml`, OpenGraph image, JSON-LD.
- Verified: build, tsc baseline, Playwright checks for landing/native/standalone/logged-in/expired-session routing.
- Open / next:
  - `/terms` is a draft and still mentions Free/Pro plans and the trial; needs your or a lawyer's review and a confirmed contact address.
  - The app still enforces Free limits and shows upgrade prompts while the landing says "free to start"; align these or the copy.
  - Landing previews are coded mock-ups with sample data; swap in real screenshots later (`components/landing/product-shot.tsx`).

## Standing notes
- Audit findings (payments, security, quality) are kept outside this public repo on purpose. Ask the assistant for the notes rather than writing them here.
- Razorpay and Anthropic keys are intentionally unset until integrated; checkout and AI generation are inactive in production.
- No linter is configured (`next lint` was removed in Next 16); use `npx tsc --noEmit` and `npx next build`. The repo uses npm (`package-lock.json`), although `AGENTS.md` says pnpm.
- Builds need `MONGODB_URI` and `AUTH_SECRET` (dummy values are fine for a local build).
