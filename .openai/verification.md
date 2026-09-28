# Verification record

Verified in the Codex in-app Chromium browser during this build:

- Desktop at 1440×1000, phone at 390×844 and 375×812, and tablet at 768×1024. No horizontal document overflow at the checked widths.
- Supplied remote hero MP4 reached readyState 4, advanced past nine seconds, and had muted and loop enabled. It paused when scrolled off-screen and with the explicit motion control.
- System reduced-motion preference starts motion disabled, with the hero poster visible. The MP4 source is not requested until motion is enabled.
- The mobile navigation opens as a modal dialog, focuses its close control, closes after a destination is selected, and moves to that section. The mobile hero menu target is 44×44 CSS pixels.
- VORA project details open with artwork and concept labeling, close correctly, and return focus. Service details expand; their CTA preselects the service in the project brief.
- A brief with a test name, example.com email, selected service and description triggered the local text download and showed the truthful confirmation. Source contains no submission endpoint or persistence of form entries.
- Project images load, the Three.js canvas renders, and the final browser diagnostic check returned no warnings or errors.
- TypeScript and Vite production build pass. Three.js is emitted as a separate lazy-loaded chunk. All portfolio images are WebP, approximately 65–92 KiB each.
- The independent design reviewer returned `ship` after targeted contrast, heading-label and typography fixes. Measured contrast is 4.75:1 for small showcase text and 5.85:1 for white labels on the darker pink control background.

Visual evidence is saved locally in `.impeccable/review/` and intentionally excluded from source publishing. Use individual viewport captures: this browser's automatic full-page screenshot stitching repeated bands and is not reliable evidence.

No numerical Lighthouse or Core Web Vitals score is claimed. Actual search indexing depends on a public audience; the first Sites deployment is private. Email delivery remains intentionally unconfigured because the user confirmed no receiving email is ready.
