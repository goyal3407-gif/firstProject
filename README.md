# UAE Contractor V13 — Platinum Edition

Static React/Vite bilingual contractor site with 66 language-specific routes (33 × EN/AR), a commercial toolkit, and a build-time HTML SEO engine. V9 separates client page entries, optimizes responsive imagery, and refines the luxury architectural design. No authentication, custom backend, database, or runtime Node server.

## V13 additions
- The existing 66 bilingual routes and V12 motion/quotation tools remain. On `/en/design-studio/` and `/ar/design-studio/`, a dependency-free Canvas perspective renderer is activated explicitly; it redraws on control or size changes, not continuously. It is schematic, not a physically rendered model or 360-degree tour.
- Save up to eight finish schemes on the device, restore or remove them, open shareable design links and export a text brief. Local storage is optional; do not put personal information in the design name.
- Indicative quantity worksheet for one rectangular room. Flat, single-layer ceiling boards and net wall paint only. Product coverage, board dimensions and allowance are user-controlled assumptions; export CSV. It is not an engineered BOQ, quote or order.
- Existing GitHub Pages workflow remains. Set GitHub Pages source to GitHub Actions, not a branch containing raw source. Do not enable indexing before actual company data and live validation.
- See QA_V13.md for scope, test results and remaining blockers.

## Run locally
Use Node.js 22.12+ and npm on a networked computer. From this directory:

```sh
npm ci
npm test
npm run dev
```
Open the URL printed by Vite. The root automatically opens English, or the explicitly saved Arabic preference. The navbar language link switches the equivalent page and stores only the language choice. Without JavaScript the root redirects to English. Remove old host-level root redirects (including cached permanent redirects) for preference-aware entry.

## Build and deploy

```sh
npm run build
npm run seo:check
npm run preview
```
The build generates HTML route entries from the registry, bundles assets with Vite, creates a temporary SSR module, and renders React into each HTML document **at build time**. The static `dist/` folder alone is deployed. The client hydrates matching pre-rendered markup using a dedicated page entry; query-driven forms and date-dependent pages mount anew when JavaScript is available; the generated main content and hyperlinks are present without JavaScript. No server process is used in production. Do not publish the source directory or `.ssr/`. Use a static host that serves directory index files and a real HTTP 404; on Cloudflare Pages select build command `npm run build`, output `dist`, Node 22. The included `_headers` and `_redirects` are Cloudflare Pages conventions; for other hosts replicate them in their supported format. Do not add a blanket SPA rewrite to index.html. Serve at the domain root, not a path subdirectory.

## Release gate: real company details first
`src/config.js` is the central source of truth. Current defaults are preview-only: liveMode=false, seoLaunch=false. Set real owner-approved company name/nameAr, site origin (HTTPS, no subpath), verified telephone/email/WhatsApp, service areas, logo, project photos and descriptions. Configure both quote and support channels. Review every English/Arabic guide and privacy page with the owner, remove preview-only imagery if real work is supplied, and ensure asset permissions. The concept images are retained from V5 and visibly labelled, not client projects. Replace `public/assets/social-card.png` with a branded sharing image if desired. Set `liveMode=true` to enable approved contact paths. Only set `seoLaunch=true` once all content, privacy, domain and contact information are approved. Invalid launch configuration fails the build. Preview pages use noindex,nofollow; preview sitemap has no indexable URLs. noindex is not privacy/access control. Do not put sensitive information on a preview site.

## SEO engine
- 25 distinct page types in English and Arabic: 9 original pages, 10 planning guides, 3 industry/property solutions, guide index, solutions index, privacy page. Add only actually delivered services.
- Clean directory routes (`/en/services/gypsum/`, `/ar/services/gypsum/`) and crawlable language switches; RTL documents, unique titles and descriptions.
- In launch mode: self-canonical URLs, reciprocal en/ar/x-default alternates, XML sitemap with language alternates, robots.txt, Open Graph and social preview, Organization or HomeAndConstructionBusiness (only if address data supplied), WebSite, WebPage/Article, Service and BreadcrumbList JSON-LD. No fake review/rating data. No fabricated city pages.
- Optional locations: add entries to `COMPANY.locations`: `slug`, `name`, `nameAr`, `description`, `descriptionAr`, `details`, `detailsAr`. Each details array must contain at least two original [heading, paragraph] pairs. Add only genuinely served cities and useful local content. Update serviceAreas to match. No automatically duplicated location landing pages.
- Existing `.html` route redirects via static hosting; a 404 page; a build-time verifier checks each rendered page for H1, language, robots, unique title, link targets, and sitemap entries. No search ranking or Lighthouse score guarantee.
- Search Console: verify real domain, submit `https://your-domain/sitemap.xml`, inspect priority URLs, run PageSpeed Insights and Rich Results Test after deployment. Set up a genuine Google Business Profile if eligible. Analytics intentionally not embedded; configure approved analytics only after consent/privacy review and update CSP. No tracking by default.
- Read Google Search Central: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics and https://developers.google.com/search/docs/appearance/structured-data/local-business.

