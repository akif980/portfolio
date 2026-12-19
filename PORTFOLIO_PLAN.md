# PORTFOLIO_PLAN.md

Implementation plan for a personal software engineer portfolio. Inspired by the structure and feel of tamalsen.dev, with its own visual identity, original content, and improvements on contrast, performance, and case studies.

> Fill in every `[bracketed]` value in the **About Me** section before building. Anything left in brackets is a placeholder.

> **Animation rule:** This is an animation-heavy site. Every section, component, and page spec in this plan carries an **Animation ideas** block with concrete effects and a reduced-motion fallback. When adding or changing any spec, add or update its animation ideas too. Global strategy, tokens, and guardrails live in **Section 4A**.

---

## 1. Overview & Goals

**Audience**
- Recruiters and hiring managers who skim for role, stack, and impact within 30 seconds.
- Freelance / startup clients who want proof of delivered work and a clear way to get in touch.
- Fellow engineers who may click through to case studies and the source code.

**Goals**
1. Communicate role, specialty, and location in the first viewport.
2. Prove competence with real case studies, not just screenshots.
3. Make contact a one-click action from any section.
4. Load fast on mobile and meet WCAG 2.1 AA contrast and keyboard navigation.
5. Be easy to maintain: adding a project means adding one content file.

**Success criteria**
- Lighthouse 90+ in Performance, Accessibility, Best Practices, and SEO on desktop and mobile.
- LCP under 2.5s on a mid-range phone over 4G.
- At least 3 case-study pages live at launch.
- Contact form or email link receives a test message end to end.

---

## 2. Information Architecture

### Sitemap

```
/                       Single-page home (sections 01–05 + footer)
/projects/[slug]        Case-study page (one per project, statically generated)
/404                    Custom not-found page
/resume.pdf             Static resume download (optional)
/sitemap.xml            Generated
/robots.txt             Generated
```

### Home page section order

| # | Anchor | Nav label | Section name |
|---|--------|-----------|--------------|
| — | `#top` | `// home` | Hero (+ logo strip beneath) |
| 01 | `#about` | `// about` | Intro + stats + featured project |
| 02 | `#expertise` | `// expertise` | Expertise cards |
| 03 | `#work` | `// work` | Filterable project grid |
| 04 | `#experience` | `// experience` | Timeline |
| 05 | `#testimonials` | `// kind-words` | Testimonials |
| — | `#contact` | `// contact` | Contact + social links |
| — | footer | — | Footer |

Nav links are visually styled as code comments (`// work`) but are real `<a href="#work">` links.

---

## 3. Section-by-Section Spec

Each section lists purpose, content, desktop layout, mobile layout, components, animation, and interactions.

### 3.1 Navbar (sticky)
- **Purpose:** Persistent wayfinding and contact access.
- **Content:** Logo `[Name]._` (blinking cursor), nav links (`// home`, `// about`, `// expertise`, `// work`, `// experience`, `// contact`), a "Let's talk" button.
- **Desktop:** Logo left, links right, height 64px, transparent over hero, turns to solid `--bg-elevated` with a bottom border after 16px scroll.
- **Mobile (<768px):** Logo left, hamburger right. Opens a full-screen overlay with large links.
- **Interactions:** Active section is highlighted via IntersectionObserver. Hover shows a `//` prefix slide-in.
- **Animation:** Background and border fade in over 200ms. Logo cursor blinks at 1s step.
- **Accessibility:** `<nav aria-label="Main">`. Hamburger has `aria-expanded` and `aria-controls`. Focus trapped while overlay is open. Esc closes.

#### Animation ideas — Navbar
- **Smart hide/show:** the bar slides up when scrolling down and returns when scrolling up (`useScroll` + velocity, `snappy` spring).
- **Scroll progress bar:** a 2px `--accent` → `--accent-2` gradient line under the bar that scales with page progress.
- **Link underline draw:** `// work` draws an underline from the left on hover. The active section's underline slides between links (`layoutId`).
- **Logo cursor:** the `_` blinks, and the name types out once on first load.
- **Magnetic CTA:** the "Let's talk" button leans toward the pointer within ~80px (spring).
- **Mobile menu:** a clip-path circle expands from the hamburger, links stagger up 60ms apart, and the hamburger morphs into an X.
- **Reduced motion:** bar stays fixed, progress bar is static, menu opens with a plain fade.

### 3.2 Hero
- **Purpose:** Identity in one viewport.
- **Content:**
  - Eyebrow (mono, small): `[Location]` · `[Current role at company]`
  - Display name: `[Your Name]` (very large, bold)
  - Role line (mono): `[Software Engineer]` with a typing effect that cycles 2–3 keywords (e.g. "Frontend", "Full-stack", "Systems")
  - One-sentence pitch (max 2 lines)
  - CTAs: `View work` (primary, scrolls to `#work`), `Get in touch` (secondary, scrolls to `#contact`)
- **Background:** Full-viewport dark canvas with a slow-moving 3D-feeling field (see 3.2.1). Falls back to a static radial gradient on reduced motion or low-power devices.
- **Desktop:** Text block left-aligned, vertically centered, max width 900px. Scroll cue bottom center.
- **Mobile:** Name scales with `clamp(2.75rem, 12vw, 6rem)`. CTAs stack full-width. Background animation reduced in particle count.
- **Animation:** Name reveals line by line (translateY 100% → 0, 700ms, `--ease-out-expo`). Subtitle fades in after 300ms. CTAs fade in after 500ms.

#### 3.2.1 Background
- Option A (default): canvas-based particle grid with subtle perspective tilt that follows the pointer (max ±6°). ~120 particles desktop, ~40 mobile.
- Option B (heavier): React Three Fiber scene with a single wireframe torus or noise plane. Lazy-load with `next/dynamic` and `ssr: false`. Only pick this if the Lighthouse budget allows.
- Pause when the hero is off-screen (IntersectionObserver) and when `document.hidden`.

#### Animation ideas — Hero
- **Preloader / intro curtain:** a counter runs 0 → 100 (≤1.2s), then the curtain wipes up to reveal the hero. Plays once per session (`sessionStorage`), skippable.
- **Split-text name reveal:** characters rise out of a mask line by line, 30ms stagger (`SplitText`).
- **Gradient shimmer:** a slow light sweep crosses the name every ~6s.
- **Cursor spotlight:** a radial glow follows the pointer with lerp lag.
- **Parallax depth:** background field, grid lines, and text move at different depths on pointer move and scroll.
- **Role line:** type, hold, delete, cycle with a blinking caret, plus a brief glitch flicker on word swap.
- **Magnetic CTAs:** buttons lean toward the pointer, with a shine sweep on hover.
- **Scroll cue:** a dot travels down a line in a loop, then fades after the first scroll.
- **Scroll-out:** hero scales to 0.92, blurs, and fades (scrubbed) as About arrives.
- **Reduced motion:** static final state, no preloader, no parallax, no typing.

