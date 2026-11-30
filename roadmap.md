# Technical story, publication gallery, awards and Kairos
- [x] Save the six supplied images in `src/assets/` with their exact filenames and intended visual content.
- [x] Replace essay narratives with the supplied technical chapter, about and preview copy.
- [x] Fix same-page wordmark scrolling and story reset; simplify the wordmark and favicon.
- [x] Replace all serif typography with Geist and retain Geist Mono readouts.
- [x] Add award and program descriptions with featured award cards.
- [x] Build the publication sheet gallery, accessible lightbox, results and ordering.
- [x] Add Kairos first in Projects with phone screenshots and architecture diagram.
- [x] Run 40 tests, confirm a clean build, audit removed content and verify all routes at 390px.

## Follow-up fixes
- [x] Swap the k-space and MixStyle paper page images so each publication shows its own first page.
- [x] Highlight only real counts and amounts in award text; keep years, class years, name digits and ages muted.

## HUD and origins
- [x] Move the home HUD below the nav at the content's right gutter, with compact phone wrapping and no overlaps.
- [x] Add Sri Lanka at Colombo and update shared origins copy, places count, and tests.
- [x] Verify phone and desktop layouts, printable origins, 44 tests, and build.

## Hero and footer
- [x] Remove the hero stats strip and keep the hero-to-origins transition continuous.
- [x] Move stats into a shared three-column footer with page navigation, contact links and existing controls.
- [x] Run all 48 tests; confirm build OK, continuous hero transition, working footer controls and no overflow across six routes at 390px and desktop.

## Awards, image delivery and closing particles
- [x] Remove the Rice 360 award only and assign all 16 supplied verified issuer logos, retaining the four unverified fallbacks.
- [x] Convert every raster asset to CDN-hosted WebP with right-sized preview variants, intrinsic dimensions, visible-image priority, lazy routes and verified one-year immutable media caching; include hashed-asset headers for hosts supporting `_headers`.
- [x] Dissolve the final story shape into a faint sparse name backdrop through the closing, with matching lite-mode behavior.
- [x] All 53 tests and build pass; all pages checked at 390px and desktop in WebGL and reduced-motion lite mode, with no broken images or overflow. Full-scroll rendered image bytes: home 264,143 → 59,680; research 2,164,066 → 236,676 (desktop, DPR 1, excluding unopened lightboxes and packed scan data).

## Closing backdrop correction
- [x] Reuse the full opening noise target and point count at 65% opacity with a reversible scroll dissolve.
- [x] Screenshot-verified the fixed backdrop behind About, Toolkit and the full footer at 1272×868 and 390×844 in WebGL and reduced-motion lite mode; scroll reversal verified, no overflow or runtime errors, all 57 tests and build pass.
