# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Company landing page for Sumus, a software company based in Colima that builds software products such as [wallet.sumus.mx](https://wallet.sumus.mx). Next.js 14 (App Router), React 18, plain JavaScript/JSX (no TypeScript). Deployed on Vercel.

## Commands

```bash
npm install      # dependencies (npm; package-lock.json is committed)
npm run dev      # dev server at http://localhost:3000
npm run build    # production build — the main correctness check
npm run start    # serve the production build
npm run lint     # next lint
```

There is no test suite. ESLint is not configured yet (no `.eslintrc`, no `eslint` dependency), so `npm run lint` will launch Next's interactive setup prompt on first run rather than linting.

## Architecture

- `app/` — App Router. `layout.jsx` sets site metadata, loads the Oswald font via `next/font/google` on `<body>`, and imports the single global stylesheet. `page.jsx` is the home page.
- `assets/images/` — images imported statically into components (e.g. `import img from "@/assets/images/sumus.png"` for `next/image`). `public/` only holds unused Next.js boilerplate SVGs.
- `@/*` path alias maps to the repo root (`jsconfig.json`).

### Styling

Styling is SCSS-first with Tailwind layered in, all compiled through one entry point: `assets/stylesheets/main.scss`, imported once in `app/layout.jsx`. It follows a 7-1-style partial layout:

- `vendors/_tailwind.scss` — the `@tailwind` directives (Tailwind runs via PostCSS, `postcss.config.mjs`)
- `layout/` — global/body and layout classes such as `.container`
- `abstracts/_mixins.scss` — responsive breakpoint mixins (`tablet` 768px, `tabletLg` 1024px, `desktop` 1440px, `desktopLg` 1600px), mobile-first `min-width`
- `components/` — per-component partials (e.g. `_home.scss`)

New partials must be added to `main.scss`. Partials using the breakpoint mixins must be imported after `abstracts/mixins` (components are, layout currently is not). Tailwind's `content` globs cover `app/`, `components/`, and `pages/`.
