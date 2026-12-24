# Eunchan Hwang — portfolio

Personal portfolio site. Vite + React + TypeScript + Tailwind + shadcn/ui.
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
- `src/components/signal/` — page sections, particle story, navigation, footer
- `src/assets/**/*.asset.json` — pointers to images; the image files are in `public/__l5e/assets-v1/`
- `public/` — résumé PDF, favicon, social preview image

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes to GitHub Pages.

- `BASE_PATH` — sub-path the site is served from (set automatically by the workflow; `/` by default)
- `VITE_SITE_URL` — public URL used for canonical and social tags (default in `.env`)

With a custom domain, GitHub Pages serves from `/` and both values adjust on their own.

## Images

Store new WebP files in `public/__l5e/assets-v1/` and add their pointers under `src/assets/`.
Run `bun run sync-assets` to verify the local files against the pointers.
Set `ASSET_HOST` to an asset origin when restoring missing files from an existing mirror.
