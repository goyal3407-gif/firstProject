# Abdul Halim Technical Services — V16 SEO Growth Edition

## Read first
This is the branded V15 source updated for SEO, not a deployed or certified production build. 44 routes × 2 languages = 88 localized HTML source pages (plus English root and 404). No video was added. Existing planning tools are retained. The supplied licence copy expired on 14 December 2026; renewal, business scope, service area, contacts, rights to publish photographs and actual project attribution need owner approval. Do not remove preview protection until verified. No rankings or keyword volume are guaranteed.

## Implementation and evidence
- 11 added service page pairs: wallpaper, tiling, carpentry/wood flooring, plumbing/sanitary, AC/ventilation, electrical fittings, electromechanical, plaster, decorative/spray painting, building maintenance and waterproofing. Three existing core services retained; 14 dedicated service categories total. Additional services require owner confirmation before launch. New pages have unique bilingual copy, practical quotation requirements, reciprocal route mapping and quotation preselection. Full browser verification remains pending.
- 11 client photographs optimized as WebP; AVIF/WebP hero variants regenerated from actual photographs. No generative completion of unfinished work is presented as proof. Hero 800px AVIF ~15.8 KB, 1672px ~50.3 KB. Portfolio includes two case-study starters; project scope, location, dates and rights are not known. No video or video structured data. Logo is a close SVG redraw of supplied house/wrench, not a certified exact brand master. All three supplied telephone numbers and email are displayed; WhatsApp remains blank until confirmed. The proposed office address and other emirates were removed rather than invented.
- Metadata generator: unique localized titles, descriptions, robots, canonical and reciprocal hreflang/x-default at launch, Open Graph, Organization/Service/Breadcrumb JSON-LD, HomeAndConstructionBusiness only after accurate street address is configured; image sitemap entries for portfolio photos at launch. No review, ratings or invented credentials. Preview sitemap deliberately empty, all generated pages noindex. Noindex is not a privacy/access-control mechanism.
- Search Console verification token support: `src/config.js` -> `searchConsoleVerification`. Weekly GitHub Actions source SEO check and build, no deployment. Workflow must be committed/enabled in the owner's GitHub repository before it runs; not active here. No actual Google Search Console API data or real-user performance measurement.
- Source metadata health check: `node scripts/seo-health.mjs` verifies 88 unique titles, language/dir, descriptions, indexing flags and configured image files. Unit tests 40/40 (see `qa/V16-unit-tests.txt`). New browser layout/interaction tests, accessibility audit, production bundling, Lighthouse and network checks not completed: local Vite dependencies unavailable (`qa/V16-build.txt`). Prior QA files are HISTORICAL V15 or earlier, not V16 evidence.

## Competitor keyword research — qualitative, 24 December 2026
Public search results and service pages, not measured Google Keyword Planner volumes or backlink authority. Terms are seed opportunities; no copied competitor copy or imagery. Review live SERPs and actual GSC queries after launch.

| Competitor | Public content observed | Opportunity |
|---|---|---|
| Pasupati Technical Services | Dedicated gypsum page; tiling, painting, plaster, plumbing, AC | Service-specific scope + photos and clear quote requirements |
| Miya Miya Technical Services | Ceiling/partition page for Dubai and UAE | Separate gypsum and ceiling intent, practical specifications |
| KN Spaceworks | Broad service categories including finishes, waterproofing and MEP | Individual focused technical trade pages |
| AXE Technical Services | Combined fit-out and MEP positioning | Clear company-level proposition and quote CTA |

Sources: https://pasupatitechnicalservices.com/gypsum-works ; https://pasupatitechnicalservices.com/services ; https://miyamiyats.com/ceiling-partition-works-dubai/ ; https://www.knspaceworks.com/services ; https://axeuae.com/ .

