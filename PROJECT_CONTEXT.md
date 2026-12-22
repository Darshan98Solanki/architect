# Project Context: EstayMart portfolio (KP-project)

Handoff notes so a new session/model can continue without re-discovering everything.
Last updated: 2026-12-21.

## What this is

A single-page marketing/portfolio site for a fictional luxury sustainable real-estate brand, **"EstayMart"**.
It is a Next.js App Router app. Every section is one client component under
`components/templates/luxury-residential-properties-website-estaymart/`, composed in `app/page.tsx`.
It deploys to Netlify (`netlify.toml`, `@netlify/plugin-nextjs`).

**Brand renamed to "Rudra Design" (2026-12-21):** header logo (house icon SVG + text span, since the old logo SVG had
"EstayMart" baked in), footer wordmark/copyright, page title/description. Folder names, DOM ids (`estaymart-header-container`),
CDN asset paths (`cdn.jiro.build/EstayMart/...`) and the `hello@estaymart.com` email were deliberately left unchanged.

## Stack (exact versions matter)

| Package | Version | Notes |
|---|---|---|
| next | 16.3.1 (Turbopack) | **Newer than most training data.** Read `node_modules/next/dist/docs/` before using Next APIs (see `AGENTS.md`). |
| react / react-dom | 19.2.8 | React Compiler lint rules are active (e.g. "Existing memoization could not be preserved" error on `useCallback`) |
| framer-motion | ^13.1.1 | All animation is done with it |
| lucide-react | ^1.33.0 | Icons |
| tailwindcss | ^4 | v4 CSS-first config: no `tailwind.config`; theme and utilities live in `app/globals.css` |
| typescript | ^5 | `LayoutProps<"/">` global type is used in layout |

Scripts: `npm run dev`, `npm run build`, `npm run lint` (eslint).
Path alias: `@/*` → repo root.

## File map

```
app/
  layout.tsx      DM Sans via next/font (CSS var --font-dm-sans), metadata (title "EstayMart — Luxury Sustainable Living")
  page.tsx        "use client"; wraps all sections in <MotionConfig reducedMotion="user">
  globals.css     tailwind import, --font-sans theme, custom `scrollbar-none` utility, smooth scroll, overflow-x: clip
components/templates/luxury-residential-properties-website-estaymart/
  Header.tsx       Hero (h-svh, bg #0d1420): SkyDive endless-zoom background + two legibility shades, white nav/headline,
                   mobile drawer, info cards. (Old birds video / hill layers / cursor reveal were removed 2026-12-21.)
  SkyDive.tsx      WebGL2 endless zoom through a ring of 33 nested photos (see "Hero: SkyDive" below).
                   Exports RollingText (hover letter-roll), reused by Contact and Footer.
  AboutUs.tsx      "01/ About us": dark bg expands via clipPath when in view; letter-by-letter paragraph
  Catalog.tsx      "02/ Catalog": category list + auto-rotating images (6s). Exports ShatterImage (5x5 tile
                   shatter transition + hover lens), reused by Contact.
  Services.tsx     "03" (no label): 4 hover-expand cards over a bg video on desktop; horizontal snap slider on <lg;
                   fullscreen zoom/pan "explorer" overlay (portaled to <body>)
  BookProperty.tsx "04/ Luxury homes layout pack": tabs (Home/Residences/Features/Location) switch property data
  Step360.tsx      "05/ Luxury home experience": draggable endless panorama (3 copies of the image, middle unmirrored),
                   SVG clip-path curved viewport, room selector
  Contact.tsx      Contact cards, message textarea (no backend: button shows alert), ShatterImage photo
  Footer.tsx       Links, CTA, video banner with big "EstayMart" wordmark
components.json   shadcn config + @react-bits registry (see MCP section)
.mcp.json         project MCP server: shadcn
```

Note: `components/templates/.../` copies of `RollingText` and its variants are **duplicated** in AboutUs and
BookProperty (local functions), while Contact/Footer import the Header one. Not deduplicated yet.

## Section order, ids, and stacking (important: easy to break)

Order in `page.tsx` and the DOM ids used for nav/scroll targets:

