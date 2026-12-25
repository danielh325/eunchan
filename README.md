# Eunchan Hwang — portfolio

**Live: https://danielh325.github.io/eunchan/**

![Home page: the name Eunchan Hwang beside a 3D-printed prosthetic hand](docs/home.webp)

An interactive 3D portfolio. The home page is a scroll story in which one particle cloud becomes a prosthetic hand, a globe, a mouse scan, a chest X-ray, a DNA helix and a CT.
The mouse, X-ray and CT are drawn from public research scans, credited in `public/scans/CREDITS.txt`.

Built with Vite, React, TypeScript, Tailwind and Three.js (React Three Fiber). Lite mode replaces the 3D with still illustrations.
Everything needed to build and host it lives in this repository; no Lovable account is required.

## Run locally

```sh
bun install
bun run dev        # http://localhost:8080
bun run test
bun run build      # output in dist/
```

Dependencies are locked in `bun.lock`, so use [Bun](https://bun.sh) (`package-lock.json` is stale).

## Where things are

- `src/data/content.ts` — all text, links, awards, publications and projects
- `src/components/signal/` — page sections, story text, navigation, footer
- `src/components/stage/` — the 3D: one shared WebGL canvas and everything drawn in it
- `public/scans/` — scan data for the 3D, made by `scripts/bake-scans.py`
- `src/assets/**/*.asset.json` — pointers to images; the image files are in `public/__l5e/assets-v1/`
- `public/` — résumé PDF, favicon, social preview image

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes to GitHub Pages.

- `BASE_PATH` — sub-path the site is served from (set automatically by the workflow; `/` by default)
- `VITE_SITE_URL` — public URL used for canonical and social tags (default in `.env`)

With a custom domain, GitHub Pages serves from `/` and both values adjust on their own.

## Images

Store new WebP files in `public/__l5e/assets-v1/` and add their pointers under `src/assets/`.
Run `python3 scripts/optimize-images.py` to make the AVIF sizes, and `bun run sync-assets` to verify the local files against the pointers.
Set `ASSET_HOST` to an asset origin when restoring missing files from an existing mirror.
