# V7 quality report

## Verified
- 15 automated Node tests passed, including the original 12 and the new budget, partition area and bilingual search logic.
- 54 bilingual source route entries generated. Preview indexing remains disabled; synthetic launch metadata/sitemap/schema tests passed, excluding search routes from the launch sitemap.
- Chromium component harness (React 18.2, project CSS without the exact Vite/Tailwind build) mounted all 54 routes at 1366px and 393px: one H1 per route, zero observed JS errors, broken internal route links or horizontal document overflow.
- Quick enquiry, guide search, paint swatch, local photo file selection, colour overlay, AED estimate and global search browser interactions passed.
- Desktop homepage screenshot at 1440px had document height 8140px in the harness. Additional desktop/mobile screenshots produced. Images in the harness may fall back to supplied SVG assets.

## Remaining release gates
- Exact React 19/Vite production build, SSR prerender and npm dependency audit not verified; npm packages unavailable in the working environment. Run npm ci, npm test, npm run build, npm audit on a connected computer; run Lighthouse/axe and test final hosting.
- Configure owner-approved business details, domain, photographs, email/WhatsApp destinations and EmailJS provider settings. Verify actual delivery, abuse limits, privacy text, Arabic language quality, deployed headers/redirects, 404 status and search indexing before release. No messages sent during testing.
- No measured Lighthouse score, real ranking or full penetration test. Existing SVG studios and local photo overlay are not photorealistic 3D; no PWA/offline mode or generative AI assistant added. No self-hosted runtime backend, database or authentication.
