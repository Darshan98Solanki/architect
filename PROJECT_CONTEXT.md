# Project Context: Rudra Design portfolio (KP-project)

Handoff notes, so a new session or model can continue without re-discovering everything.
Last updated: 2026-12-22. Everything described here is committed and pushed to `origin/main`.

## Current state: architecture studio (2026-12-23) — READ FIRST

The user asked to present the site as an **architecture studio, not real estate**, with the goal "book a consultation".
Their rules: never invent projects, numbers, reviews or awards; leave a section out if its info is missing; label renders
"Concept"; short plain English. Sections described further down as removed are deleted (they are in git at `4c6ef92`).

- Page order now: IntroReveal + Header (hero) → BuildStory (stone-and-sea story) → Services → Process → AboutUs →
  Contact → Footer. Menus (hero nav, SiteNav, footer): Services, Process, Projects (→ /projects), About, Contact +
  "Book a consultation". AboutUs has a "View our recent work" button (→ /projects) next to "Book a consultation".
- **Deleted:** Catalog, BookProperty, Step360, Proof (made-up stats), Projects (made-up projects). The hero listing
  card/images, footer Resources/contact columns and policy `#` links, and all EstayMart contact details are gone.
- **Waiting on the user** (do not invent): studio/architect details, city (also for `<title>`), services and deliverables,
  real projects (→ Projects section + one page each, "Projects" menu item), stage timelines, team, testimonials, FAQ
  answers, phone/email/address/hours, currency.
- **Contact form = Netlify Forms.** `public/__forms.html` registers form `consultation` at deploy; `Contact.tsx` POSTs
  url-encoded data to `/__forms.html` (honeypot `bot-field`). Locally that POST returns 405 and the form shows its error
  message, which is expected. Field names in both files must match. The user must enable form detection and add an email
  notification in the Netlify dashboard.
- **/projects pages (2026-12-23):** `app/projects/page.tsx` (why choose us, project grid, 360 walk-through with a
  project picker) and `app/projects/[slug]/page.tsx` (static params, `dynamicParams=false`: picture gallery with
  thumbnails, 360 view with room tabs, more projects). Code in the template folder under `projects/`:
  `data.ts` (**the one file to edit**: projects, pictures, panoramas), `Panorama.tsx` (dependency-free WebGL2
  equirectangular viewer: drag, Ctrl+wheel/buttons zoom, arrow keys, full screen, `touch-pan-y` so phones still
  scroll, draws only while on screen), `parts.tsx` (Picture, StatusChip, ConsultBand), `ProjectsIndex.tsx`,
  `ProjectDetail.tsx`. **All projects are sample "Concept" content** (renders), and the 360 views are CC0 Poly Haven
  panoramas of other buildings, flagged `sample: true`, which prints "sample 360 view" on the page. Replace both.
- **/projects rebuilt cinematic (2026-12-24)**, adapted from a "Krung Travel" spec. Both routes render
  `projects/ProjectsExperience.tsx` (`initialSlug` on the slug route). Pieces: `ProjectsHero.tsx` (full-screen slides from
  `HERO_SLIDES` in data.ts, misty wipe between them, auto-advance 5.2 s, thumbnail rail with rings, clouds + scroll
  choreography, all per-frame work in one rAF via a `ctl` ref), `Planner.tsx` (location / site-visit calendar / home type /
  bedrooms bar; Send writes `sessionStorage['consult-prefill']` and goes to `/#contact-section`, where Contact.tsx fills
  location + message), `ProjectView.tsx` (detail view in a fixed `.overlay`, card image "flies" into place via WAAPI),
  `projects.module.css` (all styles). Opening a card pushes `/projects/slug` with `history.pushState`; the view follows
  `usePathname()` (state adjusted during render), so Back/Forward/Escape/breadcrumb all work. DM Sans only, no ratings or
  prices, the spec's cursor and nav were not built (site crosshair + SiteNav instead).
- SiteNav takes `onHome={false} active="/projects"` on other pages: always shown, section links become `/#id`.
  Its links are `{id}` (home section) or `{href}` (page). Hero menu: Projects routes with `router.push`. Footer
  links use `/#id` so they work from any page.

