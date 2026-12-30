# Digital Typist - bilingual replacement candidate

Prepared on `revamp/professional-v2-20261231`. This is a preview candidate, not a production launch. Do not merge to main or change the existing domain without separate owner approval.

## Implemented
- 36 addressable pages: 18 English and 18 Gujarati.
- Home, services, eight service details, illustrative samples, process, about, contact, FAQ, privacy, terms and academic integrity.
- Responsive presentation, native menu/FAQ controls, labelled fields, focus indicators and reduced-motion support.
- An enquiry composer that prepares and previews a WhatsApp message locally. No uploads, database or fake submitted-success state.
- Page metadata, language alternates, canonical URLs, legacy redirects, favicon and explicit noindex publication gate.
- No fabricated testimonials, success metrics, accreditation, publication guarantees or detector-evasion promises.

## Run
Use Node 20.9+ (Node 22 recommended).

```sh
npm install
npm test
npm run build
npm run dev
```

`npm run build` runs the test suite before Next.js. Next remains at the existing repository's 16.2.10; React and React DOM are aligned to 19.2.4, a patched 19.2 release. A fresh dependency audit remains a release requirement. Generate and review the lockfile in a network-enabled environment; none has been fabricated.

## Dependency-free preview
```sh
npm test
npm run preview:build
npm run preview:serve
```
Open the HTTP address printed by the server, not index.html as a local file. The preview uses the same escaped renderer as Next. The localhost server is not a production hosting server.

## Editing
`src/content.mjs`: bilingual text, services and contacts.
`src/site.mjs`: server-rendered templates and route inventory.
`public/site.css`: responsive styling; no external font files.
`public/site.js`: local-only enquiry preparation.
`src/app/[lang]/`: locale routes and document roots.

Only authored and escaped source content belongs in the HTML renderer. Never interpolate uploads, queries or customer data into it. Enquiry text uses textContent and URL encoding.

## Protected publication
Leave SITE_PUBLICATION unset or set to preview. Indexing requires explicit SITE_PUBLICATION=approved, and Vercel preview builds remain noindex regardless. This is not password protection. Draft policies stay labelled until their content is explicitly approved and updated.

Never change CNAME/DNS, attach a production domain, promote a deployment, merge or enable auto-merge without separate approval. The public domain and main-branch content appear different; two historical Vercel project contexts exist. Confirm the actual production mapping rather than guessing.

## Launch gates
Confirm the business copy, owner details, service scope and contacts. Approve the provisional typographic wordmark and replace or approve illustrative samples. Finalise operational privacy, retention, access, revisions, payment/cancellation/refund policies. Run a clean dependency installation, audit, full build and real-browser desktop/mobile/keyboard/form checks. Confirm redirects, 404s, both languages and noindex on an isolated preview. Record rollback and obtain explicit owner approval.

See TESTING.md, AGENTS.md and CODEX_TASK.md.
