# UAE Contractor V7 — Ultra Signature Edition

Static React/Vite bilingual contractor website. Based on V6, with a larger architectural layout and a build-time HTML SEO engine, 54 language-specific routes (27 English + 27 Arabic), editorial design, original planning content and improved quotation UX. No authentication, owned backend, database, admin panel or runtime Node server. Node is needed only for local development/build.

## Run locally
Use Node.js 22.12+ and npm on a networked computer. From this directory:

```sh
npm ci
npm test
npm run dev
```
Open the URL printed by Vite, then choose English or Arabic. The root language selector is a plain fallback; Cloudflare Pages redirects `/` to `/en/` in production.

## Build and deploy

```sh
npm run build
npm run seo:check
npm run preview
```
The build generates HTML route entries from the registry, bundles assets with Vite, creates a temporary SSR module, and renders React into each HTML document **at build time**. The static `dist/` folder alone is deployed. The client mounts the interactive React UI when JavaScript is available; the generated main content and hyperlinks are present without JavaScript. No server process is used in production. Do not publish the source directory or `.ssr/`. Use a static host that serves directory index files and a real HTTP 404; on Cloudflare Pages select build command `npm run build`, output `dist`, Node 22. The included `_headers` and `_redirects` are Cloudflare Pages conventions; for other hosts replicate them in their supported format. Do not add a blanket SPA rewrite to index.html. Serve at the domain root, not a path subdirectory.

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