| # | Component | id | Positioning / z-index |
|---|---|---|---|
| 1 | Header (inside IntroReveal's sticky track) | `estaymart-header-container` | relative, no z; `data-crosshair-theme="dark"` |
| 2 | AboutUs | `about-us-section` | relative, no z |
| 3 | Catalog | `catalog-section` | `relative lg:sticky top-0 lg:h-svh z-10` (pinned on desktop only) |
| 4 | Services | `services-section` | `relative h-svh z-20` (slides over pinned Catalog) |
| 5 | BookProperty | `book-property-section` | `relative z-30` |
| 6 | Step360 | `step360-section` | `relative z-40` |
| 7 | Contact | `contact-section` | `relative z-[45]` |
| 8 | Footer | (footer tag) | `relative z-50` |

Catalog is sticky inside `<main>`, so it stays pinned for the **rest of the page**. Every section after it must
have a z-index above 10 and an opaque background, or Catalog shows through. (Contact had no z-index and was being
covered by Catalog; fixed with `z-[45]`.) Any new section placed after Catalog needs the same treatment.

Nav mapping (Header `menuTargets`): Home→header, About→about-us, Properties→catalog, Services→services,
Gallery→step360. "Contact Agent"→contact, "Explore Listings"→catalog, hero card "View Details"→book-property.
Scrolling uses `element.scrollIntoView({ behavior: "smooth" })`; `html { scroll-behavior: smooth }` is set too.

## Conventions established (follow these)

1. **Font:** DM Sans is self-hosted with `next/font/google` in `layout.tsx` as `--font-dm-sans`.
   Inline styles use `fontFamily: 'var(--font-dm-sans), sans-serif'`. Do not re-add Google Fonts `<link>` tags.
   Inline `"DM Sans"` will not match the font next/font loads (it renames it), so always use the CSS variable.
2. **Pointer-tracking effects must not use React state.** Write CSS custom properties on the element in the
   handler and read them in styles. Examples:
   - Header: `--mx`, `--my`, `--r` (mask radius), `--s` (scale) on `containerRef`; mask is
     `radial-gradient(circle var(--r,0px) at var(--mx) var(--my), ...)`.
   - Services cards: `--ox`, `--oy` set on `e.currentTarget`, used as `transformOrigin`.
   Reason: setState on mousemove re-rendered whole sections (hundreds of motion spans / huge images) and caused jank.
3. **Never put CSS `transition-all` (or `hover:scale-*`) on an element whose transform Framer Motion animates.**
   The CSS transition fights Framer's per-frame updates (rubbery, laggy motion), and Framer's inline transform
   overrides Tailwind hover scale. Use Framer variants (`whileHover`) for scale, and narrow CSS transitions to
   `transition-shadow`, `transition-colors`, `transition-[border-color,box-shadow]`, etc.
   (A `motion.button` with `whileHover="hover"` that has no `hover` variant of its own is fine with CSS scale,
   since Framer only animates its children.)
4. **Full-screen sections use `h-svh`/`min-h-svh`** (not `h-screen`) so mobile browser bars don't hide content.
   Header has `min-h-[600px]`, Services `min-h-[560px]`.
5. **Fixed overlays go through `createPortal(..., document.body)`** to escape the section z-index stacking
   contexts. Services gates the portal on `isInView` (false during SSR/hydration) so `document` is only touched on the client.
6. **Don't block vertical page scrolling on mobile.** No `touch-pan-x` on large swipe areas (Services slider
   used to trap vertical scrolling). Framer `drag="x"` already sets `touch-action: pan-y` correctly.
7. **Reduced motion** is respected globally via `MotionConfig reducedMotion="user"` + CSS media query.
8. **First-reveal vs. interaction timing:** long staggered entrance delays are for the first reveal only.
   BookProperty uses `tabSwitched` state and `d(s)` helper (`s * 0.15` after the first tab click) and a short
   0.25s exit, so tab switches feel instant.
9. **Responsive layouts:** avoid fixed pixel widths that sum past the viewport. BookProperty content is
   `grid grid-cols-1 xl:grid-cols-2` with `min-w-0` children; Catalog desktop uses fluid widths
   (`w-[55%] xl:w-[626px]`, `gap-12 xl:gap-[96px]`, heading `clamp(44px, 4.4vw, 64px)`).

## Work done in the 2026-12-21 session (uncommitted at time of writing)

The user asked to "make the portfolio more smooth, check all issues from every point of view including
responsiveness, and resolve them". Everything was verified in a real browser (Playwright) at 375×667,
768×1024, 1024×768 and 1440×900.

### Bugs found and fixed
- **Mobile could not scroll past Services**: the slider had `touch-pan-x` (computed `touch-action: pan-x`) on a
  full-screen element. Removed.
