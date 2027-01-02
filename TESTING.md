# Verification and release checklist

The repository includes 86 automated tests: SEO, publication controls, social metadata, logo assets and accessible links, bilingual service details and enquiry links, bilingual route content, internal links/fragments, landmarks, unique IDs, field labels, escaping, contact preservation, redirects, preview/draft safeguards and a simulated-DOM enquiry flow.

The enquiry tests cover safe no-form handling, enabling after event-handler installation, known/unknown service prefill, URL encoding and textContent, invalid input, past dates Gujarati labels and clearing stale previews on input, change and reset. Simulated DOM tests are not real-browser tests.

`npm run build` runs all tests before Next compilation. Check the actual commit's hosting build status; test results from an earlier snapshot are not proof of this snapshot. `npm run preview:build` generates the same renderer's 36 content pages without installing dependencies.

## Release checks still required unless separately evidenced
- Clean dependency install, reviewed lockfile and current npm audit.
- Full Next build on the committed revision; inspect hosting results.
- Real-browser desktop/mobile screenshots, Gujarati font shaping, keyboard/screen-reader usability, overflow, menu/FAQ/form behaviour and cross-browser compatibility.
- Redirects, 404s, robots, metadata and both language routes on an actual preview host.
- Owner approval of service copy, operational privacy, file retention/deletion, revisions, cancellation/payment/refund terms, brand mark and samples.
- Production domain mapping, backup/rollback and explicit launch approval.

The authoring container could not resolve registry.npmjs.org. No full local Next build or dependency audit is claimed. No real WhatsApp/email enquiry has been sent. No production switch is authorised by this record.