### 3.3 Logo Strip (social proof)
- **Purpose:** Credibility at a glance.
- **Content:** Label "Worked with / Featured in" (mono, small caps), then 6–10 logos (`[Company 1]`, `[Company 2]`, …) as monochrome SVGs.
- **Desktop:** Single row, logos at 40% opacity, 100% on hover.
- **Mobile:** Infinite horizontal marquee, speed 30s per loop, pauses on hover/focus.
- **Accessibility:** Each logo has `alt` text. Marquee duplicates content with `aria-hidden="true"` on the copy. Pauses under `prefers-reduced-motion`.

#### Animation ideas — Logo strip
- **Velocity-linked marquee:** speed increases with scroll velocity and reverses with scroll direction (`Marquee`).
- **Hover focus:** the hovered logo goes grayscale → color and lifts, neighbors dim to 40%.
- **Edge fade mask:** logos fade in and out at the strip edges.
- **Wave entrance:** logos pop in with a left-to-right stagger when the strip enters view.
- **Reduced motion:** static grid, no marquee.

### 3.4 Section 01 — About + Stats + Featured Project
- **Purpose:** Short bio, impact numbers, and one highlighted project.
- **Content:**
  - Heading: `01 / About`
  - Bio (2–3 short paragraphs, from `[Bio]`)
  - Stats row: `[5+]` Years experience · `[30+]` Projects shipped · `[10+]` Clients / teams · each with a count-up animation
  - Featured project card (right column): image, name, one-line summary, stack tags, "Read case study" link
- **Desktop:** Two columns, 55% text / 45% card. Stats below the bio in a 3-column grid.
- **Mobile:** Single column. Stats become a 2×2 grid. Card stacks below bio.
- **Animation:** Count-up runs once when 50% visible, 1.2s, `--ease-out`. Card slides up 24px and fades in.
- **Accessibility:** Count-up sets final value in the DOM so screen readers do not hear intermediate numbers (`aria-live` not used).

#### Animation ideas — About, stats, featured project
- **Scroll-scrubbed bio:** words go from 20% to 100% opacity one by one as you scroll through the paragraph.
- **Heading mask reveal:** `01 /` slides in, then the title rises from behind a mask.
- **Odometer stats:** digits roll like a counter instead of a plain count-up. Cards stagger in and draw their border.
- **Featured card:** image parallax inside its frame, 3D tilt with a moving glare (`TiltCard`), and the "Read case study" arrow slides on hover.
- **Reduced motion:** final values shown immediately, no scrub, no tilt.

### 3.5 Section 02 — Expertise
- **Purpose:** Explain 3 areas of service.
- **Content:** Heading `02 / Expertise`. Three cards from `[Expertise 1]`, `[Expertise 2]`, `[Expertise 3]`. Each card: number, icon (Lucide), title, 2-line description, 3 bullet tags.
- **Desktop:** 3 columns, equal height.
- **Mobile:** Single column, stacked.
- **Interactions:** Hover lifts card 4px and shows a gradient border using `--accent` to `--accent-2`. Keyboard focus shows the same style.
- **Animation:** Cards stagger in, 80ms apart.

#### Animation ideas — Expertise
- **3D tilt cards:** `rotateX/Y` up to ±8° following the pointer, with a moving glare (`TiltCard`).
- **Spotlight border:** a gradient border that follows the cursor (`SpotlightBorder`).
- **Icon path drawing:** SVG strokes draw in when the card enters view (`pathLength`), and the icon wiggles on hover.
- **Staggered entrance:** cards rise with a slight rotation, 80ms apart. The three tags pop in one by one on hover.
- **Reduced motion:** fade only, no tilt or wiggle.

### 3.6 Section 03 — Work (Filterable Project Grid)
- **Purpose:** Show all projects with filtering. Each card links to a case study.
- **Content:**
  - Heading `03 / Work`
  - Filter bar: `All (N)`, then one button per category with count, e.g. `Web Apps (4)`, `Dashboards (2)`, `Mobile (1)`, `Open Source (2)`
  - Grid of `ProjectCard`s
- **Filtering behavior:**
  - Filter state lives in the URL query string (`?category=web-apps`) so it is shareable and survives back navigation.
  - Filtering is client-side using the static project list. No network calls.
  - Counts are computed from data, never hard-coded.
- **Desktop:** 3-column grid, 24px gap. Featured projects (`featured: true`) span 2 columns on the first row if the grid has 4+ items.
- **Mobile:** 1 column. Filter bar scrolls horizontally with snap points.
- **Card content:** Cover image (16:10, `next/image`), category label, title, one-line summary, up to 4 stack tags, footer with "Case study →" and an external link icon if a live URL exists.
- **Card interaction:** The whole card is a link to `/projects/[slug]`. External "Live" button is a separate link inside, with `stopPropagation` avoided by using a proper nested-link-free pattern (external link is a separate button element, not nested inside the anchor).
- **Empty state:** If a filter has 0 results (should not happen but guard anyway), show a message and a "Show all" button.
- **Animation:** Cards animate layout on filter change using Framer Motion `layout` prop, 300ms.

#### Animation ideas — Work grid
- **Sliding filter pill:** the active chip's background slides between chips (`layoutId`), and the counts roll when they change.
- **Grid reflow:** `layout` animation with `AnimatePresence popLayout`, so cards scale and blur out while the rest glide into place.
- **Card hover:** cover zooms to 1.06 with inner parallax, a summary overlay slides up, and tags stagger in.
- **Cursor "View ↗" bubble:** a bubble grows over the card and follows the pointer (desktop only).
- **Shared-element transition:** clicking a card morphs its cover into the case-study hero (View Transitions API, `layoutId` fallback).
- **Row stagger:** each row reveals as it enters view. Featured cards get a slightly stronger parallax offset.
- **Reduced motion:** instant filter swaps, no zoom, no morph.

### 3.7 Section 04 — Experience (Timeline)
- **Purpose:** Career history.
- **Content:** Heading `04 / Experience`. Vertical timeline, newest first. Each item shows:
  - Dates (mono): `2023 — Present`
  - Role (bold), company (linked if public), location
  - 2–3 sentence description (achievements, not duties)
  - Tech tags
- **Desktop:** Two-column: left column date + location (sticky), right column content. A vertical 1px line with dots on the left edge.
- **Mobile:** Single column. Date appears above role. Line remains on the left.
- **Animation:** Each item fades and slides in from the left, 400ms, when 20% visible.
- **Accessibility:** Use an ordered list (`<ol>`) with `<time>` elements using ISO `datetime` attributes.

#### Animation ideas — Experience timeline
- **Scroll-drawn line:** the vertical line draws downward as you scroll (`scaleY` from `useScroll`).
- **Dot activation:** each dot fills and emits a pulse ring when the line reaches it.
- **Focus dimming:** the role at viewport center is highlighted, the others dim to 60%.
- **Item entrance:** items slide in from alternating sides, dates type in, and tech tags pop in with a stagger.
- **Reduced motion:** static line, fade only.

### 3.8 Section 05 — Testimonials
- **Purpose:** Social proof from clients or managers.
- **Content:** Heading `05 / Kind words`. 2–4 `TestimonialCard`s from `[Quote]`, `[Name]`, `[Title]`, optional `[Company]` logo.
- **Desktop:** Horizontal carousel with 2 visible cards, prev/next buttons, dot indicators.
- **Mobile:** Swipeable carousel, one card visible.
- **Interactions:** Autoplay off by default (accessibility). Keyboard arrows move between cards when carousel has focus.
- **If no testimonials are provided:** Hide the whole section and remove its nav link. Do not show an empty heading.

