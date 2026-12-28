# Chitvan Singhal — Portfolio v2 (AI & Software Engineer)

A modernized, responsive portfolio built in a standalone directory (`portfolio-web-2`) using the same core React tech stack as `portfolio-web`:

- **React 18** (`react-scripts` 5.0.1)
- **GSAP 3.13** (`ScrollTrigger` with `gsap.context()` cleanup & `prefers-reduced-motion` support)
- **FontAwesome 7**
- **React Router / `react-router-hash-link`**
- **Custom GPU-Accelerated Cursor** (fine-pointer desktop only, zero React re-renders)
- **Custom CSS Design System** (obsidian dark default + optional crisp light mode persisted in `localStorage`)

## Key Features

- **Dark / Light Mode Toggle**: Zero-flash theme switching in the navbar, mobile drawer, and `⌘K` command palette.
- **Interactive AI Hero Console**: Switch between `inference.graph` (clickable 4-stage AI pipeline with animated packets), `metrics.log` (verified outcome bars), and `profile.json` (copyable developer manifest).
- **Systems Blueprint Section**: Interactive 4-stage production AI lifecycle linking directly to shipped projects.
- **Filterable Work Grid & Case-Study Modal**: Filter by category (`AI & ML`, `Full-Stack & Web`, `Automation`) and company, with rich case-study modals detailing architecture flow, highlights, and tech stack.
- **Interactive Career Timeline**: Desktop sticky rail timeline + smooth mobile accordion.
- **Dynamic Tech Stack Matrix**: Displays exact project usage counts across the stack.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Keyboard navigation to sections, case studies, theme toggle, contact copy actions, and social links.
- **GitHub Pages–Ready Contact Composer**: Pre-filled **Open in Gmail** + **Copy Draft** + `mailto:` fallback out of the box (plus optional `contactFormEndpoint` in `src/data/portfolioData.js` for direct in-page sending via Formspree).

## Local Development

```bash
nvm use 22
npm install
npm start
```

## Production Build & Tests

```bash
CI=true npm test
npm run build
```

## Deploy to GitHub Pages

`portfolio-web-2` builds with `"homepage": "https://Chitvan-SoftDev.github.io/portfolio-web"` and publishes `build/` to the `gh-pages` branch of `Chitvan-SoftDev/portfolio-web.git` — keeping both source folders preserved on GitHub while serving v2 at the existing live URL:

```bash
npm run deploy
```

> Do not run `npm run deploy` from the old `portfolio-web` directory afterward, or it will overwrite the live site with v1.
