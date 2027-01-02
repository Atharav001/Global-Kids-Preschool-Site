# Global Kids Preschool | Parent experience audit

**Recommendation — keep this as a preview until the school can receive enquiries, verify its information and protect family resources.**

A parent can now see the type of care offered and the locality, compare schedules, and reach a visit request quickly. The most serious gap comes after that click. A parent can leave believing the office received a message that the application discarded.

## What changed in this review

- The crest and formal school name share a white panel beside the main menu and a row for location, fees and visits. On smaller screens one menu replaces the desktop links.
- The first screen identifies preschool and daycare, describes classroom activity and links the address to directions. The admissions notice has its own strip above Choose your programme.
- Home offers a compact comparison of all five groups. The fee selector follows the selected age or care option. Compare all programmes opens the illustrated directory with a detailed table below. No swipe is required.
- Sample previews now request no indexing. This does not restrict access.

## Release blockers

| Parent need | Evidence | Required action and acceptance test |
| --- | --- | --- |
| Know that a visit request arrived | Both `api/submit-enquiry.js` and the local POST handler in `server/server.js` generate a reference and redirect without persisting or delivering the request. The static confirmation page is generated at build time. | Admissions and engineering should connect an approved inbox and durable enquiry store. Until then disable submission or label it as a demonstration. Test two controlled requests. Each must be retrievable by its own matching reference. Simulate delivery failure, check recovery, and show a clear error on storage failure. |
| Reach the real school | The preview loads `seed/settings.sample.json` with its sample flag set. Directions, messaging, contact details, ratings, dates and operating hours rely on unapproved data. The current test validates formatting even for sample input. | The school office should approve the actual record, verify the entrance pin and test each contact route. Engineering should make the production build reject sample records. Leave noindex in place until the release checks pass. |
| Trust claims about staff and care | Staff qualifications, safety certification, awards, testimonials and rating counts appear as facts. The same three scenes illustrate multiple activities and the gallery. | Obtain a signed-off staff list, evidence for each claim and publication consent. Remove anything unverified. Show genuine school rooms, the gate, learning materials and staff with permission. Keep illustrations distinct from campus photographs. |
| Access family resources privately | An anonymous visit to Parent Corner returns 200 and shows resource listings despite the passcode language. The three Open actions lead to public calendar or download pages. No private file access was tested. | Keep private materials offline until access checks cover the page and underlying files. Test signed-out, authorised and revoked access directly. If these are public resources, remove the passcode claim and list only public items. |

## Page-by-page improvement plan

**Priority 1** covers decisions families make before visiting. **Priority 2** improves consistency, navigation and ongoing use. Paths refer to the static preview. The release blockers above take precedence.

| Pages | Priority | Parent question and recommended change |
| --- | --- | --- |
| `/` | 1 | What happens during a first visit? The phone layout has about 7,660 px of main content at 360 px wide. Put a short visit outline near the finder. Reduce repeated events, statistics and endorsements. Offer sound on explicit play for parents browsing in quiet places. |
| `/about/`, `/vision-mission/`, `/principals-message/` | 2 | What will my child's first week be like? Replace repeated philosophy with one settling-in example and a named contact. Link the head's message from that example. |
| `/faculty/`, `/awards/`, `/reviews/` | 1 | Who will care for my child? Connect teachers to age groups, clarify supervision during breaks and link approved credentials and reviews to their sources. |
| `/programmes/`, `/programmes/toddler-playgroup/` | 1 | Which option fits a two-year-old? The age bands overlap. Explain how intake and readiness affect placement and link to eligibility. Keep direct anchors for the two groups. |
| `/programmes/nursery/`, `/programmes/kindergarten/`, `/our-approach/` | 2 | How do activities change with age? Show one progression from a story or counting game to an independent task and distinguish the two kindergarten years. |
| `/programmes/daycare/` | 1 | Can I collect my child after work? Listed care ends at 6.30 pm while the example mentions departure at 5.30. Confirm pickup windows, meals, naps and after-school arrangements. |
| `/admissions/`, `/admissions/process/`, `/admissions/documents/` | 1 | What do I need for a tour? Combine duplicate steps and separate visit requirements from enrolment documents. Distinguish a visit request from an appointment confirmed by staff. |
| `/admissions/eligibility/`, `/admissions/faqs/` | 1 | Does the cutoff apply to daycare? Publish one approved cutoff with applicable groups. Keep it consistent with the finder without asking for a date of birth. |
| `/admissions/fees/` | 1 | What will I actually pay? All amounts are on request. Remove the unverified promises about included insurance, snacks and charges. Provide an approved breakdown of recurring, one-off and optional costs or clearly explain how to request it. |
| `/facilities-safety/`, `/safety/`, `/photo-child-safety-policy/` | 1 | Who can collect my child and what happens in an emergency? Keep one operational safety guide and link from facilities. Explain pickup authorisation, incident notification and photo withdrawal using approved procedures. |
| `/gallery/`, `/events/`, `/school-calendar/` | 2 | Is this current? Label approved images by room or activity. Publish dated events from one calendar and move past events out of Upcoming automatically. |
| `/news/`, `/parents/`, `/circulars/` | 2 | Where is the latest notice? News and Parents have identical main text. Make Parents a hub linking to notices, calendar and family resources. Publish each notice once with its audience, deadline and next step. |
| `/downloads/`, `/parent-corner/` | 1 | Can I get the document now? All four Downloads items say Request. Label the page as document requests or provide approved files with format, date and size. |
| `/contact/`, `/thank-you/` | 1 | How do I follow up? Publish verified visiting hours and arrival instructions. Show success only for a stored request. Direct visits to the confirmation URL should never claim receipt. |
| `/privacy-policy/`, `/terms/` | 1 | What happens to my data? Have the responsible school representative review the actual collection, retention, deletion and messaging practices before publishing compliance claims. |
| Missing-page response | 2 | How do I recover? Preserve the 404 status. Keep Home, Programmes and Contact easy to reach after an outdated link. |

## Verification and limits

- Local Chrome review of 34 routes plus a missing path at widths of 360, 1037 and 1440 CSS pixels. Each route returned 200 and the missing path returned 404. Checked 76 distinct internal path and fragment combinations against the route inventory and rendered IDs. No unresolved targets, missing image alt attributes, uncaught page errors or unexpected right-edge overflow in the inspected content.
- All pages had one H1 and distinct titles. All shared one description. Write individual descriptions and verify the production domain, canonical links and structured data before indexing. The static exporter can use a deployment hostname instead of the public hostname.
- Checked the first screen at 17 viewport sizes from 320 to 1920 px wide, including 415 × 908 and 1037 × 909. At default text size, the programme finder started at the viewport boundary. Tested all five options by keyboard, fee-message targets, programme anchors, inline comparison, the mobile menu, desktop dropdown and navigation with JavaScript disabled.
- These are browser measurements and source review. No live enquiries or external messages were sent. No parent interviews, production mail tests, authenticated WordPress run, assistive technology review, real-device performance measurements or legal review were performed. A passing build alone cannot establish launch readiness.

## Next verification with parents

Ask prospective families to find a suitable group for a two-year-old, check late pickup, request a complete fee breakdown and arrange a visit. Ask an enrolled family to find the next closure and a circular. Record where each person hesitates, whether they can finish unaided and what they expect the school to do next. Use synthetic contact details in a controlled test system.
