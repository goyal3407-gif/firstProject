# V15 — Elite Production Edition | Final audit

**Disposition: RELEASE BLOCKED / pre-production source candidate.** No remote push, deployment, actual lead send or indexing activation was performed. Baseline: supplied V14.1 archive (local Git checkpoint `4eef0dffab7964c95fa408ce06ba7af53e88543b`). Remote Git history could not be cloned because container network access was blocked. Public root HTML and repository listing were inspected separately, not a full live crawl. Source inventory is a byte/hash inventory, not a claim of manual line-by-line review of every file.

## Evidence and scope
- Reference: *Deep audit report.md*, 23 Dec 2026, user's library; historical reported 67 pages, 198 screenshots, 5,933 element operations plus 1,876 footer operations. Those historical observations were not independently reproduced on live hosting.
- `qa/v15-source-inventory.json`: baseline file hashes and candidate hashes. `qa/v15-static-metadata.json`: generated HTML entries (not SSR output).
- `qa/v15-unit-tests.txt`: 38 passing Node tests, including 6 added tests.
- `qa/v15-component-checks.json` and viewport log: Chromium React 18.2 component harness, 67 routes × 14 widths (320–3840px), 938 cases, zero document overflow, invalid declared local paths, missing declared asset references, H1 count failures, heading skips or observed page errors. Local manifest resolution, not HTTP fetches. Browser network blocked; images embedded from local files for screenshots. Heights, fonts and images may differ in production. No guarantee of all element-level overlap or all button behavior.
- `qa/v15-interactions.json`: 13/13 targeted checks (quick draft preservation, preview not sent, no floating CTA on form, menu scroll lock, Escape/focus, Tab wrapping, English search, Arabic hamza, negative/oversized dimensions, invalid BOQ export blocking, invalid photo MIME, pagination). No real transmissions. Not exhaustive of every interactive state.
- `qa/screenshots`: historical V14 screenshots plus V15 local component previews; not pixel-equivalent live screenshot comparison.
- `qa/v15-install.txt`, `qa/v15-production-build.txt`: offline npm install blocked by unavailable Vite 7.3.8 tarball; actual build fails `vite: not found`. No valid `dist` delivered. Production browser tests, Lighthouse, axe and dependency vulnerability audit not completed. React 18 harness is NOT exact React 19 production verification.
- `qa/v15-release-gate.txt`: intentionally failing owner/release gate. `scripts/qa-production.py` is a future exact-build smoke suite, not evidence that production tests ran.

