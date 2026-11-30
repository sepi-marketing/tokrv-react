# Tok RV Village Campground & Cabins — tokrv.net (React rebuild)

Redesign of https://tokrv.net/ (WordPress/Elementor) as a fast static React site. Every original URL, heading
(at its original level), paragraph, image, caption and video is kept; only the layout and interactions are new.

- **Stack:** React 19, Vite 8, React Router 8, Motion 14 (animations), Lenis (smooth scroll), Lottie (review stars)
- **Output:** every route prerendered to static HTML (`dist/<path>/index.html`) + `sitemap.xml`, `robots.txt`, `404.html`
- **Media:** self-hosted in `public/media/` (WebP + mobile sizes, H.264 1080p/720p video); full-size originals in `_migration/originals/`
- **Audit:** see [AUDIT.md](AUDIT.md)

## Develop

```bash
npm install
npm run dev            # http://localhost:5176
npm run build          # build + prerender to dist/
npm run verify:content # check every original heading/paragraph/image is on the built pages
```

Node 22.22+.

## Where things live

| | |
|---|---|
| `src/data/content.js` | all page copy, verbatim from the WordPress pages |
| `src/data/site.js` | phones, email, address, menu, booking link, footer badges |
| `src/data/media.json` | original upload path → optimized files (generated) |
| `src/pages/*` | one component per page |
| `scripts/` | migration pipeline (crawl → dump → download → optimize → transcode) and prerender/verify |

## Configuration (`.env`, or repository *Variables* for the GitHub Pages build)

| Variable | Purpose |
|---|---|
| `VITE_CONTACT_FORM_ENDPOINT` | JSON form endpoint (Formspree, Web3Forms, …). Empty = opens the visitor's mail app to camp@tokrv.net |
| `VITE_GTAG_ID` | Google tag (`GT-WBTXVD6` on the old site). Empty = no analytics |
| `BASE_PATH` / `SITE_URL` | set by the Pages workflow; leave unset when serving tokrv.net from `/` |

## Deploy

Every push to `main` builds, runs the content check and deploys to GitHub Pages
(`.github/workflows/deploy.yml`). To serve it on tokrv.net, add the custom domain in the repo's Pages settings
and point DNS at GitHub Pages; the workflow then builds for `/` automatically.
