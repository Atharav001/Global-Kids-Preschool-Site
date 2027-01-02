# DESIGN — Global Kids Preschool Website (v1.0)

**Save in repo as:** `docs/DESIGN.md`. Every value here is a decision. Implement as written; if you must deviate, log it in `docs/DECISIONS.md`.

---

## 1. Design intent

**"Sunny, soft, and sure."** Warm and joyful for children, calm and credible for parents. Modern and editorial with playful touches — never clip-art, never a template look.

Principles
1. **Trust first, delight second.** Real photos, real facts, clear contact. Playfulness decorates; it never replaces proof.
2. **Light on the wire.** Beauty comes from colour, type, shape and whitespace — not heavy images, libraries or animation.
3. **Thumb-first.** Mobile is the primary canvas; one-hand reachable actions.
4. **Warm, not busy.** Max 3 decorative motifs; lots of breathing room.
5. **Everything has a job.** Each section answers one parent question (see PRD §1).

**Anti-patterns (from the audit — never do):** stock-photo walls, lorem/filler, dead `#` buttons, fake ratings, five-colour rainbow, auto-playing carousels, cartoon clip-art mascots, text over busy photos without scrim, tiny grey text.

---

## 2. Design tokens

### 2.1 Colour (light theme only)
Derive/validate against the real logo: if the logo's colours clash, shift hue of tints (not the neutrals/CTA) and re-run the contrast script. Contrast **must be verified by script**; values below are starting points.

```css
:root{
  /* neutrals */
  --bg:#FFF8EC; --surface:#FFFFFF; --ink:#2B2A35; --ink-soft:#5B596A; --line:#EADFC9;
  /* brand */
  --sun:#FFC93C; --sun-hover:#F7B500; --on-sun:#2B2A35;
  --blue:#2A62D8;   /* links, focus, secondary emphasis */
  --coral:#FF6B4A;  /* illustration/badges only, not body text */
  --mint:#2FA67A; --lilac:#7C5CE0; /* illustration/icon accents only */
  /* section tints */
  --tint-sky:#E6F3FF; --tint-mint:#E3F6EA; --tint-blush:#FFE7DF;
  --tint-lilac:#EEE8FF; --tint-sun:#FFF0BF;
  /* feedback */
  --ok:#2E8B57; --err:#C0392B; --focus:#2A62D8;
}
```
Usage: page `--bg`; cards `--surface`; alternate sections between `--bg` and one tint (rotate sky → mint → blush → lilac, never two adjacent the same). Primary button = `--sun` with `--on-sun` text. Text colours: `--ink` / `--ink-soft` only. Coral/mint/lilac never carry text. Min contrast: 4.5:1 body, 3:1 large text and UI components.

### 2.2 Typography
- **Headings:** Fredoka (600). **Body/UI:** Poppins (400/600/700). Self-hosted WOFF2 subsets (Latin), `font-display: swap`, size-adjusted fallbacks (`system-ui`), 2 families max.
- If a regional language is enabled later: add the matching Noto Sans script as fallback for that `lang` only.
- Spelling: Indian/British (colour, centre, programme).

```css
:root{
  --font-head:"Fredoka",system-ui,sans-serif; --font-body:"Poppins",system-ui,sans-serif;
  --fs-xs:.8125rem; --fs-sm:.9375rem; --fs-base:1.0625rem; --fs-lg:1.25rem;
  --fs-xl:clamp(1.5rem,1.3rem + 1vw,2rem);
  --fs-2xl:clamp(1.875rem,1.5rem + 1.8vw,2.75rem);
  --fs-3xl:clamp(2.375rem,1.7rem + 3.2vw,4rem);   /* H1 */
  --lh-body:1.65; --lh-head:1.15; --measure:65ch;
}
```
H1 `--fs-3xl`, H2 `--fs-2xl`, H3 `--fs-xl`, card titles `--fs-lg`, body `--fs-base` (17px — readable for relatives), meta `--fs-sm`. Eyebrow labels: Fredoka 600, uppercase, 0.08em tracking, `--fs-xs`, in `--blue`.

