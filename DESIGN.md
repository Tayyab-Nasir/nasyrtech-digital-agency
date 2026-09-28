---
name: NasyrTech
description: Cinematic motion and oversized editorial typography for a creative technology agency.
colors:
  accent: "#0875e1"
  accent-control: "#0069d9"
  accent-light: "#85ceff"
  showcase-emphasis: "#bfe7ff"
  paper: "#fcfcfa"
  ink: "#151515"
  muted: "#62625e"
  line: "#deded9"
  soft-ink: "#777772"
  white: "#ffffff"
  film-background: "#03060c"
  process-background: "#efefec"
typography:
  display:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "clamp(80px, 8.4vw, 136px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "clamp(40px, 5.1vw, 80px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "27px"
    fontWeight: 550
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "13px"
    fontWeight: 400
  wordmark:
    fontFamily: '"Archivo Variable", sans-serif'
    fontSize: "36px"
    fontWeight: 780
    letterSpacing: "-0.04em"
rounded:
  sharp: "0"
  dialog: "16px"
  tag: "30px"
  choice: "40px"
  pill: "50px"
  cinematic-pill: "999px"
  circle: "50%"
spacing:
  gutter: "4vw"
  gutter-tablet: "24px"
  gutter-mobile: "22px"
  gutter-wide: "68px"
  section: "110px"
  section-tablet: "75px"
  section-mobile: "62px"
  gap-small: "8px"
  gap-medium: "24px"
  gap-large: "40px"
components:
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "17px 24px"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "17px 24px"
  button-hover:
    backgroundColor: "{colors.accent-control}"
    textColor: "{colors.white}"
  button-glass:
    backgroundColor: "#ffffffdf"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "17px 24px"
  button-cinematic:
    textColor: "{colors.white}"
    rounded: "{rounded.cinematic-pill}"
    padding: "19px 30px"
  input:
    textColor: "{colors.ink}"
    rounded: "{rounded.sharp}"
    padding: "16px 0"
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.choice}"
    padding: "10px 14px"
  choice-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  project-card:
    textColor: "{colors.ink}"
    rounded: "{rounded.sharp}"
    padding: "0"
  detail-dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
    padding: "50px"
---

# Design System: NasyrTech

## Overview

**Creative North Star: "Cinematic Editorial"**

NasyrTech combines a spacious white, black and vivid blue agency identity with a dark, immersive film surface. Oversized Archivo lettering, sharp photographic crops and open editorial layouts carry the identity across both environments. The user-selected Buzz direction remains visible in scale, editorial layout and movement, with the subsequently requested blue palette; the supplied cinematic hero adds a distinct material treatment without changing the type family or scrollable page.

Motion is ambient or tied to ordinary document scrolling. Words rise and rotate into place at full opacity; the hero emphasis receives a drawn light-blue underline. Reflective geometry and film create atmosphere while headings, navigation and actions remain readable and usable with motion paused.

**Key Characteristics:**

- Large neutral grotesk typography with compact heading tracking.
- Paper, ink and blue fields with restrained rules and chrome.
- Sharp media, pill controls and a limited glass treatment over motion.
- Asymmetric editorial grids that reflow into a clear mobile sequence.
- Explicit motion controls, keyboard states and static media fallbacks.

## Colors

The palette uses vivid editorial blue against warm near-white paper and dense ink; the darker blue showcase and near-black film surface carry white type.

### Primary

- **Editorial Blue** (`accent`): large emphasis, punctuation, SVG accents and focus indicators.
- **Control Blue** (`accent-control`): the showcase field, hover fills behind small white control content and text selection.
- **Film Blue** (`accent-light`): hero punctuation, underline, service separators and the navigation accent over dark film.
- **Showcase Highlight** (`showcase-emphasis`): pale-blue emphasis within the white showcase headline.

### Neutral

- **Paper** (`paper`) and **Ink** (`ink`): the default canvas, typography, selected choices and solid actions.
- **Muted Ink** (`muted`): supporting copy and metadata. **Soft Ink** (`soft-ink`) is reserved for large heading fragments.
- **Rule** (`line`): fine separators and light borders.
- **White** (`white`) and **Film Background** (`film-background`): the cinematic surface. A stronger localized veil and layered text shadows support legibility over the supplied footage; hero text remains fully opaque.
- **Process Paper** (`process-background`): a quiet tonal band within the editorial page.

**The Blue Roles Rule.** Use editorial blue for identity and large emphasis, control blue for the showcase and small white control content, and pale blues for highlights on dark or blue fields.

## Typography

**Display Font:** Archivo Variable, with sans-serif fallback.  
**Body Font:** Archivo Variable, with sans-serif fallback.

**Character:** One variable grotesk spans expressive headlines, measured body copy and compact controls. Weight and scale establish hierarchy; headings use sentence case.

### Hierarchy

- **Display:** The frontmatter role describes the current cinematic headline. Its small-screen form is `clamp(45px, 11.7vw, 60px)` with a line height of 1.06.
- **Headline:** Section titles use the frontmatter role; larger statement and inquiry variants reach `clamp(45px, 6.4vw, 102px)` and `clamp(50px, 7.2vw, 112px)`.
- **Title:** Project titles use the recorded title role. Related list and principle titles use medium weight and less compressed tracking.
- **Body:** Longer explanations use the body role. Supporting copy commonly steps down to 15–16px; dialog paragraphs use a 1.7 line height and a 65ch maximum measure.
- **Label:** Metadata and field labels use the compact label role. Control copy commonly uses 12–14px; cinematic action copy is 16px.
- **Wordmark:** The name uses the heavier recorded wordmark role with a small, separately spaced trademark.