#### Animation ideas — Testimonials
- **Drag carousel with spring inertia:** drag to scroll, snap to the nearest card, and scale and dim cards by distance from center.
- **Quote reveal:** the large quote mark scales in, then the text reveals line by line.
- **Progress ring dots:** the active dot fills as a ring while the card is in focus (no autoplay).
- **Avatar pulse:** a soft ring pulses around the active card's avatar.
- **Reduced motion:** arrow buttons only, no drag inertia.

### 3.9 Contact
- **Purpose:** Convert visitors to conversations.
- **Content:**
  - Heading `// contact`
  - Short line: "Open to [full-time roles / freelance projects]. Usually reply within [24 hours]."
  - Primary: `mailto:[email]` large button
  - Optional contact form: name, email, message, honeypot field. Submits to Formspree or a Next.js route handler that forwards to email.
  - Social links: GitHub, LinkedIn, `[Other]`, each with an accessible name.
  - Copy-to-clipboard button for the email address with a "Copied" toast.
- **Desktop:** Two columns: left text and email, right form.
- **Mobile:** Single column; form below the email CTA.
- **Form validation:** Client-side with Zod; inline error messages linked with `aria-describedby`. Server re-validates.
- **Success/error states:** Announced via `role="status"` live region.

#### Animation ideas — Contact
- **Headline scramble:** "Let's build something" resolves from scrambled characters (`TextScramble`). The email link fills its underline on hover.
- **Floating labels:** labels float up on focus and the input border has a gradient that travels around it.
- **Submit sequence:** button morphs into a spinner, then a check mark that draws itself (`pathLength`), with a small confetti burst.
- **Copy email micro-interaction:** icon swaps with a pop and a toast slides in.
- **Social icons:** magnetic pull with a bounce-rotate on hover.
- **Ambient background:** slow-moving aurora gradient blobs behind the section.
- **Reduced motion:** static background, instant state changes.

### 3.10 Footer
- **Content:** Logo, nav links (repeat), social icons, "Back to top" button, `© {currentYear} [Your Name]` (year computed at build or render time, not hard-coded), "Built with Next.js & Tailwind" (optional).
- **Layout:** Single row desktop, stacked centered mobile.

#### Animation ideas — Footer
- **Uncover reveal:** the footer sits behind the page and is uncovered as you reach the bottom.
- **Giant name:** an oversized outlined name that fills with color or parallax-shifts on scroll.
- **Link letter roll:** hovered footer links roll their letters up and swap to the accent color.
- **Back-to-top:** an arrow button with a progress ring that fills as you scroll, then smooth-scrolls up on click.
- **Reduced motion:** static footer, instant jump to top.

### 3.11 Case Study Page — `/projects/[slug]`
- See Section 8 for the template. Layout: max-width 760px text column, full-width hero image above it, sticky table of contents on desktop (≥1200px).

#### Animation ideas — Case study page
- **Entry morph:** the cover image morphs in from the clicked card, and the title uses a split-text reveal.
- **Scroll-spy TOC:** the sticky table of contents has an indicator that slides to the active section.
- **Metric blocks:** values count up and thin progress bars draw in.
- **Screenshots:** parallax on scroll, and a lightbox that scales out from the clicked thumbnail (`layoutId`).
- **Section numbers:** scrubbed to scroll, sliding in as each section arrives.
- **Next project:** a huge "Next →" title slides in and fills on hover, with a page transition into the next case study.
- **Reduced motion:** fades only, no morph or scrub.

### 3.12 404 Page
- Large `404` in mono, sentence "This page is a comment. It doesn't render." (playful, optional), button back to home.

#### Animation ideas — 404
- **Glitch 404:** RGB-split glitch on the number every few seconds.
- **Drifting code comments:** floating `// lost`, `// not found` fragments drift behind the text.
- **Magnetic "back home" button** with a shine sweep.
- **Reduced motion:** static text.

---

## 4. Design System

### 4.1 Color Tokens (dark theme, primary)

All text/background pairs must meet WCAG AA: 4.5:1 for body text, 3:1 for large text and UI components.

| Token | Hex | Use | Contrast on `--bg` |
|-------|-----|-----|--------------------|
| `--bg` | `#0B0F1A` | Page background | — |
| `--bg-elevated` | `#121829` | Cards, navbar when scrolled | — |
| `--bg-muted` | `#1A2238` | Inputs, tags background | — |
| `--border` | `#2A3350` | Dividers, card borders | 1.6:1 (decorative only) |
| `--text` | `#E6EAF5` | Primary text | ~15:1 |
| `--text-muted` | `#A3ADC7` | Secondary text | ~8:1 |
| `--text-subtle` | `#7C86A3` | Captions, meta (use sparingly) | ~4.9:1 |
| `--accent` | `#4FD1FF` | Links, focus rings, primary CTA | ~10:1 |
| `--accent-2` | `#A78BFA` | Gradients, highlights | ~6.5:1 |
| `--success` | `#4ADE80` | Form success | ~11:1 |
| `--danger` | `#F87171` | Form errors | ~6.7:1 |

Verify all pairs with a contrast checker before finalizing. If `--text-subtle` fails on a custom surface, use `--text-muted` there.

**Light theme (BUILT — `html[data-theme="light"]`, circular-reveal toggle in the navbar):** Invert surfaces (`--bg: #F7F8FC`, `--text: #0B0F1A`), keep the same accent hues darkened by ~15% to hold contrast.

**Theming mechanism:** CSS custom properties on `:root`. Theme class toggled on `<html>`. Default is dark regardless of OS preference unless the light theme is built.

### 4.2 Typography

| Role | Font | Source | Weights | Usage |
|------|------|--------|---------|-------|
| Display | **Space Grotesk** | Google Fonts | 500, 700 | Headings, name, stats |
| Body | **Inter** | Google Fonts | 400, 500 | Paragraphs, UI text |
| Mono | **JetBrains Mono** | Google Fonts | 400, 500 | Nav comments, role line, dates, tags, code |

Load via `next/font/google` with `display: 'swap'` and `subsets: ['latin']`. Only load the weights listed.

**Type scale (fluid):**

| Token | Size (min → max) | Line height | Use |
|-------|------------------|-------------|-----|
| `--text-hero` | 2.75rem → 6rem | 1.0 | Hero name |
| `--text-h1` | 2.25rem → 3.5rem | 1.1 | Section headings |
| `--text-h2` | 1.5rem → 2rem | 1.2 | Card titles |
| `--text-h3` | 1.125rem → 1.375rem | 1.3 | Subheads |
| `--text-body` | 1rem → 1.125rem | 1.65 | Body |
| `--text-small` | 0.875rem | 1.5 | Captions, tags |
| `--text-mono` | 0.875rem | 1.5 | Labels, nav comments |

Max line length for paragraphs: 68ch.

