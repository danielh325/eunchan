<div align="center">

# Eunchan Hwang's portfolio

The code for [eunchan.dev](https://eunchan.dev)

<a href="https://eunchan.dev/"><img alt="Live site: eunchan.dev" src="https://img.shields.io/badge/Live%20site-eunchan.dev-0B4F8A?style=flat-square"></a>
<a href="https://eunchan.dev/Eunchan_Hwang_Resume_CV.pdf"><img alt="Résumé: PDF" src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-555555?style=flat-square"></a>

<img src="docs/home.webp" alt="Home page: the name Eunchan Hwang beside a 3D-printed prosthetic hand" width="100%">

</div>

This is my portfolio site. As you scroll the home page, one cloud of particles turns into a prosthetic hand, a globe, a mouse scan, a chest X-ray, a DNA helix and a CT.

The mouse, X-ray and CT are drawn from public research scans, credited in `public/scans/CREDITS.txt`. If your device is slow, lite mode swaps the 3D for still pictures.

I built it with TypeScript, React, Vite, Tailwind CSS, Three.js (through React Three Fiber) and Bun.

## How it works

All the 3D scenes share one WebGL canvas. The text, links and projects are in one file, `src/data/content.ts`. When I push to `main`, GitHub tests the site, builds it and publishes it to GitHub Pages, with each page's text already in the HTML.

## Getting started

```sh
bun install
bun run dev        # http://localhost:8080
bun run test
bun run build      # output in dist/
```

Use [Bun](https://bun.sh), because the versions are locked in `bun.lock` and `package-lock.json` is out of date.

<details>
<summary>Deployment and images</summary>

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

If something is broken, [open an issue](https://github.com/danielh325/eunchan/issues).

[Eunchan Hwang](https://eunchan.dev), BME and CS at Duke<br>
[GitHub](https://github.com/danielh325) | [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) | [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) | [Email](mailto:eunchan.hwang@duke.edu)

</div>
