# The Vocal Warm-Up

**The Vocal Warm-Up: Design and Development of an Interactive Digital Platform for Personalized Vocal Training and Music Education.**

Version **1.0.0**, publication candidate. Software author **Irene García Martín**, University of Zaragoza, [ORCID 0009-0000-4904-6665](https://orcid.org/0009-0000-4904-6665).

The Vocal Warm-Up is a browser-based educational tool for planning and guiding vocal warm-ups. It grew out of Vocal Coach, a Python and Streamlit project developed in June 2026 for Stanford University's Code in Place course. The reviewed source and original instructions are preserved in [legacy](legacy/).

- **Routine Studio** builds a deterministic 5-, 10- or 15-minute routine from a goal, a self-reported range and an experience level. Expand each exercise for its instructions, tips and optional reference notes. Download the plan as a PDF in the current language.
- **Practice Room** guides the routine with an individual timer and overall progress. Use the controls to pause, reset, change exercises or finish. Melodic activities include a piano-like reference sound and user-controlled transposition.
- **Exercise Library** presents 17 bilingual entries that can be filtered by category.

The tool is educational. Choose pitches that feel comfortable, avoid excessive effort and stop if you feel pain or discomfort. The selected range is a preference for reference pitches. The application cannot assess the voice or determine a safe tessitura.

## Run locally

Use Node.js 24 LTS (22.12 or later within Node 22 also works) and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The interface starts in Spanish if the browser reports a Spanish language and in English otherwise. The language switch applies immediately to the interface and subsequent downloads.

```sh
npm audit
npm run typecheck
npm test
npm run build
npm run preview
```

## Cloudflare Workers Static Assets

Run `npm run build` and `npm run verify:deploy`. The latter runs Wrangler's dry run against the built `dist/`. The asset-only configuration has no Worker entry point or runtime bindings. `workers_dev` and `preview_urls` are disabled.

When ready to deploy publicly, use the intended Cloudflare account with Wrangler, verify the Worker name and select an authorized custom domain or route. An authorized administrator can configure the route for this Worker and run `npx wrangler deploy` from the repository root. Keep the route decision with the account owner. A dry run does not require configuring a public endpoint.

## Documentation

| File | Purpose |
| --- | --- |
| [TECHNICAL_DOCUMENTATION.md](TECHNICAL_DOCUMENTATION.md) | Legacy audit, architecture, algorithm and inventory |
| [VALIDATION_REPORT.md](VALIDATION_REPORT.md) | Executed checks and coverage limits |
| [PUBLICATION_REVIEW.md](PUBLICATION_REVIEW.md) | Zenodo preparation and evidence for the academic report |
| [CITATION.cff](CITATION.cff), [.zenodo.json](.zenodo.json) | Citation and deposit metadata |
| [LICENSE](LICENSE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Rights and third-party terms |
| [AI-NOTES.md](AI-NOTES.md), [CHANGELOG.md](CHANGELOG.md) | Development disclosure and changes |

The source-package procedure is documented in [PUBLICATION_REVIEW.md](PUBLICATION_REVIEW.md).
