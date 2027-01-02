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
npm ci
npm test
npm run build
npm run dev
```

`npm run build` runs the test suite before Next.js. Use npm ci with package-lock.json and run npm audit before release.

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
`public/site.css`: responsive styling and local Gujarati fonts.
`public/motion.js`: optional scroll progress and one-time reveals. Content is visible without JavaScript.
`public/site.js`: local-only enquiry preparation.
`src/app/[lang]/`: static HTML route handler.
`src/document.mjs`: shared HTML document, metadata, JSON-LD and localised social cards.

Only authored and escaped source content belongs in the HTML renderer. Never interpolate uploads, queries or customer data into it. Enquiry text uses textContent and URL encoding.

## Protected publication
Leave SITE_PUBLICATION unset or set to preview. Indexing requires explicit SITE_PUBLICATION=approved, and Vercel preview builds remain noindex regardless. This is not password protection. Draft policies stay labelled until their content is explicitly approved and updated.

Never change CNAME/DNS, attach a production domain, promote a deployment, merge or enable auto-merge without separate approval. The public domain and main-branch content appear different; two historical Vercel project contexts exist. Confirm the actual production mapping rather than guessing.

## Launch gates
Confirm the business copy, owner details, service scope and contacts. Review the original LOGO.PNG.pdf artwork in public/digital-typist.svg and approve the proposed cursor favicon and replace or approve illustrative samples. Finalise operational privacy, retention, access, revisions, payment/cancellation/refund policies. Run a clean dependency installation, audit, full build and real-browser desktop/mobile/keyboard/form checks. Confirm redirects, 404s, both languages and noindex on an isolated preview. Record rollback and obtain explicit owner approval.

See TESTING.md, AGENTS.md and CODEX_TASK.md.

## Document languages and typography

Keep the two interface locales separate from `documentLanguages` in `src/content.mjs`.
When changing that list, refresh the language line on both share PNGs too.

The Google Fonts Gujarati subsets in `public/fonts` are self-hosted under the SIL Open Font License 1.1. Retain all three OFL files with redistributed fonts.

| Family | Font version | WOFF2 source | Weights |
|---|---|---|---|
| [Rasa](https://fonts.google.com/specimen/Rasa) | 2.004 | @fontsource-variable/rasa 6.0.2 | 500–700 |
| [Anek Gujarati](https://fonts.google.com/specimen/Anek+Gujarati) | 1.003 | @fontsource-variable/anek-gujarati 6.0.0 | 600–700 |
| [Hind Vadodara](https://fonts.google.com/specimen/Hind+Vadodara) | 1.001 | @fontsource/hind-vadodara 6.0.0 | 400, 500, 600 |

For variable files, use the Gujarati normal wght subset at default width and restrict the weight axis via fontTools.varLib.instancer. Keep the full Gujarati repertoire of Hind Vadodara 400 for arbitrary form input. The other four files use FontTools Unicode subsets with hinting, naming, all layout features and glyph closure retained. For Rasa and Anek use the Gujarati headline and section text respectively, and for Hind 500 and 600 use all authored text. Retain the 404 text, Gujarati digits and joiners. Check coverage and regenerate from the source packages when changing copy. The WOFF2 files also use lossless horizontal metrics compression. Serve WOFF2 with a one-week cache and change the URL if immediate cache invalidation is needed. System fonts supply missing characters including Devanagari.