- **Catalog painted over Contact**: sticky Catalog (z-10) vs. Contact (no z). Contact → `z-[45]`.
- **Catalog clipped on mobile**: content 805px in a 667px `h-screen overflow-hidden` box; dots and text hidden
  under Services. Now sticky/fixed-height only at `lg`; `min-h-svh` and natural height below.
- **BookProperty overflowed horizontally** at 1024 and 1440 (fixed 362+356px columns plus flex). Rebuilt as grid.
- **Footer touched screen edges on mobile** (`px-0`). Added padding; copyright row stacks on mobile.
- **Services zoom overlay could render under later sections** (it was inside a z-20 stacking context). Portaled to body,
  plus Escape-to-close and body scroll lock.
- **Contact image URL was truncated** (`...auto=format...`). Fixed to a full Unsplash URL (verified 200).
- Global **dark-mode CSS** from the create-next-app template turned the transparent-bg sections dark. Removed.

### Smoothness / performance
- Header, Services: pointer tracking moved from React state to CSS variables (see convention 2).
- Step360: removed unused `mousePosition`/`isHoveredViewer`/`isDragging` state (re-rendered three 2400px images on every
  mouse move), plus dead code (`RollingText`, `indicatorX`, pan handlers). Removed `filter: drop-shadow` on the
  clip-pathed viewer (clipped away so never visible, but repainted every drag frame).
- Removed CSS-vs-Framer transform conflicts: Services card `motion.div`, Services zoom icon, Catalog shatter
  tiles, AboutUs "More about us" button (hover scale moved to Framer variant).
- BookProperty tab switch went from ~2s of waiting to near-instant.
- Step360 header text now animates when scrolled into view (`isSectionInView`) instead of on page load.

### Other
- Nav, mobile drawer, CTA buttons and footer Explore links now scroll to real sections (previously `alert()`s / `href="#"`).
- `aria-expanded` on menu toggle; `aria-label`s on Services arrows/dots/zoom, Step360 room buttons (`aria-pressed`),
  explorer close; Contact `<label htmlFor>`; mobile zoom trigger changed from `div` to `button`.
- Footer big wordmark changed `<h1>` → `<p aria-hidden>` (one h1 per page); copyright year is dynamic.
- Copy typos fixed: "Modern Family Home", "Greenfield", "You're", "Outdoor Space" (was "Cuedoor"), "Book now".
- Room selector active colour changed from off-brand blue `#2563eb` to brand brown `#322720`.
- Lint errors fixed (`as any` → typed). Lint: 0 errors. `tsc --noEmit` passes. `next build` succeeds.

### Brand tokens (inline, not centralized)
- Primary text/brown `#322720` (muted: `rgba(50,39,32,0.70/0.80)`), hover `#4d3c32`
- Backgrounds: hero `#FDF9F6`, about `#181818`, catalog `#C0C0C0`, book `#E7E7EA`/`#F9F9F9`, contact `#F5F2EE`, footer `#1F1F1F`
- Assets come from `https://cdn.jiro.build/EstayMart/...` (images, SVGs, mp4 videos) and Unsplash.

## Known remaining items (deliberately not done)
- 14 lint warnings, all `@next/next/no-img-element`. Switching to `next/image` needs `images.remotePatterns`
  for `cdn.jiro.build` and `images.unsplash.com` in `next.config.ts`. Worth doing for load performance.
- Catalog mounts ShatterImage in three layouts (desktop/tablet/mobile) at once, with two hidden by CSS; hidden ones still
  run Framer animations on every 6s slide change. Gate by media query if mobile perf is an issue.
- ShatterImage still uses React state on mousemove (it needs it to drive 25 spring tiles). Could be rAF-throttled.
- Footer "Resources", "Privacy Policy" and "Terms of Service" links are `href="#"` (no pages exist).
- Contact "Send Message" and BookProperty "Book now"/"View details" still use `alert()` (no backend).
- `RollingText` + variants duplicated across files; could import the Header export everywhere.
- Nothing from this session has been committed. The branch is `main` with a single "first commit".

## MCP / tooling setup
- `.mcp.json` registers the **shadcn MCP server** (`npx shadcn@latest mcp`). Claude Code needs a restart and the
  user must approve the project server.
- `components.json` contains shadcn config (Tailwind v4: `"config": ""`, css `app/globals.css`, aliases `@/components`,
  `@/lib/utils`, etc.) plus the registry:
  `"@react-bits": "https://reactbits.dev/r/{name}.json"`. Verified working via
  `npx shadcn@latest view @react-bits/SplitText-TS-TW`.