### 2.3 Space, shape, depth
```css
:root{
  --s-1:.25rem; --s-2:.5rem; --s-3:.75rem; --s-4:1rem; --s-6:1.5rem;
  --s-8:2rem; --s-12:3rem; --s-16:4rem; --s-24:6rem;
  --section-y:clamp(3rem,6vw,6rem);
  --container:1200px; --container-narrow:720px; --gutter:clamp(1rem,4vw,2rem);
  --r-sm:12px; --r-md:20px; --r-lg:32px; --r-pill:999px;
  --blob:63% 37% 54% 46% / 55% 48% 52% 45%;
  --shadow-sm:0 2px 8px -2px rgba(43,42,53,.10);
  --shadow-md:0 12px 32px -14px rgba(43,42,53,.22);
  --shadow-lg:0 24px 48px -20px rgba(43,42,53,.28);
  --ease:cubic-bezier(.22,.8,.3,1); --t-fast:140ms; --t-base:240ms; --t-slow:420ms;
}
```
Breakpoints (mobile-first `min-width`): 30em · 48em · 64em · 80em.

### 2.4 `theme.json` mapping
Expose palette (names above), font families, font sizes (xs–3xl), spacing scale, `contentSize: 720px`, `wideSize: 1200px`, disable custom colours/gradients/font-sizes for the School Admin role so editors can't drift off-brand.

---

## 3. Shape language & decoration (the "aesthetic" layer)
Only these three motifs, all inline SVG/CSS, `aria-hidden`, total ≤ 6 KB:
1. **Blob masks** on hero/about photos (`border-radius: var(--blob)` or SVG clip) — everywhere else photos use `--r-md`.
2. **Wavy section dividers** (3 variants), filled with the next section's colour.
3. **Hand-drawn squiggle underline** under one key word per hero/section title, and small **sticker badges** (rotated −3° to 4°) for facts like "12+ years".
Plus tiny confetti dots/stars (≤ 6 per section, CSS only). Decoration never conveys information and never overlaps text.

Iconography: outlined, 2px stroke, rounded caps (Lucide-style subset), inlined SVG sprite, 24px, `currentColor`. Fewer than 30 icons.

Photography: warm natural light, candid, real. Ratios: hero 4:3 (mobile) / 5:4 (desktop), cards 4:3, teachers 1:1, gallery native. Rounded `--r-md`. Consistent colour grade. **Never show a child's full name with a photo.** During development use pastel abstract placeholders labelled "Photo: [description]" — the launch gate rejects them.

---

## 4. Components (every interactive one needs: default · hover · active · focus-visible · disabled · loading · error)

| Component | Spec |
|---|---|
| **Button** | Pill, min-height 48px, padding 0 1.5rem, Fredoka 600. *Primary:* `--sun` bg, `--on-sun` text, hover `--sun-hover` + lift 2px. *Secondary:* 2px `--ink` outline, transparent, hover fills `--ink` w/ white text. *Text:* underline offset 4px, `--blue`. Press: scale .98. |
| **Header** | White crest panel, navy utility row and white navigation with a gold active underline. |
| **Mobile menu** | Below 72em a single menu button opens the navigation drawer with a visit link. Escape closes it and returns focus. |
| **Contact actions** | Visit action in the hero. Call, WhatsApp and visit links near the footer. No fixed contact controls. |
| **Announcement bar** | Admissions only, dismissible and controlled in Settings. |
| **Interior title** | Teal banner with breadcrumb links, white display heading, brief lead text and a paper plane on wide screens. |
| **Section header** | Eyebrow + H2 + optional 1–2 line sub (max 55ch), left-aligned on mobile, centred on desktop. |
| **Hero** | See §6 Home. |
| **Trust strip** | 2×2 grid mobile / 4 across desktop; big Fredoka number + label; renders only items with data. |
| **Programme card** | `--surface`, `--r-md`, shadow-sm; image 4:3, tint chip with age range, title, 2-line summary, "Learn more →". Hover: lift 4px + shadow-md. Whole card is one link. |
| **USP/feature card** | Icon in tinted circle (56px), bold specific headline, 1–2 lines. |
| **Day timeline** | Mobile vertical line with dots; desktop horizontal scroll-free 5–6 steps; each: time, title, one line. |
| **Safety checklist** | Grid of icon + label + short note; check icon in `--ok`. |
| **Teacher card** | Square photo `--r-md`, name, role, qualification line. |
| **Testimonial card** | Quote in Fredoka 500 `--fs-lg`, parent name + programme; tint background; 3 max visible, others stacked (no carousel). |
| **Gallery** | CSS grid (1 column mobile, 2 tablet, 3 desktop), uniform crops in grid; native `<dialog>` lightbox with arrows, swipe, Esc, focus return, alt text announced. |
| **FAQ** | `<details>/<summary>`, 56px summary row, plus/minus icon rotates, one open allowed at a time optional. |
| **Steps** | Numbered circles (Fredoka) joined by dashed line; 4 steps. |
| **Fee card** (if shown) | Programme name, ₹ amount + period, inclusions list; no "most popular" gimmicks. |
| **CTA band** | `--tint-sun` or `--ink` bg; headline, 2 buttons. |
| **Form** | Labels above fields (never placeholder-only), 52px inputs, `--r-sm`, 2px `--line` border, focus 3px `--focus` ring + offset; errors: `--err` text + icon + `aria-describedby`; consent checkbox 24px with full-row hit area; submit full-width on mobile. |
| **Consent banner** | Bottom card, 2 equal buttons (Accept / Decline), no dark patterns, link to policy; doesn't block content. |
| **Footer** | `--ink` bg, white text (verify contrast); 4 columns desktop → stacked mobile; wave divider on top. |
| **Breadcrumbs** | `--fs-sm`, chevron separators, current page not linked. |
| **404 / Thank-you** | Friendly illustration (SVG), clear next actions. |

