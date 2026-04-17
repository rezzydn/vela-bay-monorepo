# Vela Bay — multi-site monorepo

10 Astro sites sharing one content source. Each site deploys as its own Vercel project with its own domain.

## Layout

```
packages/content/   shared copy, stats, features, locations, gallery, seo
sites/vela-bay-<id>/  one Astro app per site; per-site branding in site.config.ts
```

## Workflow

- **Content change (all 10 sites)**: edit `packages/content/src/*.ts` → push → all 10 Vercel projects rebuild.
- **Branding change (one site)**: edit `sites/<site>/site.config.ts` (or drop assets in `sites/<site>/public/`) → push → only that site rebuilds, thanks to each Vercel project's Ignored Build Step.

## Local dev

```
npm install
npm run dev:one        # vela-bay-one on http://localhost:4321
npm run dev:patricia   # etc
npm run build          # builds all 10
```

## Vercel setup per site

- Root Directory: `sites/vela-bay-<id>`
- Install Command: `cd ../.. && npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Ignored Build Step: `git diff --quiet HEAD^ HEAD -- ../../packages/content sites/vela-bay-<id>`