## Quote / support
Quick enquiry or 4-step detailed brief, multi-service selection, email field, validation, privacy link, request preview, print/Save PDF, copy and configured send options. The price is not calculated automatically. EmailJS requires account/service ID, public key, quote and support template IDs, fixed recipient configured at provider, allowed website origin, provider abuse controls and quota. Do not put private keys or dynamic recipient routing in client code. Clicking Send email makes the external provider request; accepted response is not guaranteed inbox receipt. WhatsApp opens an encoded prefilled message; customer must press Send. Email draft is an optional fallback. No real send occurs in preview. No complaint tracking database or automatic customer account. Frontend validation alone cannot stop abuse; configure provider-side restrictions before launch. No files or customer PII are persisted locally by this website.

## Visual experience
V5 dark architectural homepage, separate service layouts, image concepts and gallery, paint swatches, ceiling lighting controls, gypsum assembly diagrams and area calculators retained. V6 introduces editorial guide hero/cards, in-page contents, related reading, search, property solution cards, mobile layout improvements and reduced motion. Studios are SVG illustrations, not photorealistic 3D. Guide translations need native-language/industry review before publishing. No invented certifications, price claims or client reviews.

## Verification and limitations
See QA.md. Run npm audit and production browser tests after installing dependencies. This environment could not resolve npm registry, so React 19/Vite exact production build was not executed. Temporary React 18.2 Chromium harness verified components; do not deploy the harness. No live domain, provider credentials or genuine company photos supplied. Security headers apply on compatible hosts, not automatically on every server. No full penetration test or accessibility certification.

## V7 upgrades
- Wider content canvas (up to 1680px), viewport-scale homepage hero, larger editorial type, and five new homepage sections covering the approach, property types, planning studio, work process and FAQs.
- `/en/tools/` and `/ar/tools/`: local photo colour overlay, user-entered AED material/labour estimate, schematic partition planner and material comparison. JPEG/PNG/WebP files up to 8 MB are decoded locally, never sent to a server. The overlay is manual, not AI segmentation or a calibrated paint preview.
- `/en/search/` and `/ar/search/`: bilingual full-text matching over site route titles, descriptions and guide content. Search pages intentionally remain noindex and are omitted from the launch sitemap.
- Branded quotation request print view (browser Save as PDF), not an official price quotation.
- Existing SEO launch guards, email/WhatsApp workflow and all V6 guides retained. No self-hosted runtime backend, database or authentication.
- This release does not include a photorealistic 3D engine, generative AI assistant, installable/offline PWA or automatic final pricing. Existing concept assets are illustrative and reused.

## V8 Commercial Master additions
66 route entries (33 × EN/AR). See `client-kit/01-client-setup.md` for onboarding and `QA.md` for current verification limits. New routes: design-studio (shareable SVG design, comparison slider, detailed AED estimator), catalogue (print/save PDF), site-inspection (prepare request), project-assistant (rule-based), careers (owner opt-in) and terms (owner review). Theme presets in `src/config.js` regenerate `/brand.css` at build. Optional `pwa: true` generates an install manifest and a service worker with a minimal offline fallback; disabled by default, must be tested on final HTTPS origin. `careerEnquiries: false` by default. No personal data is persisted in browser storage. Existing EmailJS delivery is an external service, no custom backend. No claim of final production build or guaranteed ranking. The original V7 source remains separate.

