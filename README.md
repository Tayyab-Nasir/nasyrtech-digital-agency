# NasyrTech

A responsive digital-agency site built with React 19, TypeScript, Vite, Framer Motion, GSAP, Lenis and Three.js. Self-hosted Archivo variable type, original generated WebP concept artwork, and a cursor-reactive Three.js wave-grid background.

## Run

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build pre-renders the complete homepage, including all seven service categories, as readable HTML before React adds interactions. Run `npm run verify:seo` after building to check catalog coverage, metadata, structured data and responsive image availability. The production output is `dist`. Sites deployment identity and static-directory configuration live in `.openai/hosting.json`.

## Experience

- Cinematic remote-video hero with a glass CTA and looping type-and-delete text: matter, inspire, connect, perform. Text stays fully opaque and the changing word has reserved space to prevent layout shifts.
- Royal blue #2447ff anchors the controls, showcase, cursor and ticker accents. Light blue #a9beff keeps hero punctuation readable against the film.
- Framer Motion drives repeatable character rolls, spring cursor feedback, hero depth, image parallax and the scroll-tilted showcase. GSAP handles supporting entrances and the scroll-lit studio statement. Lenis smooths wheel input and preserves native touch scrolling; dialogs temporarily stop page smoothing.
- Two opposing typographic tickers follow the second section, followed by a capability carousel with drag, arrow keys, direct selection and previous/next controls. Its shared three-second clock drives the progress bar, countdown and smooth slide change. Manual selection restarts autoplay; explicit pause, focus inside a slide, hidden tabs, off-screen sections and global motion pause suspend it.
- A once-per-tab-session logo introduction uses the supplied NasyrTech artwork with a reveal, light sweep and animated orbits. It has skip, Escape and footer replay controls. The supplied artwork's native transparency preserves the exact logo in header, menu, footer and animated section marks.
- Four concept studies, including the in-house NasyrTech identity, use a responsive grid with diagonal 12-by-8 pixel reveals, pointer-responsive squares and accessible project detail dialogs.
- The exact supplied Skiper 19 SVG path draws on scroll in royal blue beside the connection section, with a complete static path when motion is off. Skiper UI is credited in the footer. The case-study marquee lists actual capabilities rather than unverified clients.
- Seven hover-expanding service panels inspired by Skiper35, using genuine 4K source photographs and 720/1440/2560/3840px WebP variants. Mobile reflows to tap/focus accordions. Service selection still preselects the project brief.
- Four process cards combine Framer Motion pointer tilt, animated geometric stage diagrams, and expandable explanations. Their animations pause offscreen and with motion disabled.
- Section headings roll duplicated character rows on viewport entry and hover. Header, menu, and footer navigation use center-staggered rolls on hover and keyboard focus with one accessible label.
- The supplied footer composition becomes NasyrTech video and navigation cards, a clickable branded cube opening a concept study, real site actions, and the original oversized wordmark. It uses the exact supplied remote footer film without an overlay, self-hosted Caveat accents, and no invented social or newsletter endpoints.
- Nine service and project FAQs replace the editorial articles, with keyboard-accessible disclosure controls and matching FAQPage structured data.
- CTA buttons and social icons use Framer Motion springs. LinkedIn, Facebook and Instagram profiles are pending; their buttons show an honest coming-soon status.
- The navigation menu icon is visible on desktop and mobile; its links roll on hover and keyboard focus.
- Responsive navigation and native dialogs, explicit motion control and system reduced-motion support. A visitor's motion selection is remembered locally and overrides the system default consistently; reduced-motion CSS no longer suppresses explicitly enabled animation.
- Three.js is split into a lazy chunk, capped in pixel density, paused off-screen and disposed on unmount. WebGL failure leaves the page usable.
- The hero uses the exact remote CloudFront video supplied in the user's RIVR reference: a surreal landscape with reflective water, chrome, pale upholstery and blue sculptural objects. Desktop centers the footage; smaller screens crop at 65%. Video pauses off-screen, in hidden tabs and with reduced motion. The new clip has no supplied poster, so a paused visit decodes its first frame without playing. The asset remains remotely hosted.
- Contact validates a brief and downloads a text file locally. It sends no email, makes no submission request and stores no entries. A receiving address and delivery service must be supplied before live inquiries can be enabled.

Portfolio concepts are demonstrations, not claims about completed client work. No client metrics, testimonials or awards have been invented. Artwork prompts are in `.openai/asset-provenance.txt`.

## References and implementation choices

Primary reference: [Buzz Interactive](https://www.buzzinteractive.co/). The broad composition, white/black/magenta palette, giant typography, showcase, service rows and agency pacing informed this build. Content and assets are original NasyrTech adaptations. The reference exposes Webflow/GSAP/Lenis; this project uses React/Vite, GSAP and native document scrolling, so it is not an identical stack or pixel-for-pixel reproduction.

The user's later video-hero reference takes precedence for the first screen. Its dark atmosphere and glass CTA are expressed in Archivo and the existing NasyrTech spacing, with original agency copy. Its standalone one-screen specification is adapted to a hero section within this full scrollable website. The latest request adds royal blue, a repeating typewriter, stronger scroll depth and the capability reel.

Motion implementation references: [Framer Motion scroll and parallax](https://motion.dev/docs/react-scroll-animations), [gesture animations](https://motion.dev/docs/react-gestures), and [Lenis](https://github.com/darkroomengineering/lenis). No paid Motion+ components are required.

Motion/component research: [AnimMaster](https://animmasterlib.dev/), [Skiper UI](https://skiper-ui.com/), [Vengence UI](https://www.vengenceui.com/), including its flip-text and image-trail examples. Custom GSAP/CSS interactions were implemented; no paid component package was copied.

Visual research: [MotionSites](https://motionsites.ai/), [Scene](https://sceneai.art/), [Layers](https://www.getlayers.ai/), and [Awwwards agency gallery](https://www.awwwards.com/websites/agency/).

Requested global skills installed: `taste-skill`, `impeccable`, and `img2threejs` under the user's `.codex/skills`. Their relevant design, review, and 3D guidance informed the build; the supplied wave-grid component does not use a photograph-reconstruction pipeline.

## Launch configuration

The Sites deployment starts private. When a custom domain is connected, update canonical URL, Open Graph URL/image, structured data, robots.txt and sitemap.xml together. Search-engine metadata is present; indexing requires a public audience. Connect a real contact destination and replace concept work with approved client material when available.

Service-image source pages, licenses, original dimensions and responsive variants are recorded in `service-image-sources.json` and `catalog-image-sources.json`. The latter records the current AI and animation/video photos; it replaces the retired animation-motion family in the earlier manifest. Stock origins are embedded in the WebP files and their provenance sidecars. All selected originals exceed 3840 pixels on their long edge; none were upscaled.
