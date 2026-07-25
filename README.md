# Kamal Hazriq — Portfolio v2

Personal site, built with Next.js (App Router), TypeScript, and Tailwind CSS v4. Static-exported and deployed to GitHub Pages.

Successor to [Portfolio_NextJS](https://github.com/KamalHazriq/Portfolio_NextJS) — rebuilt from scratch with updated content (TNB, Xsolla, PETRONAS) and a more restrained visual design.

## Structure

- `/` — single scrolling page: About, Experience, Projects (preview), Awards, Skills, Education, Contact
- `/work/xsolla` — full Xsolla case study
- `/projects` — full projects listing
- `/certificates` — certifications, grouped

All content lives in [`data/content.ts`](./data/content.ts).

## Development

```bash
npm install
npm run dev
```

## Deploy

Deploys automatically via [`.github/workflows/nextjs.yml`](./.github/workflows/nextjs.yml) on every push to `main` — builds with `next build` and publishes through GitHub's Actions-based Pages flow (`upload-pages-artifact` / `deploy-pages`), same as [Portfolio_NextJS](https://github.com/KamalHazriq/Portfolio_NextJS). This bypasses Jekyll entirely, so there's no risk of `_next/static` assets getting silently stripped.

`npm run deploy` (branch-push via `gh-pages -d out --dotfiles --nojekyll`) still works as a manual fallback, but isn't what the live site actually serves from — GitHub Pages is configured to source from the Actions workflow (`build_type: workflow`), not the `gh-pages` branch.

Builds with `basePath: /portfolio-v2` for GitHub Pages project-site routing (set via `GITHUB_PAGES=true`, see `next.config.ts` and the `build:gh` script).