**The Heading Floor Rule.** Heading tracking never tightens beyond -0.04em. Large scale supplies the force; letter collisions do not.

## Layout

The principal header, sections, showcase wrapper and footer share a centered maximum width of 1700px. The cinematic media field is full width. Gutters use the recorded responsive values: fluid on desktop, fixed at the 1700px cap, 24px at widths up to 800px, and 22px up to 520px. Standard section padding is 110px vertically, then 75px and 62px at those smaller breakpoints; individual transitions intentionally use less.

Desktop project layouts use two unequal columns (1.18fr / 1fr), a staggered second item and a full-width third item. At 520px the cards form one sequence with no stagger and consistent 1.1 media ratios. Service rows use aligned title, summary and toggle columns. At 800px summaries leave the closed row, navigation becomes a menu, and process and contact regions become single-column layouts. The inquiry fields become single-column at 520px.

Keep generous separation between major ideas and tighter grouping within each one. Headings precede their metadata in reading order. Do not derive a universal spacing scale from isolated offsets.

## Elevation & Depth

Most surfaces are flat: whitespace, tonal fields, fine rules and media scale establish structure. Depth belongs to the supplied film, reflective Three.js sculpture and translucent actions placed over those media. Cards do not receive decorative panel shadows.

### Shadow Vocabulary

- **Cinematic glass:** subtle warm/cool outer light and an inset upper highlight, paired with blur and a masked luminous border.
- **Showcase glass:** a single inset white edge over a nearly opaque white pill.
- **Sculpture:** a soft blue drop shadow grounds the chrome object; cool-blue hemisphere and rim lights carry the current palette into its reflections.
- **Dialog backdrop:** translucent ink and background blur separate the modal from the document.

Exact shadow and motion values live in the sidecar.

**The Media Depth Rule.** Keep editorial content flat; reserve glass, reflected light and dimensional treatment for the media context that gives them meaning.

## Shapes

Photographs and editorial containers have sharp corners. Pills identify actions, service tags and selectable choices. Circular controls contain SVG icons. Detail dialogs soften their outer corners to the recorded dialog radius while retaining sharp internal media. Fine one-pixel rules separate lists and underline inputs.

## Components

### Buttons

Solid ink and outlined pills share 14px text, a 52px minimum height and the recorded padding. Hover uses control blue with white content; the arrow translates slightly outward. Keyboard focus uses a three-pixel editorial-blue outline with a five-pixel offset.

The showcase uses white copy with pale-blue heading emphasis. Its action uses nearly opaque white glass and ink text. The cinematic action uses layered warm/cool transparency, a bright border and a three-pixel hover lift. Its reduced-transparency state is a solid dark fill. Glass is a contextual variant, not the default button material.

### Chips

Service tags are passive outlined pills. Form choices are native checkbox or radio inputs presented as pills; selected choices become ink with white text, and keyboard focus outlines the visible pill. On the smallest layout, choices have at least 44px height.

### Cards / Containers

Project cards consist of a sharp image, optional category pills and an unboxed caption. Desktop hover or keyboard focus reveals a centered action pill. The title and description remain outside the image. The hover-only overlay is omitted on touch layouts. Preserve clear concept-study attribution when using speculative work.

### Inputs / Fields

Fields are transparent, square and underlined. Focus changes the underline to blue and adds a one-pixel focus edge. Textareas remain vertically resizable. Labels stay visible above entries; placeholder text is supplemental. Errors and successful brief creation use explicit text feedback.

### Navigation

The header overlays film in white. Desktop links use a fine animated underline; the contact action uses restrained glass. The mobile menu is a full-screen paper dialog with large ruled links and a close control. Preserve native dialog focus and dismissal behavior.

### Cinematic and Sculptural Media

Keep the exact user-supplied remote video and poster as remote assets. The poster remains when video playback is unavailable; no meaningful content depends on the media. The reflective sculpture is decorative and lazy-loaded near its section, with cool-blue lighting. Generated concept imagery follows the blue direction, including the cobalt VORA artwork.

The global motion setting controls film, sculpture, marquee, entrance and scroll animations. Hero words rise by 30px and rotate from 1.8 degrees; section words use smaller 22px/1.2-degree movement. The hero underline draws from the left. Text entrances use transforms without opacity fades, and the hero headline and caption explicitly retain full opacity. Respect reduced motion and pause offscreen or hidden-tab media. Cursor decoration is limited to fine pointers and omitted on small layouts. Normal document scrolling remains available.

## Do's and Don'ts

### Do:

- **Do** carry the same Archivo family, heading rhythm and blue identity across light and cinematic surfaces.
- **Do** use control blue for small white content on filled interactive controls.
- **Do** keep metadata after headings and distinguish concept work from commissioned work.
- **Do** preserve visible focus, motion controls, media fallbacks and responsive reading order.
- **Do** describe the inquiry action as a local brief download while no receiving email is configured.

### Don't:

- **Don't** tighten heading tracking below -0.04em.
- **Don't** add decorative eyebrows or evidence-like badges to compensate for weak hierarchy.
- **Don't** apply the cinematic glass treatment or shadows to every editorial container.
- **Don't** fade essential heading or supporting copy during entrance motion; animate transforms while preserving readability.
- **Don't** make essential copy depend on animation, WebGL, video playback or hover.
- **Don't** introduce client, award or submission-success claims unsupported by the product.
