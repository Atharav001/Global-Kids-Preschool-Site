# DECISIONS.md — Global Kids Preschool Website

This is an append-only log of architectural and technical decisions, tradeoffs, and deviations.

---

## Initial Stack Summary (Stage 0)

1. **Target Platform**: WordPress classic custom theme (`gk-theme`) paired with a dedicated companion plugin (`gk-core`) on Hostinger LiteSpeed hosting.
2. **Design Language**: "Sunny, soft, and sure" (Warm, high-contrast, editorial, child-friendly yet reassuring for parents).
3. **Typography**: Fredoka (Headings) and Nunito (Body/UI) with native system fallbacks.
4. **Styles & Scripts**: Custom zero-dependency CSS bundle (`main.css`), CSS custom properties, vanilla ES6 modular JS bundle (< 15 KB gzipped), native `<dialog>` accessible lightbox, zero jQuery.
5. **Data Architecture**: Custom Post Types (`gk_programme`, `gk_teacher`, `gk_testimonial`, `gk_album`, `gk_faq`, `gk_enquiry`) and centralized `gk_settings` options schema.
6. **Local Development & Preview**: Hybrid architecture supporting both WP-CLI/Playground environments and a high-performance interactive preview server (`http://localhost:3000`) for instant live inspection without external Docker dependencies.

---

## 5 Biggest Constraints

1. **Zero-Placeholder Launch Gate**:
   Strict enforcement: No `lorem ipsum`, no `example.com`, no dummy phone numbers, no dead `#` links, and no stock-photo walls. Every fact must come from centralized Settings. Sample data must be strictly tokenized (`SAMPLE` / `_gk_sample=1`) and rejected at launch check.

2. **Strict Child Privacy & Data Minimization (DPDP Act 2023 Aligned)**:
   Online forms must NEVER collect child names, dates of birth, or photos. No child full names beside photos. No public pupil directories. Parental photo-consent toggles must gate publication of albums and testimonials.

3. **Performance & Lightweight Asset Budgets**:
   - Mobile LCP ≤ 2.5s, CLS ≤ 0.05, INP ≤ 200ms on simulated 4G / mid-range mobile.
   - Max CSS ≤ 25 KB gzipped, first-party JS ≤ 40 KB gzipped, font budget ≤ 80 KB.
   - Strict plugin count ceiling (≤ 6 plugins total in production). No heavy page builders (no Elementor/Astra bloat).

4. **Thumb-First Mobile Conversions (< 2 Taps to Contact)**:
   Every page must feature instant contact options (Book a Visit, tap-to-call, and WhatsApp). Sticky mobile action bar must be keyboard-aware and safe-area aware, never obscuring input fields.

5. **Non-Technical Admin Safeguards**:
   The school admin (`gk_school_admin` role) must be able to edit text, announce notices, update fees, add galleries, and review enquiries without having the ability to break layout or install unvetted third-party plugins.

---

## Decision: Mobile View Margins & End-to-End Zoom Responsiveness (Stage 8 Refinement)

- **Date**: 2026-10-19
- **What**: Enhanced mobile view margins, fluid card/panel padding, and end-to-end zoom fitting across all viewport sizes (320px–4K) and zoom levels (50%–300%).
- **Details**:
  1. Updated viewport meta tag to include `viewport-fit=cover` across `header.php` and preview server for safe-area edge-to-edge support on modern devices.
  2. Applied global viewport overflow containment (`overflow-x: hidden; max-width: 100vw;`) on `html` and `body`, paired with `overflow-wrap: break-word` on typography and `max-width: 100%` on buttons, media, canvas, and iframes to eliminate side-scroll.
  3. Replaced static auto-fit column minimums with `minmax(min(100%, Xpx), 1fr)` across all cards, timeline, faculty, safety, and programme grids.
  4. Converted card, form, and panel paddings to fluid clamps (`clamp(1rem, 3.5vw, ...)`) to maximize usable width on narrow devices while maintaining spacious desktop styling.
  5. Refined institutional top utility bar and sticky header for mobile view: single-line helpline + admission badge on mobile screens, responsive logo title clamp, and collision-free menu toggle.
  6. Verified momentum touch scrolling on data tables (`.table-scroll`) and flex-wrapping on footer legal links.
- **Verification**: All launch-check tests, WCAG contrast checks, and build packaging passed (CSS bundle 11.59 KB gz, budget <= 25 KB).

## Playful preschool refresh

- Replaced the formal type with self-hosted Fredoka and Nunito variable Latin subsets from Fontsource (70,904 bytes together, within the 80 KB limit). Their OFL licences travel with the theme. This removes the front-end Google Fonts request.
- Paired the existing classroom image with original sun and rainbow stickers. Only the sun floats, and only when visitors allow motion. The preview keeps its quick links and the WordPress homepage keeps the tour form.
- Used blueberry for navigation, berry for large headline accents and lighter pastels for the cards. Kept the school crest. The homepage shows its school statistics in the existing recognition section.