---

## 5. Motion
- Reveal-on-scroll: fade + translateY(12px → 0), 420ms `--ease`, once, via IntersectionObserver, **disabled under `prefers-reduced-motion`**.
- Hover: cards lift 4px; buttons lift 2px; links underline grow.
- Group text and actions within each panel. On wide grids offset neighbouring entries by 45–90ms. Photos settle from 98% scale. Keep the initial viewport, navigation and focused controls steady.
- Count numeric school statistics once over 800ms. Preserve final values for screen readers and reserve their layout space. Ratios, schedules, ages, dates, contact information and other operational numbers stay static.
- A short, user-triggered photo transition follows each scene selection. Respect reduced motion.
- Page transitions: none. No parallax. No autoplay video. No scroll-jacking.
- Never animate layout properties; use `transform/opacity` only.

---

## 6. Sitemap, slugs & page specs

Fixed slugs (do not rename): `/` · `/about/` · `/programmes/` (+ `/programmes/{slug}/`) · `/our-approach/` · `/facilities-safety/` · `/admissions/` · `/gallery/` (+ `/gallery/{album}/`) · `/news/` · `/reviews/` · `/parent-corner/` · `/contact/` · `/thank-you/` · `/privacy-policy/` · `/terms/` · `/photo-child-safety-policy/`

Primary navigation groups school information under About, Programmes, Admissions, Facilities and Parents, with direct Home and Contact links. Programme choices, safety details and admissions steps have dedicated pages.

### Home
1. The masthead and full-width classroom scene fill one small viewport. Overlay the school introduction and visit action. Reserve the bottom strip for the enabled admissions notice and admissions link. Link the address to directions at the lower right. Allow extra height for zoom or long content.
2. Start Choose your programme immediately below the scene. Include a collapsible comparison and a Compare all programmes link to the directory. Keep fees out of the finder and comparison.
3. Classroom, reading and outdoor activities follow without a carousel.
4. The school introduction links to the principal’s message. Notices, events and school figures depend on available content. The static preview also shows the school’s approach and parent feedback from the sample material.
5. The visit invitation, privacy choices and footer finish the page.

### Programmes index / detail
The index opens with We are pioneers in. Each coloured panel combines age and ratio on a white ribbon, an activity description, a detail link and an optional image. Follow with the comparison table. Place the fee breakdown and enquiry inside a collapsed Fee structure disclosure on each programme detail page. On narrow screens, each row stacks into labelled values. Without JavaScript, tables scroll horizontally. Detail: hero (title, age chip, photo), at-a-glance row (age · timing · ratio), "What your child will do" (3–5 cards), sample schedule, gallery, related FAQs, CTA band.

