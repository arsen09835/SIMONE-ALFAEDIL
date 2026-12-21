# Alfa Restauri Firenze — deployment

This repository contains the complete editable site source and the production static build of the GitHub edition of Alfa Restauri Firenze, independently updated from the version 36 baseline.

## Deploy the exact current version

Use a static site hosting service. Publish directory: `dist`. No build command is required: the production HTML, JavaScript, CSS, fonts, and images are already included. The same static files are also mirrored at the repository root for compatibility with the earlier root-directory static hosting setup.

Serve the site at the root of its host or custom domain, not under a URL subdirectory. To preview locally:

```sh
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173/.

## Edit the source

The React application is in `apps/client/src` and the public assets are in `apps/client/public`. The source uses pnpm workspaces. To rebuild with the same production pipeline:

```sh
pnpm install --frozen-lockfile
cd apps/client
pnpm exec vite build --mode production
NODE_ENV=production node scripts/prerender.mjs
```

The build will be in `apps/client/dist`. Publish it directly or synchronize it into both `dist` and the repository-root static files; keep the two static copies in sync.

Original host-specific project metadata is not required for standalone hosting and is intentionally excluded.
