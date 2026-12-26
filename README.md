<div align="center">

# Eunchan Hwang: Portfolio

**An interactive 3D story about medical-imaging AI and 3D-printed prosthetics**

[Eunchan Hwang](https://eunchan.dev)

<a href="https://eunchan.dev/"><img alt="Live site: eunchan.dev" src="https://img.shields.io/badge/Live%20site-eunchan.dev-0B4F8A?style=flat-square"></a>
<a href="https://eunchan.dev/Eunchan_Hwang_Resume_CV.pdf"><img alt="Résumé: PDF" src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-555555?style=flat-square"></a>

<img src="docs/home.webp" alt="Home page: the name Eunchan Hwang beside a 3D-printed prosthetic hand" width="100%">

</div>

**In short:** my portfolio. The home page is a scroll story in which one particle cloud becomes a prosthetic hand, a globe, a mouse scan, a chest X-ray, a DNA helix and a CT.

**Built with** TypeScript · React · Vite · Tailwind CSS · Three.js (React Three Fiber) · Bun

## Highlights

- **Drawn from real data:** the mouse, X-ray and CT come from public research scans, credited in `public/scans/CREDITS.txt`.
- **Lite mode** replaces the 3D with still illustrations.
- **Self-contained:** everything needed to build and host it lives in this repo.

## How it works

One shared WebGL canvas draws every 3D scene. Text, links and projects live in a single file, `src/data/content.ts`. Every push to `main` tests, builds and publishes the site to GitHub Pages, with each page's text already in the HTML.

## Getting started

```sh
bun install
bun run dev        # http://localhost:8080
bun run test
bun run build      # output in dist/
```

Dependencies are locked in `bun.lock`, so use [Bun](https://bun.sh) (`package-lock.json` is stale).

<details>
<summary><b>Deployment and images</b></summary>

<br>

The workflow is `.github/workflows/deploy.yml`. `bun run build:pages` also writes the finished HTML of every page, so text shows before the JavaScript arrives.

- `BASE_PATH`: sub-path the site is served from (set by the workflow; `/` by default)
- `VITE_SITE_URL`: public URL used for canonical and social tags (default in `.env`)

With a custom domain, GitHub Pages serves from `/` and both values adjust on their own.

To add images, store new WebP files in `public/__l5e/assets-v1/` and add their pointers under `src/assets/`. Run `python3 scripts/optimize-images.py` to make the AVIF sizes, and `bun run sync-assets` to check the local files against the pointers. Set `ASSET_HOST` to an asset origin when restoring missing files from an existing mirror.

</details>

## Project structure

```
src/data/content.ts      all text, links, awards, publications and projects
src/components/signal/   page sections, story text, navigation, footer
src/components/stage/    the 3D scenes
public/scans/            scan data for the 3D, made by scripts/bake-scans.py
src/assets/              pointers to images in public/__l5e/assets-v1/
```

---

<div align="center">

Questions or bugs? [Open an issue](https://github.com/danielh325/eunchan/issues). If this helped you, a star helps others find it.

**[Eunchan Hwang](https://eunchan.dev)** · BME + CS at Duke<br>
[GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