- Caution: many React Bits components depend on **GSAP**; the site uses framer-motion. Adding them introduces a
  second animation library. No `lib/utils.ts` exists yet (shadcn may create it on first add).
- Playwright MCP plugin is available and was used for visual and overflow verification.

## Scroll intro: IntroReveal (added 2026-12-22)
`IntroReveal.tsx` wraps `<Header/>` in `page.tsx`. It is adapted from a user-supplied "Wild pill hero" spec: only the reveal
was kept (no nav/footer/paper lines/icons/video). "RUDRA | DESIGN" on white with a grey hairline between the words.
**Scrolling** (not a timer) opens the line into a slit, a circle, then a pill. The pill is a `clip-path: inset(... round r)`
window onto the real hero, which then grows to full screen while the words are pushed off.
- Track `h-[260svh]` with a `sticky top-0` child, so there is 160svh of scroll. Progress comes from framer `useScroll` and
  `useMotionValueEvent`, and styles are written to refs (no React state). Opening uses 0 to 0.6 of the progress, growing
  to full screen 0.6 to 1. Keyframes and easings come from the spec and use framer's `interpolate` and `cubicBezier`.
- The type size is computed so the row fits 90% of the width (desktop) or the longest word fits `100vw - 40px` (phone,
  stacked, where the pill opens vertically). DM Sans 700 is used, not the spec's Inter, to keep one font.
- Deliberate deviations from the spec: the hairline is visible on the first screen (starts at 35%) and the word gap is
  wider (0.12em), so it reads as two words. A small "Scroll" hint fades out.
- Reduced motion: the track collapses (`motion-reduce:h-auto`), there is no clip, and the overlay is hidden.
- The nav "Home" link (`scrollIntoView` on the header) lands on the fully revealed hero (clip `none`).

## Hero: SkyDive (endless zoom), added 2026-12-21
The user supplied a spec ("AERIS Sky Homes: an endless dive through one ring of photographs") and chose to use the
dive as the **hero background only**, keeping EstayMart branding and all other sections (the AERIS UI from the spec,
with its cards, height ruler, chapters and Marcellus/Poppins fonts, was deliberately NOT built).
- 33 square photos on `images.higgs.ai` (CORS `*`), sizes via `w`/`q` only (512@72, 1024@80, 2048@78, 4096@74).
  The middle half of picture k is picture k+1, pixel for pixel, including 33 to 1 (verified: mean diff about 3/255).
- `T = k + f` (0-based), starts at 4.1 ("The Crown"). Picture k is drawn at `max(W,H) * 2^f`, k+1 and k+2 at half and
  a quarter of that, centred. Single-pass fragment shader: k+1's 3% soft edge closes to 0 as f goes 0.72 to 1, so the
  handover is invisible. Explicit mip LOD from on-screen size (bias -0.5), neighbour-clamped sharpening when
  magnified, water ripples on pictures 0, 1, 2 and 5 (off with reduced motion).
- Loading: all 33 at 512 before fade-in (hairline progress bar). 1024 for 9 ahead and 5 behind (dropped beyond 13).
  Sharp tier (4096 if canvas >1100 device px and not a phone, 2048 if >560) for current, next 3 and 1 behind, at most 3
  downloads, none while |speed| > 1.4. Large textures are uploaded in strips per frame (`UNPACK_SKIP_ROWS` on an
  ImageBitmap), pooled per size (never deleted mid-session). Better versions fade in over 0.45 s.
- Motion: drift 0.085 pics/s, eases back after pushes (rate 1.6 when faster, 0.8 when slower), max 3.2.
  **Adapted for a scrolling page:** only a *mouse* drag steers (0.008 per px, upward = in). The wheel and touch swipes
  scroll the page as normal, and keys are not captured. The render loop stops when the hero is off screen (IntersectionObserver).
- The canvas must be a **direct child of the hero container**: drag listeners, ResizeObserver and IntersectionObserver
  use `canvas.parentElement`. (A wrapper div broke dragging, because events from the hero content never reached it.)
- Cleanup deletes GL resources but must **not** call `loseContext()`: React dev Strict Mode and hot reload remount on the
  same canvas, and a lost context made the shader fail and crashed the page. It fails soft (dark bg) if WebGL2 or the shader fails.