### Keyword mapping (English / Arabic)
| Target route | English seeds | Arabic seeds |
|---|---|---|
| /services/gypsum/ | gypsum partition Dubai, drywall contractor Dubai | قواطع جبس دبي، تركيب جبس دبي |
| /services/false-ceilings/ | false ceiling installation Dubai, gypsum ceiling Dubai | تركيب أسقف مستعارة دبي، أسقف جبس دبي |
| /services/painting/ | painting contractor Dubai, villa painting Dubai | مقاول دهانات دبي، دهان فلل دبي |
| /services/wallpaper-installation/ | wallpaper installation Dubai | تركيب ورق جدران دبي |
| /services/floor-wall-tiling/ | tile fixing Dubai, floor wall tiling Dubai | تركيب بلاط دبي |
| /services/carpentry-wood-flooring/ | carpentry Dubai, wood flooring installation Dubai | نجارة دبي، تركيب أرضيات خشبية دبي |
| /services/plumbing-sanitary/ | plumbing installation Dubai, sanitary fittings Dubai | تمديدات صحية دبي، سباكة دبي |
| /services/ac-ventilation/ | AC installation Dubai, ventilation maintenance Dubai | تركيب وصيانة تكييف دبي |
| /services/electrical-fittings/ | electrical fittings repair Dubai | إصلاح تركيبات كهربائية دبي |
| /services/electromechanical-maintenance/ | electromechanical maintenance Dubai | صيانة كهروميكانيكية دبي |
| /services/plaster-works/ | plaster works Dubai | أعمال بلاستر دبي |
| /services/decorative-painting/ | decorative painting Dubai, stucco painting Dubai | دهانات ديكورية دبي، ستوكو دبي |
| /services/building-maintenance/ | building maintenance Dubai | صيانة مباني دبي |
| /services/waterproofing/ | waterproofing contractor Dubai | عزل مائي دبي |

Avoid duplicate city pages, doorway pages, stuffing and unsupported service claims. Validate language with a native Arabic reviewer. Use specific service scope and approved original evidence as differentiators.

## Google Search Console
1. Owner signs into https://search.google.com/search-console/ and adds a URL-prefix property `https://goyal3407-gif.github.io/firstProject/` (or actual final domain). Use Google's HTML meta verification value in `searchConsoleVerification` and a reviewed deployment; never supply account passwords. A dedicated domain enables DNS-based domain verification where supported.
2. Verify public production rendering, licence and owner approvals, contact delivery, privacy, rights and current service areas. Set `licenceVerified`, `launchApproved`, `contentApproved`, `deliveryVerified`, `liveMode`, approvedServiceAreas and `seoLaunch` only after checks. `node scripts/seo-health.mjs` reports blockers. No deployment here.
3. Submit the production `sitemap.xml` after indexability is enabled. Inspect home and representative bilingual service URLs in Search Console. Review indexing, crawl errors, Core Web Vitals and query impressions/clicks monthly. Root robots.txt on github.io is controlled at origin, not by a project-level `/firstProject/robots.txt`; inspect it separately or use dedicated domain. Do not block crawling of pages that must expose noindex.

## Google Maps / Business Profile
Owner checks for existing listing at https://www.google.com/business/ before creating anything; claim and verify eligible business. Use actual company name as shown on business documents, accurate category, actual contact details, real hours and verified service areas. If customers are not served at the office, hide the address on the profile as appropriate; no fictitious pin. Once verified, set `maps` to official profile URL. No profile creation or verification done here. Reference: https://support.google.com/business/answer/3038177 and https://support.google.com/business/answer/9157481 .

## Backlinks and AI search
Earn links from suppliers, authorized project partners, relevant UAE trade directories and genuine local associations. Ask permission to publish case studies. No bulk paid link schemes, fake reviews or guarantees. Track relevant referring domains and referral enquiries. Google advises foundational SEO and original, useful content, not special AI markup or llms.txt requirements: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide . Use clear headings and factual answers; update owner-approved work examples. No special AI search ranking claim.

## Production handover
`npm ci && npm run prepare:pages && npm test && node scripts/seo-health.mjs && npm run build` on a network-enabled Node 22 host. Then run `python scripts/qa-production.py` after installing Playwright and Chromium as documented in DEPLOYMENT_V15.md. Check all 89 root/bilingual route cases at 14 widths; no actual new browser results are claimed. Verify final CSS, hero, navigation, quotation flow and actual Googlebot rendered HTML. Run accessibility and performance tools. GitHub manual deployment requires owner approval and release gate; SEO monitor does not deploy. Keep original V15 ZIP as rollback. No private client licence scans, identity documents or original company paperwork included in public assets. Confirm portfolio permission before public deployment.
