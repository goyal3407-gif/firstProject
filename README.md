# Abdul Halim — V19 Audited Architectural Edition

Owner-review static website. Open `index.html` after extracting, or serve locally with `python -m http.server 8000`. No npm, database, backend or paid API required. All 92 generated HTML files are included. No compulsory language gate. English/Arabic service routes, quote wizard, planning brief, support, inspection, search and Material Journal.

- `V19_CHANGES_REPORT.md`: audit disposition and QA limitations.
- `source/build.py` and `source/experience.py`: page generation.
- `source/business.json`: primary business configuration; editorial content in `source/editorial.json`.
- `assets/site.css` and `assets/site.js`: styling and interactions.
- `python source/build.py` regenerates pages; `python source/seo_health.py` checks links, images and preview metadata. `node --check assets/site.js` checks JavaScript syntax.
- `qa/v19-*.json`: current test evidence; V18 historical files are not V19 tests.

**Do not replace the live React site blindly.** Use separate staging branch and keep rollback. Google indexing remains disabled. Licence 1128913 is a supplied reference, not active-licence verification; WhatsApp recipient is pending confirmation. Drafts open external apps and are not automatic submissions. Illustrative visuals are not completed project evidence. Real production HTTP tests, network metrics, WCAG and verified delivery remain pending. No live publication performed.
