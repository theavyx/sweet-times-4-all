# Sweet Times 4 All — Deployment (AVYX)

## Architecture
Claude dev → private Git repo → Cloudflare Pages → custom domain → GoHighLevel CRM

## Cloudflare Pages build settings
| Setting | Value |
|---|---|
| Framework preset | None (or Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(leave blank)* |
| Node version | 20 (pinned via `.nvmrc` / `.node-version`) |
| Install command | `npm ci` (auto-detected) |

## Environment variables
**None required.** The project builds and runs with zero env vars.

## SPA routing
`client/public/_redirects` contains `/*  /index.html  200`, copied to `dist/` on build.

## Assets
All production images are local under `client/public/images/`. No external
image host is required. Two manifest entries have no supplied original and are
not rendered by any component:
  - client/public/images/packages/IMG_1864.PNG  (images.packages.cincoDeMayo)
  - client/public/images/services/IMG_1873.PNG  (images.services.cottonCandyArt)
Drop those files in if they are ever recovered; no code change needed.

## Known optimisation debt (post-parity)
Image payload is ~168 MB of source PNGs. Convert to WebP/AVIF and resize before
heavy production traffic. Deliberately NOT done during migration to preserve parity.

## Local development
npm install && npm run dev      # http://localhost:3000
npm run build && npm run preview

## Asset provenance note (IMPORTANT)
The supplied originals are iPhone screenshots of Canva, including status bar,
Canva browser chrome, slideshow nav and toolbar. The live site serves
chrome-stripped versions. 82 installed assets were auto-cropped to the flyer
content band and verified against live screenshots.

FOUR assets could NOT be auto-cropped and still contain phone chrome:
  packages/IMG_1868.PNG   budget/IMG_1933.PNG
  misc/IMG_1906.PNG       misc/IMG_1932.PNG
Crop these manually to the flyer content before launch.
