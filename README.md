# Piero Postigo Rocchetti - Portfolio

Software Engineer focused on backend and product engineering, workflow automation, integrations and applied AI.

[Portfolio](https://postigo.sh)

## Content

Home highlights Preppie, Coaktiva automation, Cimax modernization, Koba and DM2Text. Work includes supporting desktop, browser, media and team hackathon projects. Resume contains experience, education, skills and an updated downloadable PDF.

- `src/content/profile.ts`: identity, positioning and skills.
- `src/content/experience.ts`: dated roles and contribution boundaries.
- `src/content/systems.ts`: work catalog, public artifacts and evidence references.
- `src/content/projects.ts`: compatibility projection of the work catalog.
- `src/content/open-source.ts`: curated external contributions, including investigation versus maintainer-authored fixes.
- `docs/CONTENT.md`: publication rules and evidence mapping.

Copy follows the local `docs/career-2/` evidence, positioning and editorial policy from August 12-13, 2026. Both career source folders are gitignored. Public content is committed independently, with no build-time dependency on those folders. The snapshot is not live deployment or PR-status verification. Internal impact estimates and unsupported identity claims are omitted.

## Application

React, TypeScript, Vite and Tailwind. Navigation is Home / Work / Resume. Existing URLs remain `/`, `/projects`, `/systems/:slug` and `/resume`; `/projects/:slug` resolves the same work catalog. Open-source cards use curated evidence, without fetching arbitrary GitHub descriptions. Vercel routing is configured in `vercel.json`.

## Development

```sh
npm install
npm run dev
npm run build
npm run test
npm run lint
```

The existing npm lockfile is out of sync with the manifest, so `npm ci` currently fails. The content migration was checked using `npm install --package-lock=false`; dependency updates are separate work.
