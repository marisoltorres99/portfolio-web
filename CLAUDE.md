# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal site for Marisol Torres that promotes her development services for businesses (it started as a portfolio): a single-page site built with React 19 + Vite 8 (plain JavaScript/JSX, no TypeScript, no router, no state management). Deployed on Vercel. Content and identifiers (props, variables, CSS classes) are written in Spanish — keep that convention.

## Commands

```bash
npm install       # install dependencies
npm run dev       # Vite dev server with HMR
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint (flat config in eslint.config.js)
```

There is no test suite.

## Architecture

- `index.html` → `src/main.jsx` (mounts `<App />` in StrictMode, imports global `index.css`) → `src/App.jsx`.
- `App.jsx` holds the whole page layout and most of the content directly: the "Sobre mí", "Servicios" and "Demos" sections are inline JSX, not separate components. "Sobre mí" is a vertical timeline (`ol.linea-tiempo` with `li.hito` items; the last one is `hito-actual`, filled dot) that also holds the education info — there is no separate "Educación" section.
- Projects are demos tied to services: the hardcoded `proyectos` array in `App.jsx` (`id`, `servicio` — the id of a `servicios` entry, `titulo`, `descripcion`, `tecnologias`, `imagen`, `demo`, optional `github`) currently has two demos ("Sistema de Turnos", service 1, and "Gestión de Stock", service 2). The "Demos" section (`id="demos"`; the code still calls them `proyectos`/`ProjectCard`) renders one group per service (`id="demos-servicio-{id}"`) with its demos as `ProjectCard`s, or a "Demo en desarrollo" placeholder; each service card shows "Ver demo" (linking to its group) or "Demo próximamente". To add a demo, add an entry with the right `servicio` and import its screenshot from `src/assets/`.
- `src/components/` contains `Navbar`, `Hero`, `ProjectCard`, `Footer`; each has a co-located `.css` file it imports itself. Page-level section styles live in `src/App.css`.
- Services ("Servicios" section, `id="servicios"`) come from a hardcoded `servicios` array in `App.jsx` (`id`, `icono` — a `lucide-react` component, `titulo`, `descripcion`) rendered as cards; its closing button links to `#contacto`. A final "idea" banner (`.idea-section`, after "Demos") invites custom-system requests and also links to `#contacto`.
- Navigation is anchor-based: Navbar links point to `#servicios`, `#demos` and `#contacto` (the `id` on the `Footer`). Renaming those section ids breaks the nav.
- Styling: fixed dark theme with hardcoded colors (no CSS variables): backgrounds `#121212`/`#1e1e1e`, borders `#2c2c2c`, text `#cfcfcf`, headings `white`, accent `#8b5cf6` with hover `#7c3aed`. `src/index.css` only holds base styles (system font stack, 18px root size, `h1`/`h2`/`p` margins reset, `color-scheme: dark`). Content sections share padding and `h2` styles via a grouped rule at the top of `App.css`; `.seccion-etiqueta` is the small violet uppercase label above a title. Mobile overrides live in the `@media (max-width: 768px)` block at the end of `App.css` — keep it last so it wins. Hero, the idea banner and the footer are centered; content sections are left-aligned.
- Icons come from `lucide-react`. The Hero buttons are "Ver servicios" (`#servicios`) and "Contactame" (`#contacto`, `.hero-boton-secundario`, outlined). Contact info (email, WhatsApp, city) and social links (GitHub, LinkedIn, `.footer-redes`) are hardcoded in `Footer.jsx`.
- `src/assets/` holds the demo screenshots (`gestion-turnos.png`, `gestion-stock.png`) plus unused Vite template images (`hero.png`, `react.svg`, `vite.svg`).