### 4.3 Spacing Scale

Base unit 4px. Tokens: `--space-1` 4px, `--space-2` 8px, `--space-3` 12px, `--space-4` 16px, `--space-6` 24px, `--space-8` 32px, `--space-12` 48px, `--space-16` 64px, `--space-24` 96px, `--space-32` 128px.

- Section vertical padding: `--space-24` mobile, `--space-32` desktop.
- Page side gutter: 16px mobile, 24px tablet, `max-width: 1200px` centered on desktop.

### 4.4 Radii, Shadows, Borders

- Radius: `--radius-sm` 6px (tags), `--radius-md` 12px (inputs, buttons), `--radius-lg` 20px (cards), `--radius-pill` 999px (filter chips).
- Shadows (dark UI, use mostly glow instead of drop):
  - `--shadow-card`: `0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 40px -12px rgba(0,0,0,0.6)`
  - `--shadow-glow`: `0 0 0 1px rgba(79,209,255,0.4), 0 8px 32px -8px rgba(79,209,255,0.35)` (focus/hover on primary)
- Borders: 1px `--border`. Gradient borders via `background` + padding trick on hover.

### 4.5 Motion Guidelines

| Token | Value | Use |
|-------|-------|-----|
| `--dur-fast` | 150ms | Hover color, focus |
| `--dur-base` | 300ms | Card lift, filter layout |
| `--dur-slow` | 700ms | Hero reveal |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Movement |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero text reveal |

**Rules**
- Only animate `transform` and `opacity`. Never animate layout properties except via Framer Motion's `layout` on the filter grid.
- Max 3 simultaneous animated elements per viewport band to avoid noise.
- Entrance animations run once (`viewport={{ once: true }}`).
- Stagger delay: 80ms.

**Reduced motion**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```
In JS, read `useReducedMotion()` from Framer Motion and disable: hero background motion, marquee, typing effect (show final text), count-up (show final value), parallax.

### 4.5.1 Spring and stagger tokens
Use these with Framer Motion so every animation feels like part of one system. Full strategy is in **Section 4A**.

| Token | Value | Use |
|-------|-------|-----|
| `spring.snappy` | `{ stiffness: 400, damping: 30 }` | Buttons, nav, small UI |
| `spring.soft` | `{ stiffness: 170, damping: 26 }` | Cards, carousels, layout changes |
| `spring.bouncy` | `{ stiffness: 300, damping: 12 }` | Playful pops: tags, success states |
| `stagger.chars` | 0.03s | Split-text characters |
| `stagger.items` | 0.08s | Cards, tags, list items |
| `stagger.sections` | 0.12s | Large blocks in one section |
| `viewport.margin` | `-15%` | Trigger reveals slightly after entering view |

### 4.6 Iconography
- Lucide React, 20px default, 1.75 stroke. Icons decorative unless labeled; decorative icons get `aria-hidden="true"`.

### 4.7 Focus & Interaction States
- Focus ring: 2px solid `--accent`, 3px offset. Never remove outline without replacement.
- Buttons: primary = filled `--accent` with `--bg` text (contrast ~10:1); secondary = 1px border `--border`, text `--text`, hover border `--accent`.
- Touch targets: minimum 44×44px.

---

## 4A. Animation Strategy

This site is built to feel alive: almost every element enters, reacts, and exits with intent. The per-section ideas live in Section 3 under each **Animation ideas** block. This section holds the rules and global effects that tie them together.

### 4A.1 Principles
1. **Motion explains hierarchy.** The most important thing in view moves first and most. Everything else follows in a stagger.
2. **One hero moment per viewport.** Several small effects are fine, but only one large attention-grabbing animation at a time.
3. **Every element has three states:** an entrance, a hover or focus response, and an exit or scroll-out where it makes sense.
4. **Reward scrolling.** Use scroll-scrubbed effects (progress lines, text reveals, parallax) so the page feels like a guided story.
5. **Same physics everywhere.** Use the spring and stagger tokens from 4.5.1, not one-off values.
6. **Never block content.** Animations must not delay reading, clicking, or contact. Intro sequences are skippable and play once.

### 4A.2 Libraries

| Tool | Role | Notes |
|------|------|-------|
| Framer Motion (`framer-motion`) | Default for entrances, hover, layout, `AnimatePresence`, scroll-linked values | Use `LazyMotion` + `domAnimation` to keep the initial bundle small |
| Lenis | Smooth scrolling | Disabled under reduced motion; must not break anchor links or keyboard scroll |
| GSAP + ScrollTrigger | Pinned or scrubbed multi-step sequences only | Optional; lazy-load, and only add if Framer Motion can't do it cleanly |
| React Three Fiber + drei | Hero 3D scene | Lazy-loaded (`ssr: false`), skipped on low-power devices |
| View Transitions API | Route changes and shared-element morphs (card → case study) | Progressive enhancement, with a `layoutId` fallback |
| Pure CSS | Marquee, shimmer, blink, simple hovers | Cheapest option; prefer it when no JS state is needed |
| Lottie (stretch) | Small illustrated micro-animations | Only if a design needs it |

### 4A.3 Global effects
- **Smooth scrolling** (`SmoothScroll` provider around the app).
- **Page transitions:** exit fade/slide of the old page, then a staggered entrance of the new one (`PageTransition`). Case-study entries use the card-to-hero morph instead.
- **Custom cursor:** a small dot plus a lagging ring that grows over links and cards, and shows labels like "View ↗" (`CustomCursor`). Desktop with a fine pointer only.
- **Scroll progress:** a thin gradient bar at the top (`ScrollProgress`).
- **Section background shift:** background tint or accent glow changes subtly as each section becomes active.
- **Grain overlay:** a very light animated noise layer for texture (`Grain`), low opacity so contrast holds.
- **Text selection and focus:** accent-colored selection, and focus rings that animate in (keep them visible).
- **Micro-interactions:** every button has hover, press (scale 0.97), and focus states. Every link has a visible hover effect.

### 4A.4 Guardrails and budgets
- Animate `transform` and `opacity` only. Avoid animating `blur` or `box-shadow` on large areas; if needed, animate a pre-blurred layer's opacity.
- Reveals run once (`viewport={{ once: true, margin: "-15%" }}`), except scroll-scrubbed ones.
- Pause or destroy animation loops (`requestAnimationFrame`, canvas, marquee) when off-screen or when the tab is hidden.
- Use `will-change` only during an active animation, never permanently.
- Every effect has a `prefers-reduced-motion` fallback (listed in its Animation ideas block). A global kill switch lives in `lib/motion.ts`.
- Keep animation code out of the critical path: lazy-load heavy pieces (3D, GSAP, lightbox).
- Never let animation cause layout shift (reserve space, animate transforms).

### 4A.5 Device matrix

| Effect type | Desktop (fine pointer) | Touch | Low-power / save-data |
|-------------|------------------------|-------|-----------------------|
| Cursor effects, magnetic, spotlight, tilt | On | Off | Off |
| Scroll reveals, stagger | On | On | Simplified (fade only) |
| Parallax and scrubbed text | On | Reduced intensity | Off |
| Hero 3D or canvas field | Full | Low particle count | Static gradient |
| Smooth scroll (Lenis) | On | Off (use native) | Off |
| Page transitions | Full | Short fade | Instant |

Detect with `matchMedia("(pointer: fine)")`, `navigator.connection?.saveData`, and `navigator.hardwareConcurrency`.

---

## 5. Component List

All components live in `components/` and are typed with TypeScript. Server components by default; mark `"use client"` only when needed (noted below).

| Component | Type | Props | Responsibility |
|-----------|------|-------|----------------|
| `Navbar` | client | `links: NavLink[]` | Sticky nav, scroll state, mobile overlay, active section |
| `NavLink` | client | `href`, `label`, `active` | Code-comment styled link |
| `MobileMenu` | client | `open`, `onClose`, `links` | Full-screen overlay with focus trap |
| `Hero` | client | `name`, `roles: string[]`, `pitch`, `ctas` | Hero text, typing effect, CTA buttons |
| `HeroBackground` | client (dynamic) | `density: 'low' \| 'high'` | Canvas/3D background, pauses off-screen |
| `LogoMarquee` | client | `logos: Logo[]`, `label` | Infinite strip; static grid on desktop |
| `SectionHeading` | server | `index: string`, `title`, `id` | `01 / About` style heading with anchor |
| `StatsIntro` | client | `bio: string`, `stats: Stat[]` | Bio + count-up stats |
| `CountUp` | client | `to: number`, `suffix?`, `duration?` | Animates number once in view |
| `FeaturedProjectCard` | server | `project: Project` | Featured card in About section |
| `ExpertiseCard` | server | `item: Expertise` | One service card with icon and tags |
| `ProjectFilter` | client | `categories: CategoryCount[]`, `active` | Filter chips, updates URL query |
| `ProjectGrid` | client | `projects: Project[]`, `active` | Filters and lays out cards with `layout` animation |
| `ProjectCard` | server | `project: Project` | Card linking to case study |
| `TagList` | server | `tags: string[]`, `max?` | Mono pill tags |
| `ExperienceTimeline` | server | `items: Experience[]` | Ordered timeline list |
| `ExperienceItem` | server | `item: Experience` | One timeline entry |
| `TestimonialCarousel` | client | `items: Testimonial[]` | Keyboard and swipe carousel |
| `TestimonialCard` | server | `item: Testimonial` | Quote, name, title |
| `ContactSection` | server + client form | `email`, `socials`, `availability` | Contact copy and CTAs |
| `ContactForm` | client | `onSubmit` action | Validated form with honeypot |
| `CopyEmailButton` | client | `email` | Clipboard copy with status |
| `SocialLinks` | server | `links: Social[]` | Icon links with accessible names |
| `Footer` | server | `links`, `socials` | Footer; year computed at render |
| `Button` | server | `variant`, `size`, `asChild` | Shared button styles |
| `Container` | server | `as?`, `className` | Max-width wrapper and gutters |
| `ScrollCue` | client | — | Hero bottom indicator |
| `ThemeProvider` | client | `children` | Reserved for light/dark stretch |
| `CaseStudyLayout` | server | `project`, `children` | Case study shell and TOC |
| `CaseStudyHeader` | server | `project` | Title, meta, hero image |
| `CaseStudySection` | server | `title`, `children` | Consistent heading + body |
| `Metric` | server | `label`, `value` | Result metric block |
| `ImageGallery` | client | `images: ImageAsset[]` | Screenshots with lightbox (optional) |
| `Reveal` | client | `as?`, `direction?`, `delay?`, `once?` | Fade/slide-in wrapper triggered on scroll |
| `SplitText` | client | `text`, `by: "char" \| "word" \| "line"`, `stagger?` | Masked, staggered text reveal |
| `TextScramble` | client | `text`, `trigger?` | Characters resolve from random glyphs |
| `Magnetic` | client | `strength?`, `children` | Wrapper that leans toward the pointer |
| `TiltCard` | client | `max?`, `glare?`, `children` | 3D tilt with moving glare |
| `SpotlightBorder` | client | `children` | Gradient border that follows the cursor |
| `Marquee` | client | `speed?`, `velocityLinked?`, `children` | Infinite marquee, optionally tied to scroll velocity |
| `ScrollProgress` | client | `variant: "bar" \| "ring"` | Page scroll progress indicator |
| `CustomCursor` | client | `variants` | Dot and ring cursor; hidden on touch |
| `PageTransition` | client | `children` | Route enter and exit choreography |
| `SmoothScroll` | client | `children` | Lenis provider; off under reduced motion |
| `Preloader` | client | `onDone` | Intro curtain, once per session, skippable |
| `Grain` | server | — | Light noise overlay |

---

## 6. Content Model

Content lives in `content/` as typed TypeScript modules (`.ts`) so the compiler catches missing fields. Case-study long-form body uses MDX (`content/projects/[slug].mdx`) and is loaded at build time.

### 6.1 Types

```ts
// lib/types.ts

