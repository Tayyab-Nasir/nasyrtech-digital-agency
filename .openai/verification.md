# Verification record

## Royal blue and motion revision — 2026-09-29

Verified locally in the Codex in-app Chromium browser:

- Desktop at 1440×1000, phone at 375px, and the user's 760px window. No horizontal document overflow at these widths. Individual viewport screenshots were opened and inspected.
- The browser reports a reduced-motion system preference. A fresh visit starts with motion disabled. Enabling motion now overrides that default consistently for Framer Motion, GSAP, CSS tickers, cursor and video; the preference survives a reload.
- Disabling motion pauses the ticker and hero video, resets the hero backdrop transform, shows the complete word “matter”, hides the custom cursor and disables slider autoplay. Manual slider controls remain usable.
- The hero typewriter cycles matter, inspire, connect and perform using hold, delete and type phases. Complete and partial words were observed. Hero text remains at opacity 1, and the longest word fits a stable two-line headline at 375px.
- Hero parallax measured scale 1.04 / y 0 at scroll 0 and scale 1.10821 / y 93.7895 at scroll 324. Project-image parallax measured y -11.2414 and y 63.4494 at different scroll positions, with scale 1.28.
- Opposing ticker lanes and the capability carousel directly follow the sculpture showcase, which is the second section. Ticker transforms change over time. Autoplay was observed advancing Brand → Digital → Motion & play.
- Carousel category selection, Next, keyboard ArrowRight and horizontal drag all changed the active slide. Manual interaction stops autoplay. Global motion-off disables autoplay.
- The spring cursor is visible with a fine pointer at 760px width. Its state updates after both pointer movement and page scrolling. The final action arrow uses a 24px Phosphor icon; DRAG and VIEW labels remain text.
- Royal blue #2447ff replaces the previous blue throughout the runtime palette; dark controls use #1532d8. No pink/magenta runtime palette was reintroduced.
- No browser runtime errors were captured. Framer Motion logs an informational reduced-motion warning because the browser's system preference is reduced; the explicit enabled override was separately verified in the rendered page.
- The final TypeScript/Vite production build passed. Three.js and motion dependencies are emitted separately; the main bundle is 388.49 kB, motion 168.91 kB, and Three.js 482.05 kB before gzip. No chunk-size warning remains.

## Existing behavior retained

Earlier baseline checks verified the supplied remote hero MP4 (readyState 4, muted, looped, paused off-screen), modal navigation and project dialogs, service accordion/brief preselection, and local text-brief download. These are prior checks, not new measurements for this revision. No submission endpoint or form-entry persistence has been added. Only the motion preference is stored locally.

Portfolio artwork is original concept work, labeled accordingly, and optimized as WebP. The supplied hero video and poster remain remote URLs.

Visual evidence is saved locally in `.impeccable/review/` and excluded from source publishing. Individual viewport captures are authoritative; this browser's automatic full-page stitching repeated bands and is not reliable evidence.

No numerical Lighthouse or Core Web Vitals score is claimed. The Site's existing owner-private audience is preserved. Email delivery remains unconfigured because the user confirmed no receiving email is ready.

## RIVR background replacement — 2026-09-29

- The hero uses the exact MP4 from the latest user attachment; the old video and poster are removed from runtime code.
- At 1280px, the remote video reached readyState 4 and played past four seconds with muted and loop enabled. The desktop screenshot shows the new landscape behind the existing readable hero typography.
- At 375px, the crop is 65% 50%, headline opacity is 1 and there is no horizontal overflow. The mobile screenshot shows the existing CTA and motion control over the replacement footage.
- After pausing and reloading, the video remained paused at 0.001 seconds with readyState 4, displaying its own decoded still frame. No stale poster is used.
- Motion was restored after verification. Browser diagnostics contained no runtime errors. All other motion and page behavior is retained from the previous verified revision.

## SceneAI background and minimal overlay — 2026-09-29

- User confirmed background/overlay only; App.tsx and the hero content/layout are unchanged.
- Desktop and 375px mobile inspected. Both computed video opacity 1, filter none, centered cropping, and overlay rgba(0, 0, 0, 0.1) with background-image none. Previous mobile gradient override was removed.
- Exact SceneAI source reached readyState 4, played and looped, and remained muted. No browser runtime errors or horizontal overflow were observed.
- TypeScript/Vite production build passed. Existing motion controls, typewriter, parallax and paused-frame behavior remain in place.
