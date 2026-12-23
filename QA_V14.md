# V14 Desktop Masterpiece — verification

## Changes
- Desktop layer activates from 1100 CSS pixels. Overlapping 12-column hero, widescreen image selection, asymmetric services/portfolio, expanded navigation, editorial typography and tool layouts. Removed the duplicate floating quote button on the desktop homepage; primary hero and header calls to action remain.
- Keyboard-operable services disclosure with three image-linked service choices and overview. Escape closes and returns focus; focus leaving the menu closes it. Mobile keeps the original services link and menu.
- On-demand Canvas perspective gains desktop-only gradients and edge definition, not a photorealistic renderer. Existing geometry and mobile flat-shaded rendering retained. No new npm dependencies.
- All 66 bilingual URLs and existing business tools retained. No database, paid API, runtime server or login introduced.

## Observed checks
- `npm run prepare:pages`: 66 bilingual pages generated; indexing disabled for preview.
- `node --test`: 32/32 pass.
- Chromium React 18.2 component harness: 66 routes at 1100, 1440, 1920, 2560 and 390 CSS px (330 render checks). No observed internal broken hrefs, horizontal overflow or page errors. Quick enquiry generation, guide search and paint swatch checks passed.
- Desktop mega menu open, Escape/focus return, outside click close and three service links tested. Perspective canvas changes with angle. Mobile menu retains original service link. Comparison against V13 at 390px: bounding rect, font size and border radius identical for ten sampled homepage elements (header, hero, headline, photo, actions, trade strip, services, experience, material and mobile contact bar). This is not a pixel-perfect all-device certification.
- English/Arabic language switch href, preference storage mock and mobile menu tested. Screenshots at 1440, 1920, 2560, 390 and Arabic 1440/390 are from the local component harness with inlined image assets; not deployed React 19 production.

## Blockers
- `npm ci --offline` failed (ENOTCACHED: vite-7.3.8.tgz). Exact production build, Lighthouse, dependency audit and production network metrics unverified. GitHub Actions workflow retained but not run here.
- Actual company identity, contacts, approved genuine portfolio, real delivery, domain/SEO configuration and live language navigation remain owner/deployment tasks.
- System fonts and inherited CSS remain. The 3D preview is stylized schematic Canvas rendering, not a physically based simulation. No true 360-degree showroom, new photographic assets, or full cinematic parallax engine. CSS-only decorative scroll motion is progressive enhancement with reduced-motion support.
