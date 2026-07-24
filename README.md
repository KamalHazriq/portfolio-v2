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

```bash
npm run deploy
```

Builds with `basePath: /portfolio-v2` (for GitHub Pages project-site routing) and publishes `out/` to the `gh-pages` branch.
