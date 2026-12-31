# Global Kids Preschool design review

The first screen should help a parent recognise the school, see a real activity and find the way to arrange a visit. The supplied examples use clear separation between school identity and navigation, a broad colour field and a single photographic or illustrated story.

## Review plan

1. **Identity and navigation** — Give the crest and school name a dedicated area. Show the full navigation or a single menu control according to available space. Use Nunito for navigation and reading, Fredoka for the wordmark and headings. Check dropdowns, Escape, focus return and the change between layouts.
2. **Homepage** — Replace the flower game with a parent-controlled classroom tour using the existing project images. Use the full first screen for the school introduction, contact options and activity previews. Keep sound optional. Preserve the original page destinations and the visit form on Admissions.
3. **Interior pages** — Apply the same hierarchy to banners, school information, programme comparisons, steps, notices, gallery, contact forms and footer. Remove external image dependencies. Check the static export and the theme package.
4. **Verification** — Review all 34 preview routes plus the error page at 360, 390, 768, 1024, 1184 and 1440 CSS pixels. Exercise keyboard navigation, the tour and reduced motion. Run lint, build, contrast and project checks.

The school settings, descriptions and existing images are preview material. The school still needs to confirm facts and photo permissions before launch.

## Review results

- The local preview returned the expected responses across 34 routes and the 404 page at all six planned widths. Browser checks found one primary heading per page, no failed eagerly loaded images, no JavaScript errors and no clipped headings or visible navigation links.
- The internal link check resolved 68 distinct page and fragment destinations. Chrome checks covered menu focus, Escape, the tour, optional sound controls, reduced motion, gallery navigation and focus return, all four mobile comparison tables and both visit anchors.
- Lint, build, contrast checks and the project tests passed. Compressed CSS measured 12.51 KB and JavaScript 4.96 KB. The build exported 34 pages and packaged the WordPress theme and plugin.
- All 27 theme PHP files passed a syntax parser. Browser checks used the Node preview. WordPress runtime testing, delivery of actual enquiries and final approval of content and photographs remain separate launch checks.

## Illustrated homepage revision

The original oval picture and thumbnail strip gave equal emphasis to several choices. The revised design leads with one scene, the configured announcement and a visit button. The tour opens from the text link or arrows and returns to the illustration after Outdoor play. Small screens stack the headline above the artwork.

The illustration brief called for a joyful sky-blue baby elephant in aviator goggles and a waving red panda riding a giant yellow pencil. A transparent background keeps the characters separate from the responsive landscape and the editable text.

## Current homepage

The latest revision replaces the illustrated slideshow with a single classroom banner, followed by three activities in reading order. The blue navigation bar carries the school name, uppercase links and a play or pause button. Both the teacher image and the instrumental were made for this project. The bee is decorative and honours reduced motion. The admissions notice comes from the configured school announcement. The previous tour checks above apply to the earlier revision.
