# V5 QA report

## Verified in creation environment
- `npm test`: 9/9 passed (configuration/routes, bilingual coverage, input validation, area calculation, WhatsApp URL encoding, preview delivery refusal, mocked EmailJS success/failure and fixed template parameters).
- All nine JavaScript/JSX modules syntax-transpiled using the installed TypeScript compiler, with zero syntax diagnostics.
- Chromium component smoke test using locally available React 18.2 from JupyterLab: all nine page components mounted, no JS exceptions captured. Multi-service selection (2 selected), wizard advance to step 2 and paint swatch selection verified. This was a temporary in-memory component harness, not a React 19 production build. External assets and full CSS layout were not covered by this harness.
- Original V4 concept imagery retained; no false project/customer claims inserted.

## Blockers / release gates
- npm registry DNS inaccessible; `npm ci` failed. Exact React 19/Vite/Tailwind build and dependency vulnerability scan not verified. Run `npm ci`, `npm run build`, `npm audit` and browser tests on a networked PC before deploying.
- Company information, email service identifiers and real destination details absent, so liveMode remains false. No real email/WhatsApp message sent.
- Security headers provided for compatible static hosts; verify after deployment. Provider-side rate limits, origin restrictions and any CAPTCHA setup must be configured before public launch.
- Not a full penetration test, visual regression test, Lighthouse audit or accessibility certification. No actual 3D rendering or AI assistant, no automatic WhatsApp, no ticket tracking. Print-to-PDF depends on browser print support.
- Replace concept assets with owner-approved actual project photos; supply privacy and business information. The demo remains noindex, which is not access protection.