- Verified: ready in about 1.9 s, steady 60 fps in headless (max frame 17 ms while dragging), 0 draws while off screen,
  still under reduced motion, no overflow at 375 px.
- ponytail: mipmaps use one `generateMipmap` call after the last strip instead of the spec's banded build. Split it if
  it shows up in performance traces.
- Hero text is now white (headline with soft text-shadow), logo inverted with `brightness-0 invert`, info card
  `bg-[#F7EFE9]/85`. The hero is `select-none` so dragging doesn't select text.

## React Bits components in use
- **TechText** (`components/TechText.tsx`, added with `npx shadcn@latest add @react-bits/TechText-TS-TW`, no deps).
  It draws a **single line** of text on a canvas: letters turn to dashed outlines under the cursor, can be dragged and clicked
  ("kick"), and an idle sweep animates them while in view. It scales text down to fit its box (90% of width, 66% of height),
  so the **parent must have an explicit height**, and it only suits short one-line titles. Long or multi-line headings
  become tiny on mobile, which is why Hero, AboutUs, Catalog, Step360 and Contact titles were left as normal text.
  Used in:
  - Header logo: "Rudra Design" next to the house icon, `align="left"`, `labels={false}`, in a fixed box
    `w-[150px] h-[34px] lg:w-[200px] lg:h-[46px]` marked `data-no-dive` (so dragging letters doesn't steer SkyDive).
  - Footer: `EstayMart` wordmark over the video (white, `labels={false}`, overlay raised to `bg-black/30`).
  - BookProperty: "Luxury residences" heading, `intro="metrics"`, height `h-[clamp(60px,8vw,112px)]`.
    The `<h2>` keeps an `sr-only` copy of the text and the canvas wrapper is `aria-hidden` (canvas text is invisible
    to screen readers and SEO). Do the same for any new TechText title.
- TechText is not edited after install. Keep it as the registry ships it so it can be re-pulled.
- **Crosshair** (`components/Crosshair.tsx`, `@react-bits/Crosshair-TS-TW`, no deps): page-wide cursor crosshair with
  live x/y tags. It locks bracket corners and a size readout onto `a, button, [data-crosshair-target]`.
  Mounted once in `app/page.tsx` via a small `BrandCrosshair` wrapper (normal blend, **not** `difference`; the
  inverted colours looked cool/lavender on the warm palette). The ink follows the section under the cursor:
  espresso `#322720` (opacity 0.45) on light sections and cream `#F7EFE9` (0.5) on sections marked
  **`data-crosshair-theme="dark"`**. Those are AboutUs, Services, the Services explorer overlay, Step360 and Footer.
  **Any new dark section must get that attribute.** The wrapper also re-checks on scroll (sections move under a still
  cursor), and it owns its state so colour changes re-render only the crosshair. Verified by reading canvas pixels per section.
  Catalog's native `cursor-crosshair` was removed to avoid a double crosshair.
  It is a fixed, `pointer-events-none`, `z-[10000]` canvas, so it never blocks clicks and sits above the Services
  explorer overlay. Rendering only runs while it moves (rAF until settled). On touch it shows only while dragging.
  To make any element a lock target, add `data-crosshair-target`.
  **One local edit:** `settingsRef.current = settings` moved from render into the existing post-render `useEffect`
  (React Compiler lint error "Cannot access refs during render"). Re-apply this if the component is re-pulled.

## How to verify changes (what worked)
1. The user usually already has `next dev` running on **http://localhost:3000**. Starting another dev server fails
   ("Another next dev server is already running"), so reuse port 3000. Don't kill the user's server.
2. With Playwright: for each viewport (375×667, 768×1024, 1024×768, 1440×900), `scrollIntoView` each section id,
   wait ~1.2s (2.6s for BookProperty because of its staggered entrance), then check:
   - no descendant with `getBoundingClientRect().right > clientWidth` (skip `.overflow-x-auto`, Services, Step360,
     whose overflow is intentional and clipped);
   - `document.elementFromPoint(center)` belongs to that section (catches stacking/overlap bugs);
   - before judging overflow, let entrance animations finish, because initial x-offsets look like overflow.
3. `npx eslint .`, `npx tsc --noEmit -p .`, `npx next build`.
4. Console: hot-reload produces lots of "[Fast Refresh]" noise; reload the page and check errors/warnings fresh.

## User preferences observed
- Wants things checked thoroughly ("check all the issues by yourself in all points of view"), with real verification,
  not assumptions.
- Brief requests; expects Claude to act autonomously and report results.
