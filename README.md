# Nawfil Khan — Graphic Designer Portfolio

Editorial "portfolio issue" site for Nawfil Khan, built with React and Vite.

## Stack

- React 18 + Vite 5 (no UI framework, no animation library, no WebGL)
- Pure CSS sky, clouds, sun rays, marquees and lanyard badge
- Local optimized WebP artwork (`public/work/full` for lightbox, `public/work/thumb` for grids)

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated into `dist/`.

## Structure

- `src/App.jsx` — page composition
- `src/data/portfolioData.js` — copy, projects, archive works, brands, process drawers, chapters
- `src/data/imageDims.js` — intrinsic artwork dimensions (prevents layout shift)
- `src/components/` — Navbar, Hero, Lanyard, Intro, WorkSection, BrandLogoLoop, GridMotion, ProcessSection, AboutSection, ContactSection, Lightbox, SkyBackdrop, Reveal
- `src/index.css` — all styling
