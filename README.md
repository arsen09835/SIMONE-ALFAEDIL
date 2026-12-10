# Six homepage studies — Firenze

Six complete responsive homepage versions using the exact supplied Italian copy.

| Version | Layout | Appearance | Palette |
| --- | --- | --- | --- |
| 01 | Task 1 | Prompt 1 | Calm Light |
| 02 | Task 2 | Prompt 2 | Sanctuary Breath / Architectural Golden Hour |
| 03 | Task 1 | Prompt 2 | Calm Dark |
| 04 | Task 2 | Prompt 1 | Trustworthy |
| 05 | Task 3 | Prompt 1 | Calm Dark |
| 06 | Task 3 | Prompt 2 | Sanctuary Breath / Architectural Golden Hour |

The homepages have only the five supplied content sections. No photographs, testimonials, invented metrics, company names, or additional marketing copy were added. Blank logo and project-image containers are ready for supplied assets. Review-interface labels live outside the homepage content.

The layout coordinates are translated to responsive grid relationships and natural content heights. The three reading paths, mobile image positions, guarantee structures, and service-row layouts follow their respective Tasks. All guarantees are visible; the seven service descriptions use an accessible single-open accordion, with the first open on load.

Typefaces were read from actual Figma text layers: Inter, Raleway, Noto Sans, and Big Shoulders Display. No Arial, Instrument Sans, Newsreader, Manrope, or IBM Plex Mono was introduced. Font evidence and the supplied design briefs are in `brief/`.

## Build and verification

Run `python3 build.py`, then `python3 verify.py`. `verify.py` checks the complete homepage text against `copy.json`, section count, absence of images, seven service controls, initial accordion state, and required local assets. JavaScript syntax can be checked with `node --check dist/site.js`, `node --check dist/gallery.js`, and `node --check dist/review.js`.

The deployment uses buildless static files in `dist/`. The private comparison gallery is `/`; the desktop/mobile viewer is `/review.html?study=1`, and the six standalone versions are `/version-1/` through `/version-6/`.

## Contact destination

Set `url` in `contact.json` to the supplied contact destination and rebuild. At the user's request, all CTA buttons currently have no destination or click action. No contact form, contact details, or submission confirmation has been invented.


## Revision 2: individual art direction

The six studies now have individual art directions, applied through the whole homepage: Blue chalk, Sanctuary dossier, Night atelier, Cobalt ledger, Constructed type, and Material folio. Their original Task/Prompt pairings and complete supplied copy remain intact.

Inter Thin, read from Espacio’s Figma text layers, appears in the second and sixth desktop heroes; regular weight is used on small screens for legibility. The fifth uses G Mining’s Big Shoulders Display for its principal headings. Raleway, Noto Sans, and Inter continue the Figma-derived system elsewhere. Background planes, image mounts, line weights, and section rhythm distinguish the versions without adding imagery or content.

The responsive audit covered all six versions at 320, 390, 768, 1024, and 1440 CSS pixels. No horizontal document overflow, overflowing text, or descriptive body text below 18px was found. All hero actions are available within the first mobile screen at the tested sizes. The seven service controls support single-open, all-closed, Enter, and Space states. Mobile active markers now match the full wrapped title height; the contact strip clears the final action. Contact buttons remain unlinked.

Font subsetting reduced the combined font payload from 1,336,272 to 330,004 bytes while retaining every character in the supplied copy. The font licenses are included. Content-hashed CSS and JavaScript URLs prevent stale styles for returning reviewers.


## Current Version 5 and dedicated pages

Version 5 contains the approved Public Sans typography, four-color palette, apartment hero with neutral shade layers and shaped bottom edge, two-tier header, widened introduction, service directory, project placeholders, and WhatsApp widget. The header phone link and WhatsApp destination use +39 392 970 9615.

- Homepage — `/version-5/`
- Services — `/version-5/servizi/`
- Completed work — `/version-5/lavori-svolti/`

The Services page reuses the seven supplied service titles and descriptions. The Completed Work page retains image placeholders pending project material. The original six studies, reference briefs, images, fonts, licenses, and generated output are included in this repository.

Run `python3 build.py` and `python3 verify.py` from the repository root. Serve the complete `dist/` directory, for example with `python3 -m http.server 8000 --directory dist`. The existing homepage request-a-visit buttons retain their deferred destinations.
