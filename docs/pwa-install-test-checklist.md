# Universal access & PWA install — manual device checklist

Automated checks (Chromium emulation, 59 + 17 Playwright checks, 11 unit tests) cover logic and layout only.
**Nothing below has been run on a real device yet.** Test on a Vercel preview deployment before sharing the link widely.

## iPhone — Safari
- [ ] Open the site while logged out: landing page loads, no automatic Play Store redirect, no App Store badge.
- [ ] Hero shows "Using an iPhone? Add FitTracker to your home screen." Tapping it opens the 5-step guide.
- [ ] Get Started for Free → `/sign-in` → Continue with Google completes and lands on the dashboard.
- [ ] Follow the guide: Share → Add to Home Screen → Add (try with "Open as Web App" on and off).
- [ ] Launch from the Home Screen: opens standalone (no Safari bars), no install prompt/banner is shown inside it.
- [ ] **Sign in again from the installed app with Google (biggest unverified risk).** Same Google account → same data, no duplicate account.
- [ ] Close and reopen the installed app: session persists. Log a workout; it appears in Safari too after sign-in there.
- [ ] After the first logged workout, the dashboard banner appears; "Not now" hides it and it stays hidden after reload.

## iPhone — Chrome / Edge / Firefox (iOS)
- [ ] Landing and sign-in work. Guide opens; on iOS 16.4+ Share → Add to Home Screen is available (if not, guide says use Safari).

## iPhone — Instagram / Facebook / Messenger / TikTok in-app browsers
- [ ] Landing page is browsable.
- [ ] Get Started / Login shows "Continue in your browser" with app-specific menu steps.
- [ ] Copy Link copies the sign-in URL (check UTM/ref params survive); paste into Safari works.
- [ ] "Try signing in here anyway" proceeds to `/sign-in`; note whether Google shows `disallowed_useragent`.
- [ ] No dialog loop after choosing "try anyway"; no install banner in the dashboard inside these browsers.

## Android
- [ ] Chrome: landing shows "Get it on Google Play · Install web app". With the native prompt available, Install web app shows Chrome's prompt; accepting records `install_prompt_accepted`; otherwise manual steps open.
- [ ] Instagram/Facebook in-app browser: guidance dialog on Get Started; no "Install web app".
- [ ] Existing Play Store app (Capacitor): opens straight to `/sign-in` or dashboard; Google native sign-in unchanged; no install banner or "Trouble signing in" link; bottom nav and workout logging unchanged.
- [ ] Installed Chrome PWA: standalone launch, no prompts, `standalone_launched` event.

## Desktop (Chrome, Edge, Safari, Firefox)
- [ ] Landing responsive at 1440/1024/768; Get Started goes straight to `/sign-in`; Google auth works; dashboard loads.
- [ ] Chrome/Edge: "Install web app" only appears once the browser offers install. Safari/Firefox: no install line.

## Edge cases
- [ ] Dismissed banner stays hidden (30 days, then 90, then 365).
- [ ] Browser without install support: no dead buttons.
- [ ] UA detection misses an in-app browser: "Trouble signing in? Open in your browser" on `/sign-in` still works.
- [ ] Google OAuth blocked: sign-in error banner readable; Copy Link available.
- [ ] Already installed (Chromium): install UI hidden after `appinstalled`.
- [ ] Expired session on the dashboard → redirected to `/sign-in`.
- [ ] Shared link opened while authenticated → app, not landing.
- [ ] Same account on two devices; offline / flaky network while signing in.

## Analytics sanity (Mongo `analytics_events`)
- [ ] `landing_viewed`, `get_started_clicked`, `inapp_guidance_shown`, `copy_link_clicked`, `ios_install_opened`, `install_prompt_accepted`, `play_store_clicked`, `standalone_launched`, `session_started`, `install_banner_*` arrive.
- [ ] Opening iOS instructions never records an install; `app_installed` only comes from Chromium's `appinstalled`.

## Known limitations
- iOS gives no install signal: iOS installs are not countable (only guide opens and standalone launches).
- In-app browser detection is heuristic. Google blocks OAuth in embedded WebViews on its own page, so it cannot be caught after navigation; guidance + "Trouble signing in" is the mitigation.
- If Google OAuth fails from an installed iOS PWA, fallback is in-page Google Identity Services reusing `/api/auth/google-native` (not built).
- `/api/analytics` rate limit is per serverless instance (best-effort).