- `<html data-scroll-behavior="smooth">` (layout.tsx): Next 16 then skips the CSS smooth scroll during page changes,
  so /projects → `/#section` lands instantly instead of animating down the whole home page. Cross-page links must be
  `next/link` (not `location.assign`), or the long scroll comes back.
- Process captions and the BuildStory clip carry a "Concept" label (`.cap` / `.capTR` in Showcase.module.css).

## What this is

A single-page marketing/portfolio site for a luxury sustainable real-estate brand, now called **"Rudra Design"**.
It was built from a template called "EstayMart", which is why the folder names, a DOM id and CDN paths still say *estaymart*.
It is a Next.js App Router app. Every section is a client component under
`components/templates/luxury-residential-properties-website-estaymart/`, and they are composed in `app/page.tsx`.

**Visitor flow:**
1. A white intro reads "RUDRA | DESIGN". Scrolling opens a pill between the words that reveals the hero (IntroReveal).
2. The hero shows an endless zoom through 33 photos (SkyDive) under white nav and headline text.
3. Then come About, Sketch-to-home (BuildStory), Proof stats, Catalog, Services, Projects gallery, Book a property,
   Process, the 360 panorama, Contact and the Footer.

## Repo, git and deploy

- GitHub: `https://github.com/Darshan98Solanki/architect`. Branch `main`. Netlify builds from it (`netlify.toml`:
  `npm run build`, `@netlify/plugin-nextjs`).
- **Workflow the user wants:** commit and push **only when asked**. When asked to "push", the user wants the change on
  `main`: the user said "merge it to main everything", and then "push this" was answered by pushing straight to `main`.
  A leftover branch, `rudra-design-hero`, is already merged into `main` and can be deleted.
- Commits so far:
  - `a438981` first commit
  - `1450c2b` user's own changes
  - `dd8fdff` hero zoom and rename
  - `e307528` animated logo
  - `ec00b32` scroll intro
- Windows machine. Git warns LF to CRLF on commit; that is harmless.

## Stack (exact versions matter)

| Package | Version | Notes |
|---|---|---|
| next | 16.3.1 (Turbopack) | **Newer than most training data.** Read `node_modules/next/dist/docs/` before using Next APIs (see `AGENTS.md`). |
| react / react-dom | 19.2.8 | **React Compiler lint rules are active:** no reading or writing refs during render; `useCallback` can error with "Existing memoization could not be preserved". |
| framer-motion | ^13.1.1 | All DOM animation. Also used for `useScroll`, `interpolate`, `cubicBezier` |
| lucide-react | ^1.33.0 | Icons |
| tailwindcss | ^4 | CSS-first: there is no `tailwind.config`; the theme lives in `app/globals.css` |
| typescript | ^5 | `LayoutProps<"/">` global type is used in the layout |
| shadcn (dev) | ^4.24.1 | Added by `shadcn mcp init`; used as the CLI for the React Bits registry |

- Scripts: `npm run dev`, `npm run build`, `npm run lint`.
- Path alias: `@/*` points to the repo root.
- `next.config.ts` is empty, so `next/image` is not set up for the remote hosts.

## File map

