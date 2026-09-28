# NasyrTech

A responsive digital-agency site built with React 19, TypeScript, Vite, GSAP ScrollTrigger and Three.js. Self-hosted Archivo variable type, original generated WebP concept artwork, and a real interactive chrome sculpture.

## Run

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is `dist`. Sites deployment identity and static-directory configuration live in `.openai/hosting.json`.

## Experience

- Cinematic remote-video hero with a glass CTA, fully opaque word entrances and a blue underline draw. Scroll-triggered word and paragraph movement extends through the site, alongside a tilted showcase, pointer-reactive sculpture, image parallax and scroll-lit studio statement.
- Unified blue accents: #0875e1 for display accents, #0069d9 for controls and the showcase, and #85ceff over the dark hero. Portfolio artwork and sculpture lighting follow the blue direction.
- Three original portfolio concepts with project detail dialogs.
- Six service accordions, studio/process sections and three original editorial articles.
- Responsive navigation and native dialogs, explicit motion control and system reduced-motion support.
- Three.js is split into a lazy chunk, capped in pixel density, paused off-screen and disposed on unmount. WebGL failure leaves the page usable.
- The hero uses the exact user-supplied remote CloudFront video and poster. They remain remotely hosted. Video pauses off-screen, in hidden tabs and with reduced motion; a fresh reduced-motion visit loads the poster without requesting the MP4. Availability of those remote assets remains a dependency.
- Contact validates a brief and downloads a text file locally. It sends no email, makes no submission request and stores no entries. A receiving address and delivery service must be supplied before live inquiries can be enabled.

Portfolio concepts are demonstrations, not claims about completed client work. No client metrics, testimonials or awards have been invented. Artwork prompts are in `.openai/asset-provenance.txt`.

## References and implementation choices

Primary reference: [Buzz Interactive](https://www.buzzinteractive.co/). The broad composition, white/black/magenta palette, giant typography, showcase, service rows and agency pacing informed this build. Content and assets are original NasyrTech adaptations. The reference exposes Webflow/GSAP/Lenis; this project uses React/Vite, GSAP and native document scrolling, so it is not an identical stack or pixel-for-pixel reproduction.

The user's later video-hero reference takes precedence for the first screen. Its dark atmosphere and glass CTA are expressed in Archivo and the existing NasyrTech spacing, with original agency copy. Its standalone one-screen specification is adapted to a hero section within this full scrollable website.

Motion/component research: [AnimMaster](https://animmasterlib.dev/), [Skiper UI](https://skiper-ui.com/), [Vengence UI](https://www.vengenceui.com/), including its flip-text and image-trail examples. Custom GSAP/CSS interactions were implemented; no paid component package was copied.

Visual research: [MotionSites](https://motionsites.ai/), [Scene](https://sceneai.art/), [Layers](https://www.getlayers.ai/), and [Awwwards agency gallery](https://www.awwwards.com/websites/agency/).

Requested global skills installed: `taste-skill`, `impeccable`, and `img2threejs` under the user's `.codex/skills`. Their relevant design, review, and 3D guidance informed the build; this abstract sculpture does not use a photograph-reconstruction pipeline.

## Launch configuration

The Sites deployment starts private. When a custom domain is connected, update canonical URL, Open Graph URL/image, structured data, robots.txt and sitemap.xml together. Search-engine metadata is present; indexing requires a public audience. Connect a real contact destination and replace concept work with approved client material when available.
