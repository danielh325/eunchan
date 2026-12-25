<div align="center">

# Eunchan Hwang: Portfolio

**An interactive 3D story about medical-imaging AI and 3D-printed prosthetics**

<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
<img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=white">
<img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white">
<img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white">
<img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">

[Live site](https://eunchan.dev/) · [Résumé](https://eunchan.dev/Eunchan_Hwang_Resume_CV.pdf)

<img src="docs/home.webp" alt="Home page: the name Eunchan Hwang beside a 3D-printed prosthetic hand" width="100%">

</div>

## Overview

My portfolio. The home page is a scroll story in which one particle cloud becomes a prosthetic hand, a globe, a mouse scan, a chest X-ray, a DNA helix and a CT.

## Highlights

- **Drawn from real data:** the mouse, X-ray and CT come from public research scans, credited in `public/scans/CREDITS.txt`.
- **Lite mode** replaces the 3D with still illustrations.
- **Self-contained:** everything needed to build and host it lives in this repo.

## Tech stack

TypeScript · React · Vite · Tailwind CSS · shadcn/ui · Three.js (React Three Fiber) · Bun

## Getting started

```sh
bun install
bun run dev        # http://localhost:8080
bun run test
bun run build      # output in dist/
```

Dependencies are locked in `bun.lock`, so use [Bun](https://bun.sh) (`package-lock.json` is stale).

## Project structure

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

`bun run build:pages` also writes the finished HTML of every page, so text shows before the JavaScript arrives.

## Images

Store new WebP files in `public/__l5e/assets-v1/` and add their pointers under `src/assets/`.
Run `python3 scripts/optimize-images.py` to make the AVIF sizes, and `bun run sync-assets` to verify the local files against the pointers.
Set `ASSET_HOST` to an asset origin when restoring missing files from an existing mirror.

---

<div align="center">

**Eunchan (Daniel) Hwang** · BME + CS at Duke

[Portfolio](https://eunchan.dev/) · [GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