```
app/
  layout.tsx       DM Sans via next/font (CSS var --font-dm-sans, weights 400–700).
                   Metadata: "Rudra Design — Luxury Sustainable Living".
  page.tsx         "use client". Wraps everything in <MotionConfig reducedMotion="user">. Mounts BrandCrosshair.
                   Main contains: <IntroReveal><Header/></IntroReveal>, then the 7 sections below.
  globals.css      Tailwind import, --font-sans theme, `scrollbar-none` utility, html smooth scroll,
                   body overflow-x: clip, reduced-motion scroll reset. (Template dark-mode CSS was removed.)
components/
  TechText.tsx     React Bits canvas wordmark (unedited registry copy)
  Crosshair.tsx    React Bits cursor crosshair (ONE local edit, see below)
components/templates/luxury-residential-properties-website-estaymart/
  IntroReveal.tsx  Scroll-driven "RUDRA | DESIGN" pill intro that clips and reveals the hero
  Header.tsx       Hero: SkyDive background, two dark gradient shades, logo (house icon + TechText "Rudra Design"),
                   white nav, mobile drawer (white with brown text), headline, info card and two image cards.
                   Exports RollingText (hover letter-roll), imported by Contact and Footer.
  SkyDive.tsx      WebGL2 endless zoom through a ring of 33 nested photos
  AboutUs.tsx      "01/ About us": dark background expands via clipPath when in view; letter-by-letter paragraph
  Catalog.tsx      "02/ Catalog": category list and auto-rotating images (6 s). Exports ShatterImage
                   (5×5 tile shatter and hover lens), used by Contact.
  Services.tsx     "03": 4 hover-expand cards over a background video (desktop), snap slider below lg,
                   fullscreen zoom/pan "explorer" overlay portaled to <body>
  BookProperty.tsx "04/ Luxury homes layout pack": tabs switch property data; TechText "Luxury residences" heading
  Step360.tsx      "05/ Luxury home experience": draggable endless panorama, SVG curved viewport, room selector
  BuildStory.tsx   Sketch → finished villa scroll-scrub (worker decodes the clip to JPEG frames), two blur-in copy blocks
  Proof.tsx        Dark "Designed, built, and standing today." heading + 4 stats
  Projects.tsx     Pinned horizontal gallery: 4 projects, cards turn like pages, glitch titles, counting values
  SiteNav.tsx      Fixed nav pill shown on every section after the hero (see "Feature: SiteNav")
  Process.tsx      4 stages on the left, sticky photo card on the right that wipes to each stage's image
  ShowcaseParts.tsx  Shared bits for the four above: asset URLs, SheetCell (2×2 sheet crop), Lines, FadeUp
  Showcase.module.css  All styles for the four above (spec's --u design unit, small-screen rules)
  Contact.tsx      Contact cards, message textarea (no backend: alert), ShatterImage photo
  Footer.tsx       Links, CTA, copyright "© Rudra Design {year}", video banner with TechText "Rudra Design"
components.json    shadcn config plus the @react-bits registry
.mcp.json          Project MCP server: shadcn
PROJECT_CONTEXT.md This file, imported by CLAUDE.md (alongside AGENTS.md)
```

`RollingText` is **duplicated** as local functions in AboutUs and BookProperty, while Contact and Footer import the
Header export. It has not been deduplicated.

## Page structure, ids and stacking (easy to break)

