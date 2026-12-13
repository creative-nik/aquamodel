# AquaModel Consulting — demo website

Multi-page demo website for a (fictional) water resources & hydrological modelling consultancy.
Live: https://creative-nik.github.io/aquamodel/

- 8 pages: Home, Services, Projects, Methodology, Tools, Team, Resources, Contact
- Tailwind CSS (CDN), Font Awesome, Chart.js — static HTML, no build step
- Originally built with Hono for Cloudflare Pages; pre-rendered to static HTML for GitHub Pages
- Forms are front-end only (show a confirmation, send nothing)

**Demo content:** the company, team, projects, testimonials and contact details are placeholders.
Every page shows a demo banner and is set to `noindex`.

## Original source (`source/`)

The original Hono + Vite project for Cloudflare Pages, as exported from the AI builder:

```
cd source
npm install
npm run dev      # local dev server
npm run deploy   # build + deploy to Cloudflare Pages (needs a Cloudflare account)
```

All page content lives in `source/src/index.tsx`. The live GitHub Pages site (repo root) is a
static pre-render of these pages, plus the demo banner and `noindex`.