## Issue inventory and resolution (P0–P3)
| ID / severity | Finding | Source change / evidence | Disposition |
|---|---|---|---|
| 01 P0 | Contact, inspection, support, quote cannot deliver without company contacts | Shared draft and result handling, validated preview, configured WhatsApp/email actions and existing EmailJS acceptance handling; config still disabled | BLOCKED owner contacts and verified delivery; no false success |
| 02 P0 | Indexing disabled, missing live canonical/hreflang/schema/sitemap | `scripts/seo.mjs` supports real HTTPS subpath, owner/content/delivery approval, bilingual tags, x-default, verified schema, empty preview sitemap; root alias canonical on launch | Infrastructure prepared; indexing deliberately blocked |
| 03 P0 | Generic brand, no real projects/reviews/licence/areas | `src/config.js` optional company fields and verified portfolio metadata | BLOCKED genuine owner content; preview banner retained |
| 04 P0 | Dark home H2 contrast | Explicit dark-surface heading colors in `src/v15.css` | Source fix; visual component check, full contrast matrix pending |
| 05 P0 | Tablet service text/image overlap | Tablet grid and image sizing fixes | Component layout and tablet screenshot checked; exhaustive overlap scan pending |
| 06 P0 | Runtime AVIF paths and 404s under GitHub project subpath | `src/routes.js`, Vite base, `src/images.jsx`, generated pages, asset helpers, manifest | Declared local assets resolve; remote HTTP 404 remediation unverified |
| 07 P0 | Orphan/disabled careers | Keep existing direct route with honest empty state; suppress disabled discoverability/indexing | Intentional inactive page retained for compatibility |
| 08 P0 | Mobile menu lacks Escape/focus trap/scroll lock | Accessible menu handlers, focus restoration and resize handling | Three targeted interaction checks passed |
| 09 P1 | Floating quotation CTA covers form; mobile CTA missing | Non-form mobile conversion bar, no form-page floating control; desktop suppression | Targeted form check passed; contact actions depend on config |
| 10 P1 | Quick/detail draft loss, generic validation, long dates, short phone, print | In-memory shared draft, inline quick errors, consent, phone 8–15 digits, date limit 366 days, printable request / text export | Quick draft tested; full detailed/support/visit/print E2E pending |
| 11 P1 | Negative/empty/huge calculator input | `src/validation.js` bounded inputs, strict BOQ and partition guards, consolidated estimator entry | Selected invalid states tested; exhaustive arithmetic and every boundary pending |
| 12 P1 | Search relevance/Arabic hamza/self result | Normalization, synonyms, categories, pagination 8, search exclusion | EN/AR targeted tests passed |
| 13 P1 | Recycled concepts/no real portfolio | Preserve honest labels; owner metadata and before/after fields | BLOCKED authentic photography and portfolio |
| 14 P1 | Thin or repetitive service and guide content | Bilingual service briefs for gypsum/ceilings/painting; reduce repetitive home sections | Partial; native Arabic and full guide editorial review pending |
| 15 P1 | Small text/touch controls/phone input zoom | CSS token/target adjustments, form text 16px, visible focus | Source change; not every touch target verified |
| 16 P1 | Long mobile home and search | Remove repeated promos, limit initial search results, reduce spacing | 390px component heights recorded; historical live heights not comparable |
| 17 P1 | Arabic mixed labels/BOQ exports/direction | Arabic search, footer/service copy, visit messages, CSV labels and heading improvements | Partial; full native localization, numbers/dates/icon audit pending |
| 18 P1 | Root/English duplicates, favicon, H1→H3 | Direct English root, canonical alias on launch, real favicon.ico, heading fixes | 938 component checks have one main H1/no skips; HTTP favicon and launch tags pending |
| 19 P2 | Footer clutter, labels, consent, jargon, tool repetition | Retain responsive grouped footer, improve consent, consolidate budget entry, trim home and search | Partial; full copy and feature rationalization pending |
| 20 P2 | Generic motion / schematic graphics | Preserve lightweight motion and reduced-motion behavior; avoid heavy 3D | Real photography and higher-end motion deferred; no photorealism claim |
| 21 P1 | JS 282KB / CSS 105KB historical payload | Retain route splitting and responsive images; remove repeated UI, add targeted CSS | No measured bundle reduction; build blocked; source CSS comparison recorded |
| 22 P1 | Accessibility compliance | Menu keyboard fixes, heading order, focus, contrast changes, consent labels | Partial; no axe or manual full screen-reader certification |
| 23 P0 | Secure uploads, CRM, anti-abuse and privacy | Honest preview, no customer PII persistence introduced, local file validation, public identifiers only | BLOCKED secure upload/backend and service setup; no fake implementation |
| 24 P1 | Cross-browser/real network/production QA | Production smoke script, optional axe path, manual-only workflow | Not executed; browser/runtime dependencies required |
| 25 P3 | Future brand/font optimization | Keep no new npm dependencies | Local font optimization and comprehensive CSS cleanup pending |