| # | Component | id | Positioning / z-index |
|---|---|---|---|
| 0 | IntroReveal | none | `relative h-[260svh]` track, with a `sticky top-0 bg-white` child containing the hero |
| 1 | Header (inside the intro's sticky child) | `estaymart-header-container` | relative, no z; `data-crosshair-theme="dark"`, `select-none` |
| 2 | AboutUs | `about-us-section` | relative, no z |
| 3 | BuildStory | `build-section` | relative, no z, `330vh` with a sticky 100vh stage (before Catalog, so no z needed) |
| 4 | Proof | `proof-section` | relative, no z, dark |
| 5 | Catalog | `catalog-section` | `relative lg:sticky top-0 lg:h-svh z-10` (pinned on desktop only) |
| 6 | Services | `services-section` | `relative h-svh z-20` (slides over the pinned Catalog) |
| 7 | Projects | `projects-section` | `relative z-[25]`, height `100vh + 3·80vw` (×1.1 of `100vh + 300vw` on small) |
| 8 | BookProperty | `book-property-section` | `relative z-30` |
| 9 | Process | `process-section` | `relative z-[35]`, dark |
| 10 | Step360 | `step360-section` | `relative z-40` |
| 11 | Contact | `contact-section` | `relative z-[45]` |
| 12 | Footer | (footer tag) | `relative z-50` |

- Catalog is sticky inside `<main>`, so it stays pinned for the **rest of the page**. Every later section needs a
  z-index above 10 and an opaque background, or Catalog shows through. Contact once had no z and was covered.
- Nav targets (Header `menuTargets`):
  - Home → header
  - About → about-us
  - Projects → projects (added with the showcase sections; 6 items still fit at 1024px, 18px to spare)
  - Properties → catalog
  - Services → services
  - Gallery → step360
- Buttons: "Contact Agent" → contact, "Explore Listings" → catalog, card "View Details" → book-property.
- All of these use `scrollIntoView({ behavior: "smooth" })`.
- **Home lands on the fully revealed hero**, not the white intro: the header is the sticky child, so `scrollIntoView`
  goes to the end of the track.

## Feature: SiteNav (always-reachable menu, 2026-12-22)

The hero's own nav scrolls away with the hero, so `SiteNav.tsx` (mounted once in `page.tsx`) shows a fixed dark pill
nav after it: the logo text (back to the hero), About, Projects, Properties, Services, Process, Gallery, plus a "Get a quote"
button (to contact).
- It appears when the hero leaves the viewport (IntersectionObserver, `rootMargin -80px` top) and hides again at the top,
  including during the intro, where the hero is in view.
- The active link (`aria-current`) is the section crossing the middle of the screen. Story sections map to the nearest
  link: build → About, proof → Projects, book-property → Properties.
- Below **1100px** the links collapse into a menu button (`aria-expanded`, Escape closes, a link closes it) that opens a
  panel listing Home … Contact.
- Positioning and centring live on a plain wrapper div (`z-[60]`, `pointer-events-none`), and Framer animates only the
  inner `motion.nav` (convention 3: never mix CSS and Framer transforms on one element).
- z-index: above every section (footer is z-50). The Services explorer overlay was raised from `z-50` to **`z-[70]`** so it
  still covers the nav. Any new full-screen overlay must sit above 60.
- On mobile the pill covers the top ~60px of the screen; keep important content in sections below that (Process mobile
  card is sticky at `top:64px`).
- Verified at 1440, 1024 and 375: shows/hides correctly, active state follows the scroll, link clicks land the section at
  top 0, no overflow.

## Feature: Showcase sections (2026-12-22)

Adapted from a user-supplied "Cliff House Build" spec (Saltline Builders). The user asked to take "some of the
components" and make a finished, premium architect portfolio. Kept: build scroll-scrub, proof stats, 3D projects gallery,
process with photo wipe. **Not built:** the spec's nav, Inter Tight font, Lenis smooth scroll, load-reveal bars, and the
closing photo band (the footer already has a video banner). Brand copy was rewritten for Rudra Design; currency is `$`.
**The stats, project values and project names are placeholder copy** (tell the user to swap in real figures).

- **Assets** (`ShowcaseParts.tsx`): cloudfront files from the spec through `images.higgs.ai` (`img(file, w)`); the build
  clip is fetched raw (CORS `*`, 10 MB, 1920×1080, 25 fps, 250 frames). The gallery and process images are 2×2 sheets.
- **SheetCell** crops a sheet cell with **pure CSS container query units** (`container-type: size`, `--S = max(100cqw,100cqh)/.494`,
  pitch .506), so there is no resize JS.
- **Lines** (masked line reveal): `whileInView` must sit on the **outer mask span**. Observing the inner translated span
  never fires, because it is clipped by the mask's `overflow:hidden` (this bug hid the Proof/Process headings at first).
- **BuildStory:**
  - An inline Blob worker: `importScripts(mp4box 0.5.2 from unpkg)` → demux → `VideoDecoder` → draw to one
    `OffscreenCanvas` (1600×900, 1280×720 on small) → `convertToBlob` JPEG .88 → post `{i, blob}`.
    Back-pressure: decode queue ≤ 6, ≤ 16 frames outstanding. (`ponytail:` one encoder in the worker instead of the spec's 4.)
  - Decoding starts when the section is within 150% of a viewport. Without WebCodecs the sketch plate simply stays.
  - Page side: `avail` = first missing frame; ImageBitmap LRU (96, 48 small), ≤ 6 `createImageBitmap` in flight, want-list
    = shown frame, then toward the target plus 30 (16) ahead, plus 3 behind; the on-screen bitmaps are never closed.
  - Scroll → clip time: `P = clamp(raw/.82)`; `P<.42` → 0–6 s (construction), else 6–8.6 s (camera glide).
    Damped (`1−e^(−9dt)`), capped at 4 clip-s/s, limited to frames that have arrived. Cross-fades frame `floor(f)` and `+1`.
    Cover-fit at DPR 1 with anchor `.72` (small: `.76 − .5·travel`, so the camera follows the villa).
  - Copy A ("Walls of stone / and open sea —") blurs in per character while `P < .44`, fades/blurs out .47–.56.
    Copy B ("— and a home / that's built to stay." + CTA → contact/projects) blurs in when `P > .58`.
    The `Copy` component toggles `.in` classes via DOM timers; React never re-renders those spans (className is static).
  - Verified: all frames ready a few seconds after the section approaches; 60 fps while scrubbing (max frame 17 ms).
- **Projects:** framer `useScroll` on the section → `apply(p)` writes slide `translate3d`, card `rotateY`
  (`d = slideX/innerWidth`, `rot = clamp(d<0 ? d·120 : d·70, −62, 32)`, origin flips with the sign), text opacity and the
  progress bar. Active slide = `round(p·3)` (React state, changes rarely) → title glitch (340 ms) and value count (1000 ms)
  written into `aria-hidden` spans; an `sr-only` copy holds the real text. Arrows scroll to each slide's position.
  60 fps while scrolling.
- **Process:** active stage via an IntersectionObserver line (`rootMargin -50%`; **55% on small screens**, because each
  stage there starts with a 44vh gap). Photo layers are framer `motion.div`s wiping `clip-path: inset(0 0 0 100%) → 0`
  in .36 s; older layers are dropped on `onAnimationComplete`. On small screens the card is pinned at the top
  (`.pcol` sticky, height 0) and the stages scroll under it.
- All four sections carry `data-crosshair-theme="dark"` except BuildStory (light sand).
- Verified at 1440×900, 1024×768 and 375×740: no horizontal overflow, no console errors or warnings, lint 0 errors
  (13 img warnings), tsc and `next build` pass.

## Feature: IntroReveal (scroll intro, 2026-12-22)

Adapted from a user-supplied "Wild pill hero" spec. The user asked to keep only the reveal, make it run **on scroll**,
use "Rudra Design" instead of "WILD", and have the pill reveal the hero instead of a video. Not built from the spec:
nav, footer, paper background with lines, icons, video, the "Let's Get Wild" replay and `?rec=1`.

- **Look:** "RUDRA" and "DESIGN" in DM Sans 700 (not the spec's Inter, to keep one font), ink `#1d1d1d` on white, with a
  grey `#b9b9b9` hairline between them.
- **Sequence:** scrolling opens the hairline into a slit, a circle (1.81 em), then a pill (3.62 × 1.81 em). The words are
  pushed apart. The pill then grows to the full viewport, its corner radius goes to 0, and the words fade out and slide off.
- **Mechanics:**
  - Progress `p` comes from framer `useScroll({ target: track, offset: ['start start','end end'] })` and
    `useMotionValueEvent`.
  - One `apply(p)` writes styles directly to refs. There is no React state per frame.
  - The opening uses `p` 0 to 0.6 (`OPEN_END`), and growing to full screen uses 0.6 to 1.
- **Keyframes from the spec:**
  - Width: 0.012, 0.012, 0.16, 1.81, 3.62 × font size at t = 0, .14, .30, .58, 1.
  - Easings: `(.5,0,.3,1)`, `(.45,0,.3,1)`, `(.4,0,.2,1)`, via framer `interpolate({ ease: [...] })` and `cubicBezier`.
  - The hairline overlay fades between t = .14 and .30.
- **The hero is clipped, not copied:** the wrapper around `children` gets
  `clip-path: inset(top right bottom left round r)`, and `none` once `p >= 1`.
  - It starts as `inset(50% 50%)` in the JSX, so the hero never flashes before the first `apply`.
  - The words and hairline start at `opacity: 0` for the same reason.
- **Sizing:**
  - Font size is measured from the rendered words at 100 px. It is re-applied on resize and once `document.fonts.ready`
    resolves.
  - Desktop: the row fits 90% of the viewport width, capped at 19.6vh.
  - Phone (≤720 px): the words stack (RUDRA above, DESIGN below). The pill is `100vw − 40px` wide, its height is width
    ÷ 1.85, and it opens vertically.
- **Intentional deviations from the spec:**
  - The hairline is already 35% drawn on the first screen, as a cue to scroll.
  - The word gap is 0.12 em instead of 0.026 em, because otherwise it reads as "RUDRADESIGN".
  - A small "SCROLL" hint fades out after 10% of progress.
- **Reduced motion:** the track becomes `h-auto`, there is no clip, the overlay is hidden, and `apply` sets the clip to
  `none`.
- **Verified** at 1440×900 and 375×740: no horizontal overflow, no console errors, Home lands with clip `none`.

## Feature: Hero, SkyDive endless zoom (2026-12-21)

From a user-supplied "AERIS Sky Homes" spec. The user chose **"replace the hero background only"**, so none of the AERIS
UI (cards, height ruler, chapters, Marcellus/Poppins fonts) was built. The old hero (birds video, hill layers, cursor
reveal mask with `--mx/--my/--r/--s`) was removed.

- **Images:**
  - 33 square photos on `images.higgs.ai` (CORS `*`), sizes chosen only via `w`/`q`: 512@72, 1024@80, 2048@78, 4096@74.
  - The exact file names are in `FILES` and must not be substituted.
  - The middle half of picture k is picture k+1 pixel for pixel, including 33 wrapping to 1 (verified, mean diff about 3/255).
- **Position and drawing:**
  - `T = k + f` (0-based), starting at 4.1 ("The Crown").
  - Picture k is drawn at `max(W,H)·2^f`, with k+1 and k+2 at half and a quarter of that, all centred.
  - Single-pass shader. k+1's 3% soft edge closes to 0 as f goes from 0.72 to 1, so the handover is invisible.
  - Mip level of detail is set explicitly from on-screen size (bias −0.5).
  - Pictures are sharpened when magnified, clamped to their neighbours.
  - Water ripples on pictures 0, 1, 2 and 5 (off under reduced motion).
- **Loading:**
  - All 33 at 512 load first (hairline progress bar); then the canvas fades in after about 1.9 s.
  - 1024 versions load for 9 pictures ahead and 5 behind, and are dropped beyond 13.
  - The sharp tier is 4096 (canvas > 1100 device px and not a phone) or 2048 (> 560). It covers the current picture,
    the next 3 and 1 behind.
  - At most 3 sharp downloads at a time, and none while |speed| > 1.4.
  - Large textures are uploaded in strips per frame (`UNPACK_SKIP_ROWS`), pooled per size, and fade in over 0.45 s.
- **Motion:**
  - Drift 0.085 pictures/s; after a push it eases back at rate 1.6 (faster) or 0.8 (slower); max speed 3.2.
  - **Only a mouse drag steers** (0.008 per px, upward dives in). Wheel and touch scroll the page; keys are not captured.
  - Drags starting on `a, button, input, textarea, [data-no-dive]` are ignored.
- **Pitfalls:**
  - The canvas must be a **direct child of the hero container**, because listeners and observers use
    `canvas.parentElement`.
  - Cleanup deletes GL objects but must **not** call `loseContext()`. Strict Mode and hot reload remount on the same
    canvas, and a lost context crashed the page.
  - It fails soft to the dark `#0d1420` background if WebGL2 or the shader fails.
- **Performance:**
  - The render loop pauses while the hero is off screen (IntersectionObserver).
  - Steady 60 fps in headless Chromium.
  - `ponytail:` mipmaps are built with one `generateMipmap` call instead of the spec's banded build. Split it if it ever
    shows up in traces.
- **Hero styling:** white text (headline has a soft text-shadow), info card `bg-[#F7EFE9]/85`, and a top and bottom
  dark gradient for legibility.

## Brand rename to "Rudra Design" (2026-12-21)

- **Changed:**
  - Header logo: the house icon SVG (inverted to white) plus TechText "Rudra Design". The old logo SVG had "EstayMart"
    built in.
  - Footer TechText wordmark and copyright.
  - `<title>` and description.
- **Intentionally unchanged** (invisible to visitors, or would break assets):
  - the folder name
  - the `estaymart-header-container` id
  - `cdn.jiro.build/EstayMart/...` asset URLs
- **Still to do:** the email `hello@estaymart.com` (Contact.tsx and Footer.tsx) still says EstayMart. The user has not
  given the real address, so do not invent one.

## React Bits components

- **TechText** (`components/TechText.tsx`, `npx shadcn@latest add @react-bits/TechText-TS-TW`, no deps).
  - **What it does:** draws a single line of text on a canvas. Letters turn to dashed outlines under the cursor, can be
    dragged and kicked, and an idle sweep runs while in view.
  - **Sizing:** it fits the text to 90% of the width and 66% of the height of its box, so the **parent needs an
    explicit width and height**. It only suits short one-line titles.
  - **Rules:** keep it unedited so it can be re-pulled. Give it an `sr-only` text copy plus an `aria-hidden` wrapper
    when it is a heading. Its container already has an `aria-label`.
  - **Uses:**
    - Header logo: box `w-[150px] h-[34px] lg:w-[200px] lg:h-[46px]` with `data-no-dive`; `align="left"`,
      `labels={false}`, white.
    - Footer wordmark "Rudra Design": white, `labels={false}`, over a video with a `bg-black/30` overlay.
    - BookProperty heading "Luxury residences": `intro="metrics"`, `h-[clamp(60px,8vw,112px)]`.
- **Crosshair** (`components/Crosshair.tsx`, `@react-bits/Crosshair-TS-TW`): a page-wide cursor crosshair.
  - **Mounting:** mounted once in `page.tsx` via `BrandCrosshair`, with normal blend (`difference` looked lavender on
    the warm palette).
  - **Colour:** ink is `#322720` (0.45 opacity) on light areas and `#F7EFE9` (0.5) inside `[data-crosshair-theme="dark"]`,
    re-checked on scroll.
  - **Dark sections:** Header, AboutUs, Services and its overlay, Step360 and Footer. **New dark sections need this
    attribute.** The white intro area is light.
  - **Behaviour:** fixed, `pointer-events-none`, `z-[10000]`. Locks onto `a, button, [data-crosshair-target]`.
  - **ONE local edit:** `settingsRef.current = settings` was moved into the post-render `useEffect` to satisfy the React
    Compiler "no refs during render" rule. Re-apply it if the component is re-pulled.

## Conventions (follow these)

1. **Font:** use DM Sans only, through `var(--font-dm-sans)` (next/font renames the family, so a literal "DM Sans" will
   not match). No Google Fonts `<link>`s.
2. **No React state for per-frame input** (pointer moves, scroll). Write CSS variables or styles to refs instead:
   - Services sets `--ox/--oy` for transform-origin.
   - IntroReveal writes clip-path and transforms.
   - SkyDive keeps everything in effect closures.
3. **Never use CSS `transition-all` or `hover:scale-*` on an element whose transform Framer animates.** Use Framer
   variants, and narrow CSS transitions to `transition-colors`, `transition-shadow`, and so on.
4. **Full-screen sections use `h-svh`/`min-h-svh`**, not `h-screen`. Header has `min-h-[600px]`, Services `min-h-[560px]`.
5. **Fixed overlays are portaled to `document.body`**. Services gates the portal on `isInView`, so it is client-only.
6. **Never block vertical page scroll on touch.** No `touch-pan-x` on large areas, and no wheel or touch capture in the
   hero.
7. **Reduced motion:** use `MotionConfig reducedMotion="user"`, the CSS media query and `motion-reduce:` variants.
   SkyDive holds still and the intro is skipped.
8. **Entrance delays are for the first reveal only.** BookProperty's `tabSwitched` and `d()` helper make tab switches
   near-instant.
9. **Responsive:** no fixed pixel widths that add up past the viewport. Use `min-w-0` grid children and fluid widths.
10. **Verify in a real browser** before reporting (see below). The user expects this.

## Brand tokens (inline, not centralized)

- **Brown:** `#322720` (muted `rgba(50,39,32,.7/.8)`, hover `#4d3c32`). Intro ink `#1d1d1d`.
- **Backgrounds:**
  - intro white
  - hero `#0d1420` (behind the canvas)
  - about `#181818`
  - catalog `#C0C0C0`
  - book `#E7E7EA`/`#F9F9F9`
  - contact `#F5F2EE`
  - footer `#1F1F1F`
- **Assets:** `cdn.jiro.build/EstayMart/...` (images, SVGs, mp4), Unsplash (Contact photo), `images.higgs.ai` (SkyDive).

## Known remaining items (deliberately not done)

- 13 lint warnings, all `@next/next/no-img-element`. Moving to `next/image` needs `images.remotePatterns` for
  `cdn.jiro.build` and `images.unsplash.com`.
- Catalog mounts ShatterImage three times (desktop, tablet and mobile layouts), two of them hidden by CSS but still
  animating.
- ShatterImage uses React state on mousemove; it could be throttled with requestAnimationFrame.
- Footer "Resources", "Privacy Policy" and "Terms of Service" are `href="#"`.
- Contact "Send Message" and BookProperty "Book now"/"View details" use `alert()`; there is no backend.
- The Header's own framer entrance animations play on mount, while the intro still hides the hero. They could be
  re-triggered when the reveal completes.
- `RollingText` is duplicated (see the File map).
- The email has not been renamed (see the Rename section).

## MCP / tooling

- `.mcp.json` has the shadcn MCP server (`npx shadcn@latest mcp`). The user must approve it via `/mcp`, and writing
  `.claude/settings.local.json` to auto-enable it was blocked; do not retry.
- `components.json` holds the shadcn config (Tailwind v4 `"config": ""`) and the registry
  `"@react-bits": "https://reactbits.dev/r/{name}.json"`.
  - Browse with `npx shadcn@latest list|view @react-bits/...`.
  - Many React Bits components need **GSAP**, but the site uses framer-motion, so avoid adding a second animation library.
- The Playwright MCP plugin is used for all visual checks.

## How to verify changes

1. **Dev server:** the user's `next dev` is usually on **:3000**. A second dev server fails with "Another next dev
   server is already running", so reuse it and never kill it. If :3000 is down, start one in the background and stop
   only that one afterwards. `next build` also fails while a dev server holds the lock, so run it after stopping yours.
2. **Playwright:** check viewports 375×667, 768×1024, 1024×768 and 1440×900 (and 375×740 for the intro).
   - For each section, `scrollIntoView` and wait about 1.2 s (2.6 s for BookProperty).
   - Check there is no horizontal overflow (`scrollWidth - clientWidth`).
   - Check that `elementFromPoint(center)` belongs to that section.
   - For the intro, set `document.documentElement.style.scrollBehavior='auto'` and `scrollTo` fractions of
     `(track height − innerHeight)`.
   - To verify SkyDive, wait until the canvas opacity is 1, then measure the rAF frame deltas.
3. Run `npx eslint .` (expect 0 errors and 13 img warnings), `npx tsc --noEmit -p .` and `npx next build`.
4. **Console:** hot reload adds "[Fast Refresh]" noise; reload and check again. Framer warns about reduced motion when
   it is emulated, which is expected.
5. **Python on Windows:** use `PYTHONIOENCODING=utf-8` (cp1252 crashes on Unicode), and run `python -I` for scripts
   working on downloads.

## User preferences

- Short requests, often with typos ("oush" means push). Expects autonomous work, verified in the browser, then a report.
- Wants thorough checking "from all points of view", including responsiveness.
- Pastes long design specs and expects them adapted to this site, not built as a separate page. Ask only when the
  direction is genuinely ambiguous (for example "replace hero only" vs "replace the whole page").
- Commit and push only on request, to `main`.

## Change log

- **2026-12-21, session 1 (polish):**
  - Fixed: mobile scroll trapped by Services `touch-pan-x`; Catalog drawing over Contact; Catalog clipped on mobile;
    BookProperty overflowing at 1024 and 1440; footer with no side padding on mobile; Services overlay stacking.
  - Fixed a truncated Contact image URL and removed the template dark-mode CSS.
  - Performance: React state moved to CSS variables; CSS-vs-Framer conflicts removed; instant tab switches.
  - Nav and CTAs now scroll to real sections. Added aria attributes, fixed typos and lint errors.
  - Added shadcn and React Bits: TechText (footer, BookProperty) and the brand-coloured Crosshair.
  - Wrote this file.
- **2026-12-21:** SkyDive hero; brand renamed to Rudra Design; animated TechText header logo. Merged to `main`.
- **2026-12-22:** IntroReveal scroll intro, pushed to `main` (`ec00b32`). This file was rewritten to match the code.
- **2026-12-22:** Showcase sections (BuildStory, Proof, Projects, Process) and the "Projects" nav item; SiteNav fixed menu.
  Pushed to `main` (`4c6ef92`).
- **2026-12-23:** Repositioned as an architecture studio (see "Current state" at the top). Real-estate sections and
  made-up content removed; Netlify contact form added.