export type ProjectCategory =
  | "web-apps"
  | "dashboards"
  | "mobile"
  | "apis"
  | "open-source";

export interface Project {
  slug: string;                    // "shop-analytics"
  title: string;
  summary: string;                 // one line, <= 140 chars
  category: ProjectCategory;
  featured: boolean;
  year: number;
  role: string;                    // "Lead Frontend Engineer"
  problem: string;                 // short problem statement
  stack: string[];                 // ["Next.js", "TypeScript", "Postgres"]
  results: Metric[];               // 1–3 metrics
  cover: ImageAsset;
  screenshots?: ImageAsset[];
  liveUrl?: string;                // omit or null if private
  repoUrl?: string;
  isPrivate?: boolean;             // true = no links, show "Private client work"
  client?: string;                 // optional, only if allowed
  order: number;                   // manual sort within grid
}

export interface Metric {
  label: string;                   // "Page load time"
  value: string;                   // "-42%"
}

export interface ImageAsset {
  src: string;                     // "/images/projects/shop-analytics/cover.webp"
  alt: string;
  width: number;
  height: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;                // "Dhaka, Bangladesh (Remote)"
  start: string;                   // ISO "2023-03"
  end: string | "present";         // ISO "2024-11" or "present"
  summary: string;                 // 2–3 sentences, outcomes
  tech: string[];
}

export interface Testimonial {
  id: string;
  quote: string;                   // <= 280 chars
  name: string;
  title: string;
  company?: string;
  avatar?: ImageAsset;
  order: number;
}

export interface Expertise {
  id: string;
  title: string;
  description: string;             // 2 lines
  icon: string;                    // Lucide icon name, e.g. "layout-dashboard"
  tags: string[];                  // exactly 3
}

export interface Social {
  label: string;                   // "GitHub"
  href: string;
  icon: string;                    // Lucide icon name
}

