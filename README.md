# Sai Bhanupalla — Portfolio

Personal site for **Sai Bhanupalla**, AI engineer. Thesis: *I build AI that shows its work.* The design is a print proof sheet: misregistered plate type, crop marks, plate numbers, and project codes. Every claim on the page links to the evidence behind it.

Live site: **https://portfolio-orcin-zeta-68.vercel.app/**

## Stack

- [Astro](https://astro.build/), static output, with React islands only where interaction needs it (the pipeline step-through)
- MDX content collection for case studies (`src/content/work/*.mdx`, schema in `src/content.config.ts`)
- Native cross-document View Transitions and CSS scroll-driven animations, both behind `@supports` and `prefers-reduced-motion`
- Self-hosted variable fonts: Archivo (weight + width axes) and JetBrains Mono

## Structure

- `/`: hero, work index, method, about, contact
- `/work/[slug]`: case study with proof strip, interactive pipeline, and notes
- `/llms.txt`, `/sitemap-index.xml`, `/robots.txt`: machine-readable layer
- **Show your work** toggle in the nav reveals annotation notes site-wide (persisted in `localStorage`)

## Content

Each case study is one MDX file. Proof metrics carry a `source`:

- `gate`: a threshold the project's CI enforces
- `fact`: documented in the project repo
- `pending`: not measured yet; rendered as a placeholder and excluded from `llms.txt`

Site-wide copy (name, thesis, availability, links) lives in `src/data/site.ts`.

## Local development

```bash
npm install
npm run dev      # dev server (http://localhost:4321)
npm run build    # astro check + production build to dist/
npm run preview  # preview the production build
npm run lint     # ESLint
```

## Deployment

Vercel, configured in `vercel.json` (Astro preset, clean URLs). Update `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt` when moving to a custom domain.