## V9 performance and design changes
- 66 bilingual URLs retained. `scripts/generate.mjs` generates a route-family-specific entry in `src/entries/`; `src/route-entry.js` maps each route to a component. `src/main.jsx` is a shared boot module, not a single app importing every route. `src/App.jsx` is the build-time SSR/component-harness registry. Page families are split into individual modules; the common header/footer and bilingual route data remain shared. No client router or third-party animation library is required.
- `src/images.jsx` renders explicit image dimensions, AVIF/WebP `picture` sources, responsive `sizes`, lazy secondary photos, and high priority for the above-fold hero. The old CSS-background hero is overridden. Original concept assets are retained for compatibility and labelled as concepts. `asset-report.json` lists measured file sizes. At 800px wide the hero AVIF is 25,106 bytes versus 212,384 bytes for the original 1672px WebP; these files differ in resolution/encoding, not a network-speed benchmark. At 1672px the AVIF is 92,157 bytes. Browser DPR and viewport govern chosen variants.
- `src/luxury.css`: large architectural editorial hero, image-first mobile composition, clean typography, restrained hover/press effects and focus indicators. Hero content is not hidden behind a loading animation. No extra font downloads, video autoplay, or WebGL dependency. Removed Tailwind build plugin from the active Vite config and replaced the two used utility classes locally; existing dependency entries remain in the lockfile for compatibility.
- `src/performance.js`: respects reduced-motion and data-saver/network hints; allows at most one same-origin, query-free HTML document prefetch per page on deliberate pointer or keyboard intent where supported. Browser support and network behavior vary; no guarantee of instant navigation. `public/_headers` adds asset caching suggestions for compatible Cloudflare Pages hosts; test actual response headers after deployment.
- The design studio transfers only fixed, non-personal concept selections to the quotation page. Both detailed and quick request previews include the validated design summary. No personal contact information is placed in share links or browser storage.
- `npm run build` now also generates `dist/performance-report.json`, using the Vite manifest to estimate compressed synchronous JS/CSS per route and check hero variant sizes. Use `PERF_STRICT=1 npm run build` to fail on exceeded performance budgets (or set the environment variable on the host). `npm run perf:check` reruns the budget check on an existing build. Budgets: home JS ≤100 KiB gzip, other route JS ≤160 KiB gzip, CSS ≤60 KiB gzip, 800px AVIF ≤50 KiB, 1672px AVIF ≤110 KiB. The report is not a Lighthouse test. Manifest and build-time SSR validation must be run after dependencies are installed.
- `npm test` covers dedicated entries, home dependency isolation, image bytes, prefetch guards, and all earlier regression tests. The production npm build remains unverified here. Use the final QA checklist before delivery.

## V10 bespoke UI
Full-bleed photographic hero, system serif display type, mobile overlay hero, editorial spacing, refined navigation, forms and gallery. No new font files or animation libraries. Language selection screen removed; navbar choice persists locally.

## V11 cinematic architectural update
See the final section of QA.md for audit findings, fixes and limitations. The home uses an editorial ivory/charcoal palette and interactive SVG ceiling illustration. Quick enquiry is now the default. GitHub Pages: set Settings → Pages → Source to GitHub Actions, commit the project contents at repository root on main, and verify the workflow completes and publishes dist. For an origin-root site only; repository subpath hosting needs adapted routing and asset URLs. Configure verified company details before enabling liveMode and SEO launch. Do not publish raw source files as production HTML.

## V12 changes and deployment
- Root `/` renders the English home directly (no language selector or refresh). A previously saved Arabic preference may redirect to `/ar/`; switch language in the navigation. The production prerender step fills both `/` and `/en/`; `/en/` remains the canonical English URL when launch is enabled.
- Five primary navigation items, service preselection in the quick enquiry, refined hero, architectural study with blueprint/finish and ambient brightness controls, material palette and owner-configured portfolio. All new visualizations are illustrative.
- Existing 66 bilingual routes and advanced tools retained. The root is a convenience entry, not an additional indexed page.
- Deployment: replace repository source, enable GitHub Actions under Settings > Pages, run the included Pages workflow, and inspect the published URL. This is a root-domain deployment; GitHub project-subpath hosting is not supported without base-path changes. Do not publish raw source as the finished site.
- Keep preview/noindex until genuine business details, actual photos and lead delivery have been approved.
- Existing legacy CSS is retained to avoid regressions. V12 adds a scoped design layer; complete CSS consolidation, custom local fonts, photorealistic 3D, exact production build and live audits remain pending.

## V14 Desktop Masterpiece
Desktop-only overrides in `src/desktop-masterpiece.css` start at 1100px. They retain the V13 mobile layout, add a native services disclosure, editorial widescreen hero, asymmetric service and portfolio compositions, and a more shaded desktop perspective preview. Existing tools and English-first root remain. See `QA_V14.md` for verified checks and limitations. V13 and older QA reports are historical, not evidence of new production certification.

### V14.1 responsive repair
See `QA_V14_1.md`. Footer uses categorized desktop columns and native mobile disclosures. Material comparison becomes cards at widths up to 900px; careers is hidden in discovery and excluded from indexing when disabled, while its existing URL remains valid. Redeploy the production `dist` via the existing GitHub Pages workflow.
