# V19 — Audited Architectural Edition

## Scope and result
Applied the approved V18 audit improvements on a separate extracted copy. This package is a static HTML/CSS/JS owner-review candidate, not an update to the earlier live React deployment. No live publication, real lead transmission, Google account verification, or indexing authorization occurred. V18 source ZIP SHA-256 unchanged: 5227b6536bbf0058bbaf81f6006a65496cbba5badfa46e15c1983dbd4155263f.

## Audit disposition (V18 issue IDs)
| ID | Status / evidence |
|---|---|
| 01 | Open: exact remote deployment/branch still requires verification. |
| 02 | Open: renewed licence, services and recipient approval. Same licence reference retained. |
| 03 | Partial: honest manual mail/WhatsApp handoff with encoded drafts; no actual delivery tested. |
| 04 | Implemented: disabled form fields until submit guard initializes; explicit POST fallback, no default GET customer fields. No-JS actual browser submission not exercised. |
| 05 | Tested EN/AR: whitespace-only name/location rejected. |
| 06 | Tested EN/AR: past inspection date rejected; Dubai calendar day and 366-day limit implemented. |
| 07 | Tested EN/AR: incomplete pairs rejected; 6 x 4 gives 24 m²; negative dimensions guarded by HTML constraints. |
| 08 | Tested EN/AR: dedicated support category/reference/contact/details and draft. |
| 09 | Tested EN/AR: quick + three-step detailed brief; back/next preserves fields. |
| 10 | Partial: eight distinct trade-specific technical illustrations replace unrelated photographs; these are schematic, not engineering specifications or photo evidence. Remaining concept imagery retained. |
| 11 | Open: approved actual project case studies and publication permission needed. |
| 12 | Improved: original logo retained; wordmark descriptor sizing adjusted. Owner approval pending. |
| 13 | Improved: 14-service grouped directory; search 8 results per batch; mobile section spacing refined. |
| 14 | Tested: English drywall alias and normalized Arabic query. |
| 15 | Custom bilingual 404 HTML added. Hosting-level HTTP 404 and real navigation unverified. |
| 16 | Partial: existing noindex/canonicals/candidate sitemap retained; no unverified LocalBusiness schema. |
| 17 | Open: real network, Lighthouse, axe, manual screen reader and device coverage. |
| 18 | Partial: OG locale and service-family images added; social sharing network verification and unique imagery outstanding. |
| 19 | Improved: unified visual refinements; grouped directory and technical/finish sections. Not a full bespoke redesign of each template. |
| 20 | Privacy copy explains external email/WhatsApp handoff; legal/retention approval still needed. |
| 21 | Tested: 4 finish swatches in V19 homepage in EN/AR at 390/1440; root clay also tested. Eight responsive WebP assets. Earlier React patch is independent and not deployed. |

## Actual QA
- 92 HTML files including 78 substantive bilingual pages, 12 compatibility pages, English root, and 404.
- Python generation and static health checks; Node syntax check passed. See qa/v19-seo-static.json.
- 184 render checks (92 x 390/1440 widths); zero observed document overflow, broken embedded images, or component JS errors. See qa/v19-responsive.json.
- 37/37 targeted interactions passed; see qa/v19-interactions.json. Includes 16 bilingual swatch checks + 1 root check, whitespace, date, dimensions, support, wizard, search and valid draft encoding. No enquiry transmitted. Real network/HTTP, source-set selection, device keyboard, all interaction cases and WCAG conformance not verified.
- Chromium inline harness embeds actual CSS/JS/local image bytes, NOT a staging-host test. Source QA script included (requires Python BeautifulSoup, Playwright and installed Chromium; update Chromium path if needed). No npm build required.
- At 390px: service directory height 7,304 -> 3,222 px and search 5,578 -> 2,400 px, based on V18 audit and V19 inline render; different harness viewport heights may modestly affect results. V19 root height 5,740 px includes added Material Journal.
- Existing videos excluded. No database or paid API. No new photos generated; reused previously prepared finish images. Technical images are SVG illustrations. Company facts not fabricated.

## Deploy for owner review only
Extract ZIP contents into a NEW staging folder/branch. Open index.html or run `python -m http.server 8000`. Regenerate with `python source/build.py`; static check with `python source/seo_health.py`; JS syntax with `node --check assets/site.js`. Review source/business.json (identity/contact settings; not all content is driven by config). Keep noindex until verified licence, recipient, content, project permissions and launch approval. Do not overwrite current live React files blindly. Actual deployment must compare current repository and preserve rollback branch. 404 fallback targets configured GitHub Pages domain. Noindex is not access control; use offline or protected staging for private review. Rollback: revert staging commit or retain original V18 ZIP.
