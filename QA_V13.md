# V13 — verification and limitations

- Based on the V12 source, with all 66 language-specific URLs retained, plus the English root. No new npm dependencies, runtime backend, authentication or database.
- `npm run prepare:pages`: 66 bilingual pages generated; preview indexing disabled.
- `npm test`: 32/32 passed, including worksheet formula, validation and board data normalization.
- Chromium React 18.2 component harness: 66 routes x 1440 and 390 px (132 renders). Observed zero internal broken links, horizontal overflow and page errors; quick enquiry, guide search and paint swatches tested.
- New tools: perspective camera-angle changes redraw canvas, saved board restore/remove and remount via mocked localStorage, CSV Blob contents and intended filename captured, invalid worksheet disables export and reset restores valid values. Mobile English and Arabic overflow checks passed. Browser policy blocked navigation to local HTTP/preview origin; actual browser storage persistence and physical download not independently certified. Text brief export was not browser-tested end-to-end.
- Browser screenshots are from the component harness, not production deployment. Canvas renderer is schematic, with projected geometry and simple shading; no photorealism, physical lighting or true panoramic/360-degree assets. Those require proper assets/renderer.
- Exact React 19/Vite production build blocked: `npm ci --offline` ENOTCACHED for vite-7.3.8.tgz. Production manifest, Lighthouse, full accessibility and security audit, hosted caching, live language navigation and lead delivery remain unverified. GitHub Actions build/deploy workflow is provided but not executed here.
- Actual company details, approved imagery, business email, WhatsApp, verified credentials/reviews, domain and SEO launch approval required. Existing legacy CSS and system fonts remain; full CSS consolidation, custom fonts and local SEO execution not completed. New styles are scoped. No paid API added.