## Performance report
Prior audit stated JS 282KB and CSS 105KB, but compression and exact test conditions not established here. Candidate bundle unavailable; do not compare unbundled CSS to network payload. See `qa/v15-performance-source.json` for source-only size measurements (CSS additions may increase source size). Responsive hero AVIFs remain 7,941 / 25,106 / 52,406 / 92,157 bytes (400/800/1200/1672px). Retained lazy loading and route splitting; no new dependencies. LCP, INP, CLS, Lighthouse and field data: **not measured**. Run build, budget check, Lighthouse on equivalent network/device conditions, and collect consent-aware field telemetry if desired.

## Accessibility report
Observed main H1/heading order checks and menu keyboard tests passed. Focus outlines, scroll lock, Escape handling, touch sizing, form text and contrast changes implemented. Screen readers, zoom, full contrast matrix, dialog behavior, field-specific announcements across all forms, orientation, real touch and axe WCAG checks remain pending. No claim of WCAG 2.2 AA compliance.

## Security and privacy report
Static frontend: no database, no private keys added, no real lead sent. Lead state remains in memory; design board/language preferences can use browser storage. Preview does not present delivery success. EmailJS public configuration is not secret authentication; verify fixed recipients and provider abuse controls. WhatsApp/mailto opens a draft, not proof of delivery. No server-side file upload, CRM endpoint, server rate limiting, CAPTCHA verification or attribution pipeline implemented. BOQ must be sent through separately approved secure channel. Review retention, consent, access controls and applicable UAE privacy obligations with owner/legal reviewer. HTTPS on host; GitHub Pages does not honor arbitrary `_headers` as server configuration. Dependency CVE audit, CSP validation, penetration tests and live header inspection pending. Do not configure private API keys in the frontend.

## SEO verification report
66 localized routes + English root alias; source metadata and preview generation verified. Root opens directly without language gate. `seoLaunch` intentionally false, noindex retained, empty sitemap. Launch gate requires verified names, matching HTTPS site/base, approved service areas, contacts, content, delivery and approval. Canonical/hreflang/x-default, schema, Open Graph and sitemap prepared in code; actual prerender, structured data validation, social card approval, HTTP routing, Search Console and indexing still pending. No fabricated LocalBusiness/reviews/ratings. GitHub Pages noindex is not access control; use private staging when needed.

## Competitor qualitative review
Public pages reviewed, not a systematic performance or accessibility benchmark: Fovero (service clarity and quotation positioning), Sama Al Tariq (trade scope/process), Habib & Siddique (BOQ and itemised project scope), KN Spaceworks (project portfolio). Adopt principles of clear trade scope, real workmanship evidence and easy contact, not competitor designs/assets. Cannot claim outperformance without comparable live measurements and verified company evidence.

## Feature inventory
Retained: localized service/project/guide/solution routes; quick and detailed quote, support, inspection, calculator, BOQ worksheet, partition planner, design studio, material tools, design board, catalogue, search and assistant. Consolidated budget entry and reduced duplicate home promos. Schematic renderer and estimates remain illustrative. Disabled careers kept as compatibility route, not marketed. No new npm dependencies. No actual 360° tour, photorealistic 3D or secure lead backend introduced.

## Release gates / quality target assessment
Measured: 38/38 unit, 938/938 component cases, 13/13 targeted interactions. These are counts, not 9.8/10 UI/UX or business credibility ratings. Production UI/UX, desktop/mobile/tablet visual quality, functionality, SEO, accessibility, security, performance, content, credibility, conversion and maintainability cannot be certified against requested 9.5–9.8 targets. Owner details, real delivery, exact build, exhaustive browser and accessibility/security tests, and comparable performance remain mandatory. No remote publication. **Do not release this candidate as a verified live business site.**

## Deliverables
Source ZIP; local baseline and candidate Git checkpoints with Git bundle; before/after previews; test logs and JSON; this consolidated audit (performance, accessibility, security, SEO and feature sections); centralized business config; deployment/rollback guide; owner checklist. Production build is explicitly unavailable. Reproducible production smoke test script and manual CI workflow included. Final Git tag: `v15-elite-candidate`.
