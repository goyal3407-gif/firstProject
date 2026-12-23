# Interior Works — Signature V5
Nine-page React + Vite static contractor site, based on the supplied V4 source. No login, database, custom API or application server. Node is needed only for local development/build.

## Run on your PC
1. Install Node.js 22.12+ (or 20.19+).
2. Open the extracted folder in VS Code and run `npm ci`.
3. `npm run dev` and open the local URL printed in the terminal.
4. `npm test` runs source/config and delivery tests.
5. `npm run build` produces `dist/`; `npm run preview` checks that build. Upload **all** files in `dist/` to static hosting, e.g. Cloudflare Pages. Build command `npm run build`, output directory `dist`.

## What changed
- New Signature editorial visual layer, asymmetric image cards, dark architectural hero, responsive navigation and mobile contact bar.
- Nine separate page compositions retained; bilingual English/Arabic with RTL.
- Interactive SVG paint palette/finish, ceiling design/light controls, gypsum assembly explorer and three surface-area calculators. These are illustrations, not 3D photorealistic simulations, technical specifications or price estimates.
- Project filtering and native accessible gallery dialog; original V4 concept images are retained and labelled, never represented as completed projects.
- Multi-service four-step quotation form, validated complaint form, message review, copy, print/Save PDF, WhatsApp and mailto fallback, optional automatic email through EmailJS.
- No personal data persisted by this application. Language preference is stored locally.
- Static hosting security header configuration in `public/_headers` (Cloudflare Pages and compatible hosts); verify deployed response headers. Noindex remains on every preview page. Noindex is not access control.

## Activate real company delivery
Edit `src/config.js`: company legal name, verified phone, WhatsApp number (international digits without +), email, supportEmail, actual service areas, and approved photos. Set `liveMode: true` only after testing.

### EmailJS (external service, not your own backend)
1. Visit https://www.emailjs.com/ and connect the company's email service.
2. Create separate quote and support templates with FIXED company recipients in the dashboard. Use `{{message}}` as escaped/plain message body; do not allow a browser-supplied recipient, sender or raw HTML.
3. Set `emailjs.serviceId`, `publicKey`, `quoteTemplateId` and `supportTemplateId` in `src/config.js`. Never include private keys, SMTP passwords or account credentials in frontend source.
4. Enable provider origin allowlisting and abuse/rate protections; if CAPTCHA is mandatory, integrate the provider-supported CAPTCHA flow before launch (not included in this version). Adjust CSP for required CAPTCHA origins only after review.
5. Customer reviews the message and presses Send email; provider acceptance is shown, not a guarantee of inbox delivery. WhatsApp opens with a populated message and customer presses Send. For drawings/photos, attach manually in WhatsApp or the mail app. No automatic WhatsApp sending or ticket database.
6. Test both templates against real inboxes, including provider failure handling. No actual email has been sent in the default preview.

EmailJS REST reference: https://www.emailjs.com/docs/rest-api/send/

## Launch checklist
Replace generic branding and concept photos with verified details. Publish an owner-approved privacy notice explaining external providers and handling/retention. Review UAE business/privacy requirements. Confirm permissions, accessible keyboard and mobile operation. Configure SEO titles, canonical domain, sitemap and indexing after approval; remove the current noindex meta tags only for public launch. Add actual business contact links, verified certifications and accurate service locations. No fake testimonials or project claims. Do not deploy a public preview if it must be private; use hosting access controls separately if desired.

## Validation limitations
The exact npm production build and dependency security audit could not run in the creation environment (registry DNS unavailable). Source syntax and 9 automated tests passed. Email/WhatsApp production delivery requires real details and provider setup. See QA.md for test notes.