export interface Stat {
  value: number;
  suffix?: string;                 // "+"
  label: string;                   // "Projects shipped"
}
```

### 6.2 Example Entries

```ts
// content/projects.ts
import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "shop-analytics",
    title: "Shop Analytics Dashboard",
    summary: "Real-time sales dashboard for a 200-store retail chain.",
    category: "dashboards",
    featured: true,
    year: 2025,
    role: "Lead Frontend Engineer",
    problem:
      "Store managers waited hours for daily sales reports built in spreadsheets.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
    results: [
      { label: "Report delivery", value: "Hours → 2 min" },
      { label: "Dashboard load", value: "-42%" },
    ],
    cover: {
      src: "/images/projects/shop-analytics/cover.webp",
      alt: "Sales dashboard showing revenue charts on a dark background",
      width: 1600,
      height: 1000,
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/[username]/shop-analytics",
    order: 1,
  },
];
```

```ts
// content/experience.ts
import type { Experience } from "@/lib/types";

export const experience: Experience[] = [
  {
    id: "current-company",
    role: "[Role]",
    company: "[Company]",
    companyUrl: "https://[company].com",
    location: "[Dhaka, Bangladesh (Remote)]",
    start: "[2023-03]",
    end: "present",
    summary:
      "Led migration of the core dashboard to Next.js, cutting bundle size by a third. Mentored three engineers and introduced component-level testing.",
    tech: ["React", "Next.js", "TypeScript", "Playwright"],
  },
];
```

```ts
// content/testimonials.ts
import type { Testimonial } from "@/lib/types";

export const testimonials: Testimonial[] = [
  {
    id: "jane-doe",
    quote:
      "[Name] delivered the dashboard ahead of schedule and explained every trade-off along the way.",
    name: "Jane Doe",
    title: "Head of Product",
    company: "[Client Co.]",
    order: 1,
  },
];
```

### 6.3 Content Rules
- Project `summary` and `results` must be real. No placeholder metrics at launch.
- Use "private client work" when NDA applies. Do not invent links.
- Each featured project needs a cover image at least 1600px wide, exported as WebP/AVIF.
- Experience descriptions describe outcomes, not job duties.

---

## 7. Folder Structure

```
portfolio/
├─ app/
│  ├─ layout.tsx                  # root layout, fonts, theme, Navbar, Footer
│  ├─ page.tsx                    # home: composes sections
│  ├─ not-found.tsx
│  ├─ sitemap.ts                  # generates /sitemap.xml
│  ├─ robots.ts
│  ├─ opengraph-image.tsx         # default OG image (optional)
│  ├─ projects/
│  │  └─ [slug]/
│  │     ├─ page.tsx              # case study page
│  │     └─ opengraph-image.tsx   # optional per-project OG image
│  └─ api/
│     └─ contact/route.ts         # contact form handler (if not using Formspree)
├─ components/
│  ├─ layout/
│  │  ├─ Navbar.tsx
│  │  ├─ MobileMenu.tsx
│  │  ├─ Footer.tsx
│  │  └─ Container.tsx
│  ├─ hero/
│  │  ├─ Hero.tsx
│  │  ├─ HeroBackground.tsx
│  │  └─ ScrollCue.tsx
│  ├─ sections/
│  │  ├─ LogoMarquee.tsx
│  │  ├─ StatsIntro.tsx
│  │  ├─ Expertise.tsx
│  │  ├─ Work.tsx
│  │  ├─ Experience.tsx
│  │  ├─ Testimonials.tsx
│  │  └─ Contact.tsx
│  ├─ projects/
│  │  ├─ ProjectFilter.tsx
│  │  ├─ ProjectGrid.tsx
│  │  ├─ ProjectCard.tsx
│  │  └─ FeaturedProjectCard.tsx
│  ├─ case-study/
│  │  ├─ CaseStudyLayout.tsx
│  │  ├─ CaseStudyHeader.tsx
│  │  ├─ CaseStudySection.tsx
│  │  ├─ Metric.tsx
│  │  └─ ImageGallery.tsx
│  ├─ ui/
│  │  ├─ Button.tsx
│  │  ├─ TagList.tsx
│  │  ├─ SectionHeading.tsx
│  │  ├─ CountUp.tsx
│  │  ├─ SocialLinks.tsx
│  │  └─ CopyEmailButton.tsx
│  ├─ forms/
│  │  └─ ContactForm.tsx
│  └─ motion/                     # reusable animation primitives (Section 4A)
│     ├─ Reveal.tsx
│     ├─ SplitText.tsx
│     ├─ TextScramble.tsx
│     ├─ Magnetic.tsx
│     ├─ TiltCard.tsx
│     ├─ SpotlightBorder.tsx
│     ├─ Marquee.tsx
│     ├─ ScrollProgress.tsx
│     ├─ CustomCursor.tsx
│     ├─ PageTransition.tsx
│     ├─ SmoothScroll.tsx
│     ├─ Preloader.tsx
│     └─ Grain.tsx
├─ content/
│  ├─ projects.ts
│  ├─ experience.ts
│  ├─ testimonials.ts
│  ├─ site.ts                     # name, role, email, socials, nav links, stats
│  └─ projects/                  # MDX case-study bodies
│     ├─ shop-analytics.mdx
│     └─ ...
├─ lib/
│  ├─ types.ts
│  ├─ utils.ts                   # cn(), formatters
│  ├─ motion.ts                  # shared springs, stagger, variants, global kill switch
│  ├─ reduced-motion.ts          # hook wrapper if needed
│  └─ validation.ts              # Zod schemas for contact form
├─ styles/
│  └─ globals.css                # tokens on :root, base styles, reduced-motion rules
├─ public/
│  ├─ images/
│  │  ├─ projects/[slug]/        # cover.webp, screenshot-1.webp ...
│  │  └─ logos/                  # monochrome SVG logos
│  ├─ resume.pdf
│  └─ favicon.ico, apple-touch-icon.png
├─ tests/
│  ├─ e2e/                       # Playwright: nav, filter, contact
│  └─ unit/                      # Vitest: filter logic, validation
├─ .env.example                  # FORMSPREE_ID, ANALYTICS_ID
├─ next.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json
└─ PORTFOLIO_PLAN.md
```

---

## 8. Case-Study Page Template

Every `/projects/[slug]` page uses the same structure so visitors can compare projects quickly.

| Order | Section | Content | Required |
|-------|---------|---------|----------|
| 1 | Header | Category, title, year, one-line summary, role, stack tags | Yes |
| 2 | Hero image | Cover at 16:9 or 16:10, full width | Yes |
| 3 | Results strip | 1–3 `Metric` blocks | Yes |
| 4 | Problem | What was broken or missing, and for whom | Yes |
| 5 | My role | What I owned, who I worked with, scope | Yes |
| 6 | Approach | Key decisions, trade-offs, architecture (diagram optional) | Yes |
| 7 | Tech stack | Grouped list: frontend, backend, infra, tools | Yes |
| 8 | Results | Measured outcomes, with numbers and how they were measured | Yes |
| 9 | Screenshots | 2–6 images in a gallery, each with alt text and caption | Recommended |
| 10 | Links | Live site, repo, related write-up. For private work, a note instead | Yes |
| 11 | Next/previous | Link to the next project in `order` | Yes |

**Writing rules**
- 600–1000 words total. Scannable headings, short paragraphs.
- Lead each section with the result or decision, then explain.
- Use real numbers. If a metric is not public, describe the change qualitatively.

**Technical notes**
- Generated with `generateStaticParams` from `projects.ts`.
- `generateMetadata` sets title, description, and OG image from the project.
- TOC appears as a sticky sidebar at ≥1200px and is hidden below that.

---

## 9. Performance, SEO & Accessibility

### 9.1 Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance (mobile) | ≥ 90 |
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
| Total JS on home (gzipped) | < 150KB, excluding hero background |
| Hero background JS | Lazy-loaded, < 40KB gzipped, or skipped on low-power devices |

**Techniques**
- Server components by default; minimize `"use client"` boundaries.
- `next/image` for all images with explicit `width`/`height`. Serve WebP/AVIF. Lazy-load everything below the fold; prioritize the hero/cover on the first viewport only.
- Fonts via `next/font` (self-hosted by Next). Limit weights.
- Dynamic import (`next/dynamic`) for `HeroBackground`, `ImageGallery`, and the testimonial carousel.
- Pause canvas and animations off-screen and when the tab is hidden.
- Use `content-visibility: auto` on long below-the-fold sections.
- Inline critical CSS via Tailwind's default output; no unused CSS.
- No analytics script blocking render; load with `next/script` `strategy="afterInteractive"`.

### 9.1.1 Animation Performance Budget

Heavy animation must not cost the Lighthouse targets above.

| Item | Budget |
|------|--------|
| Framer Motion in the initial bundle | ≤ 20KB gzipped (`LazyMotion` + `domAnimation`) |
| Lenis | ≤ 5KB gzipped |
| GSAP + ScrollTrigger, R3F, lightbox | Lazy-loaded, never in the initial bundle |
| Frame rate during scroll | 60fps on a mid-range Android phone; no long tasks above 50ms from animation code |
| CLS from animation | 0 (only transforms and opacity) |
| Simultaneous animated elements per viewport | ≤ 3 large effects, small micro-interactions don't count |

**Checks:** record a Performance trace while scrolling the home page, test with 4× CPU throttling, and re-run Lighthouse after each animation phase. If a budget fails, simplify that effect before shipping.

### 9.2 SEO
- Per-page `metadata` export with `title`, `description`, `openGraph`, `twitter` card.
- Title pattern: `[Your Name] — [Role]`. Case studies: `[Project] — Case study | [Your Name]`.
- JSON-LD `Person` schema on home (name, jobTitle, sameAs social links, url).
- `sitemap.ts` lists home and all case studies. `robots.ts` allows all and points to sitemap.
- Canonical URL set via `metadataBase`.
- Single `<h1>` per page (the hero name on home, the project title on case studies).
- Heading order never skips levels.

### 9.3 Accessibility (WCAG 2.1 AA)
- Color contrast verified per token table in Section 4.1. Run an automated check (axe) in CI.
- Skip-to-content link as first focusable element.
- Full keyboard navigation: nav, filter chips (`role="group"` + `aria-pressed`), carousel arrows, form fields, modal/overlay with focus trap and Esc.
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`, `<ol>` for timeline, `<time datetime>`.
- All images have meaningful `alt` or `alt=""` if decorative.
- Visible focus indicator everywhere (Section 4.7).
- Form labels always visible; errors linked with `aria-describedby`; `aria-invalid` on failing fields.
- Respect `prefers-reduced-motion` (Section 4.5).
- Minimum 16px body text; no text in images except logos with alt.
- Language attribute `<html lang="en">`.