## Classroom photo and navigation polish

- Reduced the header to the optional announcement and main navigation. Contact details and hours are in the footer, with mobile contact actions always available outside form entry.
- Moved the analytics choice above the footer so visitors can see the full classroom image and reach the navigation on small screens. Analytics still requires acceptance.
- Switched the home page to a cream background with a crayon underline. The smiling sun responds to hover, and only section headings below the fold reveal on scroll. Kept the rainbow for inner pages.

## Homepage navigation and garden

- At the owner's request, moved programme and facility grids and the visit form off Home. Admissions, Programmes, Facilities and School visits are visible in the header. Home has a current-page marker. Replaced fixed contact controls with inline actions.
- The bee follows the selected flower and a live region announces the count. The short original pop effect from Sound loads on interaction and can be muted. The animation uses transforms and honours reduced motion. No extra library is required.

## School identity and navigation

The supplied reference sites separate the logo, main links and visit action. Use one full navigation row from 72em and one drawer below that breakpoint. The previous secondary link row duplicated the menu. Reserve Fredoka for the school identity and display text, with Nunito for navigation and reading. The teal and gold system is shared across the static export and WordPress theme.

## Classroom tour

The previous game displaced the school introduction. The three manually selected views now pair activity descriptions with existing images, with a muted-by-default sound cue and a reduced-motion alternative. Each photo is encoded once as WebP and the browser reuses it for the thumbnail. The classroom image is 116,490 bytes. WordPress uses published posts for the notice board, replacing the hardcoded preview dates.

## Interior pages and gallery

The shared page banner repeats the homepage typography and chalk drawings. Admissions has the only announcement bar, keeping the school name and navigation together on other pages. The preview gallery and About page now use local WebP images. The gallery no longer claims a named event or verified consent for these preview images. Keyboard controls and swipe gestures use the browser’s native dialog. On mobile, comparison tables pair each value with its column heading. No new runtime dependency is needed.

## Illustrated welcome

The owner requested a closer match to the supplied preschool banners. The logo and navigation now sit on white above one illustrated scene. An original elephant and red panda fly on a pencil, with a curved trail tied to the headline. The 163,090-byte transparent WebP loads first. Classroom photographs load on selection. The flight entrance plays once and respects reduced motion. Contact links remain in the closing invitation. No new plugin, font or library is needed.

## Classroom photography and sound

The owner selected Little Millennium as the navigation, type and photographic reference. Self-host Latin Poppins 400, 600 and 700 from Fontsource under the bundled OFL. They replace Nunito on the page. With Fredoka the requested fonts total 51,372 bytes, below 80 KB. The new teacher and children are AI-generated illustrative figures. Keep them distinct from actual enrolled families and staff.

The original 40-second Sound instrumental uses a mono MP3 at 56 kbps. It loops quietly, observes browser playback restrictions and remembers a pause. No runtime dependency was added. Smaller WebP activity images keep transfer costs down. The existing bee illustration follows a mouse without intercepting clicks.

## Cursor behaviour

Removed the decorative bee and its pointer listeners at the owner’s request. All pages use the browser’s standard cursor behaviour.

## Homepage programme finder

The age and care selector sits between the existing static welcome and school day sections. Playgroup appears first when available. Each choice shows one programme with a link to its details and a programme-specific WhatsApp message. Use the existing preview data and published WordPress programme records. No carousel, new assets, dependencies or child data collection are needed.

## First screen and programme comparison

The masthead and classroom scene share a small viewport so the next scroll reaches programme selection. Keep content legible when zoom or longer school copy requires more height. Use the existing Poppins font and shared type scale for the masthead and information sections. The programme list and fee enquiry reuse the finder records. Fees remain on request unless the school enables public pricing. No new assets, dependencies or data collection.

## Parent navigation and programme comparison

The two supplied viewport examples exposed excess space around the illustration. Share the first screen between the masthead, introduction, campus directions and an optional admissions strip. At 64em show the full menu under school links. The serif wordmark uses system fonts. Preserve the music control and mobile drawer.

Parents can compare timings without leaving the finder. Move the full illustrated directory to Programmes and keep the existing full comparison below it. Programme choice also sets the fee request. The preview uses existing illustrations and the theme uses programme thumbnails. No new font files, packages or artwork.

The static preview currently uses sample settings. Mark sample pages noindex as required by the staging policy. Keep private and confirmation routes out of the index independently. See PARENT_AUDIT.md for release blockers.

## Programme-specific fee enquiries

Remove the general fee selector, navigation links and fee column. Parents open a programme and expand Fee structure to request its breakdown. Existing fee page bookmarks lead to programme choices.

## Scroll motion

Use one IntersectionObserver for below-fold content. Play a short entrance only after a group enters the screen, with all content visible by default. Group panel contents and keep the first screen steady. Only numeric statistics count up, with the exact value still exposed to assistive technology. Skip effects for reduced motion and when the observer is unavailable. No new dependencies or scroll listeners.