### About
Story (editorial two-column, blob photo), founder note, values (3 cards), team grid, CTA.

### Our Approach
Philosophy lead, six learning-area cards (icon + plain-language outcome), "how we share progress", day timeline, CTA.

### Facilities & Safety
Intro promise (specific), checklist grid with photos, pickup & emergency process (steps), hygiene/food/transport blocks (only those that exist), CTA.

### Admissions
At-a-glance (age cut-off, timings), 4 steps, documents checklist, fees (show/on-request), brochure, FAQ accordion by topic, **visit form** (anchor `#visit`), WhatsApp alt.

### Gallery / Album
Album grid with cover, title, date; album page with grid + lightbox. Only consented albums.

### News, Reviews, Parent Corner
News: card list (3 cols) + single post (narrow column). Reviews: testimonial list + Google CTA. Parent Corner: lock icon intro, password form, file list grouped (Circulars · Calendar · Menu · Forms), "Questions? WhatsApp us".

### Contact
Two columns desktop: contact card (call, WhatsApp, email, address, hours, parking note) + form; map facade below with "Open in Google Maps".

---

## 7. Responsive rules
- 360px is the design floor; no horizontal scroll ever.
- Grids use `repeat(auto-fit, minmax(260px,1fr))` (cards) — no fixed column counts below 48em.
- Container padding `--gutter`; text blocks capped at `--measure`.
- Touch targets ≥ 44px; spacing between tappables ≥ 8px.
- Tables (comparison) become stacked cards below 48em.
- Keep contact buttons in the document flow at all widths.

## 8. Accessibility specifics
Skip link first focusable; landmarks (`header/nav/main/footer`); one H1; heading order; visible 3px focus ring with 2px offset on every focusable; forms: label+`for`, `aria-describedby` for errors, `aria-live=polite` status region; lightbox & mobile menu trap focus and restore it; decorative SVG `aria-hidden`; informative images have real alt; no information by colour alone; link text meaningful ("Read about our Nursery programme", not "Click here"); `prefers-reduced-motion` honoured; zoom to 200% without loss.

## 9. Copy & microcopy guide
Voice: warm, plain, specific, reassuring — like a trusted teacher talking to a parent. Short sentences; "your child"; numbers over adjectives; no superlatives ("best", "No.1") and no unverifiable claims. Examples — CTAs: *Book a school visit · Chat on WhatsApp · Call us · See our programmes · Download brochure*. Form success: "Thank you, {first name}. We'll call you within one working day to confirm your visit." (only if the school confirms that promise). Errors: "Please enter a 10-digit mobile number." Every factual sentence goes into `seed/COPY_REVIEW.md` for client approval.

## 10. Design QA checklist
- [ ] Contrast script passes for every text/background pair
- [ ] Only 2 font families, ≤ 4 font files, no layout shift on font swap
- [ ] No more than 3 decorative motifs; none overlap text
- [ ] Section background rhythm follows §6 order; no adjacent identical tints
- [ ] Every component shows all states
- [ ] 360 / 390 / 768 / 1024 / 1440 screenshots reviewed for clipping, tap size, spacing
- [ ] Contact controls scroll with the page
- [ ] Reduced-motion mode verified
- [ ] No stock photos, no placeholders, no dead links

## 11. Homepage and navigation

The header uses navy, white and gold. At 64em the desktop menu replaces the mobile drawer. Keep the crest and school name together. Poppins is the primary reading and navigation family. Use the local Georgia serif stack for the school name with a spaced uppercase Preschool line. Use semibold Poppins for homepage section headings. Reserve Fredoka for the welcome headline on Home. Homepage text steps are at least 15% apart, starting at 12, 14, 16.5, 20 and 24 CSS pixels.

Set the green classroom board (#164A41) against warm paper (#FBF8EF). Place the teacher and children beside the invitation on wide displays and beneath it on phones. Keep the programme finder next in document order.

The music button stays in the header on every page. Attempt playback at low volume and retry on interaction if required. Remember an explicit pause. Keep the visit form on Admissions and contact actions near the footer.