---

## 10. Build Roadmap

Each phase lists tasks and acceptance criteria. Check items off as they pass.

### Phase 0 — Setup (Day 1)
- [ ] Create repo `portfolio`, initialize Next.js (App Router, TypeScript, Tailwind, ESLint).
- [ ] Add Framer Motion, Lucide React, Zod, clsx/tailwind-merge.
- [ ] Add Prettier and an `npm run lint` + `npm run typecheck` script.
- [ ] Configure `next/font` with Space Grotesk, Inter, JetBrains Mono.
- [ ] Define design tokens in `styles/globals.css` on `:root`.
- **Accept when:** `npm run build` passes with zero type or lint errors; empty home renders on Vercel preview.

### Phase 1 — Layout Shell (Days 2–3)
- [ ] `Container`, `Button`, `SectionHeading`, `TagList` components.
- [ ] `Navbar` with desktop links, scroll state, and active section.
- [ ] `MobileMenu` with focus trap and Esc to close.
- [ ] `Footer` with dynamic year.
- [ ] Skip link and `<main id="main">`.
- **Accept when:** Navigation works on desktop and mobile via keyboard and touch; no horizontal scroll at 360px width.

### Phase 2 — Hero & Social Proof (Days 4–5)
- [ ] `Hero` with name, typing role, pitch, CTAs.
- [ ] `HeroBackground` (option A) with pointer tilt, pause-off-screen, low-density mobile mode.
- [ ] `ScrollCue`.
- [ ] `LogoMarquee` with monochrome SVG logos and reduced-motion fallback.
- **Accept when:** Hero is fully visible above the fold on 1440×900 and 390×844; background JS loads after first paint; reduced-motion shows static background.

### Phase 3 — Content Sections (Days 6–9)
- [ ] `StatsIntro` with count-up and bio.
- [ ] `FeaturedProjectCard`.
- [ ] `Expertise` section with 3 `ExpertiseCard`s.
- [ ] `ExperienceTimeline` with all entries from `experience.ts`.
- [ ] `TestimonialCarousel` (hidden automatically if no items).
- [ ] `ContactSection` with email CTA, copy button, social links.
- **Accept when:** Every section renders from typed data with no hard-coded copy; each section has a unique anchor and matching nav link.

### Phase 4 — Project Grid & Filters (Days 10–12)
- [ ] Implement `projects.ts` with at least 4 entries (3 required for launch).
- [ ] `ProjectFilter` with counts computed from data; filter state in URL query.
- [ ] `ProjectGrid` with `layout` animation and featured span.
- [ ] `ProjectCard` linking to `/projects/[slug]`; external link as separate element.
- [ ] Unit tests for filter and count logic (Vitest).
- **Accept when:** Filter counts match the number of items; browser back/forward restores filter; deep link `/?category=dashboards#work` works.

### Phase 5 — Case Studies (Days 13–17)
- [ ] `app/projects/[slug]/page.tsx` with `generateStaticParams` and `generateMetadata`.
- [ ] `CaseStudyLayout`, `CaseStudyHeader`, `CaseStudySection`, `Metric`, `ImageGallery`.
- [ ] Write MDX bodies for 3 projects using the template in Section 8.
- [ ] Sticky TOC at ≥1200px.
- [ ] Next/previous navigation.
- **Accept when:** All 3 case studies are statically generated; each has unique title, description, and OG image; all images use `next/image`.

### Phase 6 — Contact & Forms (Days 18–19)
- [ ] `ContactForm` with Zod validation, honeypot, inline errors, live-region status.
- [ ] Wire to Formspree (or `app/api/contact/route.ts`).
- [ ] Success and error states.
- **Accept when:** A test submission arrives in the inbox; invalid input shows errors without a page reload; screen reader announces success.

