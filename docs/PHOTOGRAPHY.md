# One morning at school

Use natural light and one warm, consistent colour treatment. Make the first frame horizontal with room on both sides. Let people keep working. Look for the details a family will recognise on their second visit.

| File stem | Frame | Where it goes |
|---|---|---|
| morning | The open gate at drop-off, seen from a child’s height | Home opening |
| welcome | A teacher greeting a family from behind, or shoes at the door | Home introduction |
| bridge | The gap beneath a bridge a child has built | Home activity |
| teachers | An educator helping at a low table | About |
| office | The school head in the doorway | About |
| toddler | Hands pressing clay together | Programmes |
| nursery | A page turning during reading time | Programmes |
| daycare | The empty nap room before rest time | Programmes |
| rooms | Low shelves and cubbies without readable names | Facilities |
| yard | The yard in midmorning light | Facilities |
| packing | A bag, bottle and change of clothes | Parents |
| process | The approach to the office, without paperwork in view | Admissions |

Confirm school permission and written guardian consent before publishing any image of a child. Exclude names, labels, vehicle plates and personal documents. Remove location metadata. Keep originals and consent records outside the public repository. Only add files cleared for public redistribution.

For the static site, place the selected WebP exports in `wp-content/themes/gk-theme/assets/images/` using the stems above. Aim for 1680 × 1360 and at most 120 KB for the opening image. Keep faces away from the edges. Other images display at their natural ratio. In `seed/photos.json`, use each file stem as a key with an object containing `approved` set to true and `alt` describing the actual frame. Run `npm run build` and review the page on a phone and desktop. Unapproved files are excluded from the static export. The WordPress front page uses the approved featured image set by the editor.
