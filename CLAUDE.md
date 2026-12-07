# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Company landing page for Sumus, a software company based in Colima that builds software products such as [wallet.sumus.mx](https://wallet.sumus.mx). Next.js 16 (App Router, Turbopack for dev and build), React 19, Node ≥ 20.9, plain JavaScript/JSX (no TypeScript). Deployed to GitHub Pages at sumus.mx (custom domain) by `.github/workflows/deploy.yml`: every PR runs lint + build; pushes to `main` also deploy.

## Commands

```bash
npm install      # dependencies (npm; package-lock.json is committed)
npm run dev      # dev server at http://localhost:3000
npm run build    # static export to ./out — the main correctness check
npm run lint     # eslint . (flat config in eslint.config.mjs, eslint-config-next core-web-vitals)
```

There is no test suite. `next lint` no longer exists in Next 16; lint runs through the ESLint CLI directly.

## Architecture

The site is a fully static export (`output: "export"` in `next.config.mjs`) because GitHub Pages only serves files. Nothing that needs a server works: no API routes, Server Actions, middleware, ISR, cookies/headers, or dynamic routes without `generateStaticParams`. Metadata routes like `app/manifest.js` need `export const dynamic = "force-static"`, and `next/image` runs with `images.unoptimized`.

- `app/` — App Router. `layout.jsx` sets site metadata, loads the Oswald font via `next/font/google` on `<body>`, and imports the single global stylesheet. `page.jsx` is the home page. Favicons and mobile icons use Next file conventions in `app/` (`favicon.ico`, `icon.svg`, `apple-icon.png`, `manifest.js` → `/manifest.webmanifest`, which points to `public/icons/`), all copied from `sumus-branding/icons/`. Turbopack rejects `.ico` files whose embedded PNGs lack an alpha channel; `app/favicon.ico` was re-encoded as RGBA for that reason.
- `assets/images/` — images imported statically into components (e.g. `import img from "@/assets/images/sumus.png"` for `next/image`). `public/icons/` holds the PWA manifest icons; the other files in `public/` are unused Next.js boilerplate SVGs.
- `@/*` path alias maps to the repo root (`jsconfig.json`).
- `sumus-branding/` — Sumus brand kit (logos, icons, palette, fonts, references), documented in its own `README.md`. Use it as the source for brand colors, logos and favicons. `references/third-party/` (the agency-signed launch story) is intentionally kept out of the repo.

### Styling

Styling is SCSS-first with Tailwind layered in, all compiled through one entry point: `assets/stylesheets/main.scss`, imported once in `app/layout.jsx`. It follows a 7-1-style partial layout:

- `vendors/_tailwind.scss` — the `@tailwind` directives (Tailwind runs via PostCSS, `postcss.config.mjs`)
- `layout/` — global/body and layout classes such as `.container`
- `abstracts/_mixins.scss` — responsive breakpoint mixins (`tablet` 768px, `tabletLg` 1024px, `desktop` 1440px, `desktopLg` 1600px), mobile-first `min-width`
- `components/` — per-component partials (e.g. `_home.scss`)

New partials must be added to `main.scss` with `@use` (Sass `@import` is deprecated). Module scope applies: a partial that needs the breakpoint mixins must `@use '../abstracts/mixins' as *;` itself. Tailwind's `content` globs cover `app/`, `components/`, and `pages/`.