### Phase 7 — Polish, Performance & Accessibility (Days 20–23)
- [ ] Reduced-motion pass across every animated component.
- [ ] Run axe; fix all serious and critical issues.
- [ ] Verify all contrast pairs against Section 4.1.
- [ ] Image audit: all WebP/AVIF, correct sizes, `priority` only on hero/cover.
- [ ] Keyboard-only walkthrough of the whole site.
- [ ] Test on Chrome, Firefox, Safari (desktop), Chrome Android, Safari iOS.
- **Accept when:** Lighthouse ≥ 90 in all four categories on mobile; axe reports zero critical/serious issues; keyboard-only walkthrough completes all tasks.

### Phase 8 — SEO & Launch Prep (Days 24–25)
- [ ] Metadata on all pages; JSON-LD `Person` on home.
- [ ] `sitemap.ts`, `robots.ts`, favicon, apple-touch-icon, default OG image.
- [ ] Resume PDF in `/public` with a visible download link.
- [ ] 404 page.
- [ ] `.env.example` documented in README.
- **Accept when:** Rich-results test parses JSON-LD; sitemap lists all routes; social share preview shows correct image and title.

### Phase 9 — Deploy (Day 26)
- [ ] Connect repo to Vercel; set production branch to `main`.
- [ ] Add environment variables in Vercel (not committed).
- [ ] Configure custom domain (`[yourdomain.com]`) and HTTPS.
- [ ] Set up redirects from `www` to apex (or the reverse).
- **Accept when:** Production URL loads over HTTPS; `www` redirects correctly; Vercel Analytics or Plausible shows a page view.

### Animation pass (runs alongside the phases above)

Each phase also ships its animations. Do not leave animation to the end.

| Phase | Animation tasks | Accept when |
|-------|-----------------|-------------|
| 0 Setup | Add `lib/motion.ts` (springs, stagger, variants, kill switch), `LazyMotion` provider, `useReducedMotion` wrapper | Tokens match Section 4.5.1; reduced-motion switch disables all motion |
| 1 Layout shell | `SmoothScroll`, `ScrollProgress`, navbar hide/show, underline draw, mobile menu clip-path, `PageTransition` | Anchor links and keyboard scroll still work; menu animates and closes with Esc |
| 2 Hero | `Preloader`, `SplitText` name, shimmer, cursor spotlight, parallax, magnetic CTAs, `Marquee` | Intro ≤ 1.2s and skippable; hero stays at 60fps; static fallback verified |
| 3 Content sections | Scrubbed bio text, odometer stats, `TiltCard` and `SpotlightBorder` on expertise, timeline line draw, testimonial drag carousel | Every section has entrance and hover states; no layout shift |
| 4 Work grid | Sliding filter pill, grid reflow, hover zoom, cursor "View" bubble | Filter change animates without jank; works with keyboard |
| 5 Case studies | Card-to-hero morph, scroll-spy TOC, metric count-ups, lightbox from thumbnail, next-project transition | Morph works with View Transitions and the `layoutId` fallback |
| 6 Contact | Floating labels, travelling border, submit → check-draw → confetti, copy-email pop, aurora background | Success state announced to screen readers as well as animated |
| 7 Polish | Reduced-motion pass, device matrix pass (Section 4A.5), performance budget check (Section 9.1.1), 404 glitch, footer uncover and back-to-top ring | All budgets pass; Lighthouse ≥ 90 with all animations on |

---

## 11. Deployment & Maintenance

### 11.1 Vercel
- Framework preset: Next.js. Build command: `next build`. Output: default.
- Every push to `main` deploys to production; every branch gets a preview URL.
- Environment variables set per environment: `FORMSPREE_ID`, `NEXT_PUBLIC_SITE_URL`, analytics ID.

### 11.2 Custom Domain
- Buy domain (`[yourdomain.com]`), point DNS to Vercel as instructed in the dashboard.
- Set `NEXT_PUBLIC_SITE_URL` to the final domain; this feeds `metadataBase` and sitemap.

### 11.3 Analytics
- Vercel Analytics (privacy-friendly, no cookie banner needed) or Plausible.
- Track: CTA clicks (`View work`, `Get in touch`), email copy, resume download, project card clicks, contact form submits. Use custom events, not personal data.

### 11.4 Adding a New Project (checklist)
1. Export cover and screenshots as WebP into `public/images/projects/[slug]/`.
2. Add an entry to `content/projects.ts` with all required fields.
3. Write `content/projects/[slug].mdx` using the Section 8 template.
4. Run `npm run build`. Confirm the page is generated and the grid count updated.
5. Push to a branch, check the preview, merge to `main`.

### 11.5 Updating Content
- Experience, testimonials, and stats live in `content/`. Edit the file, commit, deploy. No code changes needed.
- Dynamic copyright year uses the current date at render, so it never needs manual updating.

### 11.6 Maintenance Schedule
- Monthly: check dependency updates (`npm outdated`), run Lighthouse, check broken links.
- Quarterly: review case studies and metrics for accuracy; add the latest project.
- Yearly: refresh the hero role line and bio.

---

## 12. Stretch Ideas

| Idea | Effort | Notes |
|------|--------|-------|
| Dark/light theme toggle | Small | Tokens already set up; add `ThemeProvider` and a toggle in the navbar. Respect `prefers-color-scheme` on first visit. |
| Blog (MDX) | Medium | Reuse the MDX pipeline from case studies. Add `/blog` and `/blog/[slug]`. |
| Command palette (⌘K) | Medium | Use `cmdk`. Items: navigate to sections, open projects, copy email, download resume. Good fit for the developer theme. |
| Resume download | Small | Already in the Phase 8 scope. Could also generate a PDF from the experience data. |
| Live GitHub activity | Medium | Fetch recent repos at build time (ISR, revalidate daily). Avoid client-side API calls. |
| View transitions | Small | Use the View Transitions API for project card → case study image morph where supported. |
| Localization | Medium | Next.js i18n routing if you need another language for clients. |
| WebGL page transitions | Large | Shader-based wipe or distortion between routes (R3F). Needs a solid static fallback. |
| Pinned scroll storytelling | Medium | GSAP ScrollTrigger pinned section that walks through your skills or process step by step. |
| Interactive 3D hero object | Medium | A draggable low-poly object or laptop model that reacts to the pointer. |
| Lottie micro-illustrations | Small | Animated icons for expertise cards, empty states, and success messages. |
| Sound toggle | Small | Optional, off by default: subtle hover and click sounds. Must never autoplay. |
| Konami / easter egg | Small | A hidden animation triggered by a key sequence or clicking the logo cursor. |

---

## Appendix A — Deviations from the Tech Stack

The stack in the request is used as-is. Deviations, if any, must be recorded here with the reason:

- _None yet._

## Appendix B — Open Questions to Fill In

- [ ] Final name and role line
- [ ] Final list of 3–6 projects and which are private
- [ ] Testimonials available? (If not, section is hidden.)
- [ ] Logos for the social-proof strip: permission to use company logos?
- [ ] Contact method: Formspree, route handler, or email only?
- [x] Light theme in v1 or stretch? — built in v1
- [ ] Domain name
