# Utkarsha Ramchandra Ghanvat — Developer Portfolio

A responsive, card-based developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**, featuring an orange-and-white color palette, an enlarged profile portrait, and left-to-right page slide navigation.

## Features

- **Left-to-Right Page Slides** with keyboard arrow support, mobile touch swipe, progress bar, and an optional **All Cards** scroll view toggle.
- **Orange & White Tailwind CSS Design System** with clean, responsive cards across mobile, tablet, and desktop.
- **Centralized Resume Data** in `src/data/portfolioData.js` for effortless updates.
- **Downloadable Resume PDF** (`public/resume.pdf`) and **Enlarged Profile Portrait** (`src/assets/profile.jpg`).
- **GitHub Actions CI & Vercel Ready** (`.github/workflows/ci.yml` and `vercel.json`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Automated GitHub + Vercel Deployment

1. Create a new repository on GitHub (`https://github.com/Utkarsha117`) and push this project to `main`.
2. In [Vercel](https://vercel.com), click **Add New Project** and import your GitHub repository.
3. Vercel automatically detects **Vite** (`npm run build` -> `dist`) and uses `vercel.json`.
4. Every future push to `main` automatically deploys to production, and pull requests receive preview URLs.
