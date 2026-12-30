# GitHub Deployment Guide — Roseglass Atelier

This project is configured for free static hosting on **GitHub Pages** using `.github/workflows/deploy-pages.yml` and `vite.config.ts`.

## Target Repository
- **Owner**: `tanvirnawaj61-oss`
- **Repository Name**: `antigravity-birthday-wish-test-`
- **GitHub Actions Build Base**: `/antigravity-birthday-wish-test-/` (local dev/preview uses `./`)

## How Deployment Works
1. Any push to `main` triggers **Deploy to GitHub Pages** (`.github/workflows/deploy-pages.yml`).
2. GitHub Actions installs dependencies via `npm ci`, runs `npm run build -- --base=/antigravity-birthday-wish-test-/`, and uploads `dist/`.
3. **Settings → Pages → Source** uses **GitHub Actions**, publishing the live site at:
   `https://tanvirnawaj61-oss.github.io/antigravity-birthday-wish-test-/`
