# PINK ÉLÉGANCE — The Roseglass Atelier

> *"A Private World of Memories, Love & Art."*

A static React 19 + TypeScript + Vite + Three.js interactive birthday experience organized across **four development phases** (21 chapters total). Zero paid APIs, zero backend, and zero subscription services required.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Production build & preview:

```powershell
npm.cmd run build
npm.cmd run preview
```

## Personalization & Content Configuration

All personal content is centralized — no React component edits are needed:

| File | Purpose |
|---|---|
| `src/data/siteConfig.ts` | Brand metadata, recipient/sender placeholders, Secret Invitation, Love Letter, optional audio paths |
| `src/data/memories.ts` | Memory photos, four frame families, gallery walls, captions, dates, secret backside notes |
| `src/data/scrapbook.ts` | Two-page scrapbook spreads, handwritten notes, stamps, pressed flower accents |
| `src/data/dreamWorld.ts` | Cupid's Dream, Sakura Garden, Birthday Celebration, Wish/Voice, Music Box, Love Meter, Artist Atelier copy |
| `src/data/reasons.ts` | Jar of a Thousand Reasons notes, categories, and paper tones |
| `src/data/giftInventory.ts` | Gift inventory statuses (`planned`, `optional`, `purchased`, `confirmed`), reveal styles, real photos |
| `src/data/finalExperience.ts` | Grand Gift Gateway, Collection heading, Final Birthday Letter paragraphs, Grand Finale closing copy |

See [PERSONAL_CONTENT_GUIDE.md](PERSONAL_CONTENT_GUIDE.md) and [public/assets/ASSET_GUIDE.md](public/assets/ASSET_GUIDE.md) for full personalization, photo upload, and gift confirmation instructions.

## Confirmed Gift Authenticity Rule

Only gifts in `src/data/giftInventory.ts` that satisfy **both** conditions appear publicly in Chapters XVIII & XIX:
1. `status === 'confirmed'`
2. `imagePath` points to a real photograph under `public/assets/gifts/`

## Deploying to GitHub Pages (Free Static Hosting)

This project is preconfigured in `vite.config.ts` (`base: '/pink-elegance-roseglass-atelier/'` in GitHub Actions, `'./'` locally) and includes `.github/workflows/deploy-pages.yml`. See [GITHUB_DEPLOYMENT_GUIDE.md](GITHUB_DEPLOYMENT_GUIDE.md), [GITHUB_UPLOAD_GUIDE.md](GITHUB_UPLOAD_GUIDE.md), and [SITE_LINKS.md](SITE_LINKS.md).
