# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio for Marisol Torres: a single-page site built with React 19 + Vite 8 (plain JavaScript/JSX, no TypeScript, no router, no state management). Deployed on Vercel. Content and identifiers (props, variables, CSS classes) are written in Spanish — keep that convention.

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
- `App.jsx` holds the whole page layout and most of the content directly: the "Sobre mí", "Educación", "Proyectos" and "Tecnologías" sections are inline JSX, not separate components.
- Projects are defined as a hardcoded `proyectos` array in `App.jsx` (`id`, `titulo`, `descripcion`, `tecnologias`, `imagen`, `github`, `demo`) and rendered through `ProjectCard`. To add a project, add an entry there and import its screenshot from `src/assets/`.
- `src/components/` contains `Navbar`, `Hero`, `ProjectCard`, `Footer`; each has a co-located `.css` file it imports itself. Page-level section styles live in `src/App.css`.
- Navigation is anchor-based: Navbar links point to `#proyectos`, `#tecnologias` and `#contacto` (the `id` on the `Footer`). Renaming those section ids breaks the nav.
- `src/index.css` defines the global CSS custom properties (`--text`, `--accent`, `--bg`, etc.) with a `prefers-color-scheme: dark` override; reuse these variables instead of hardcoding colors.
- Icons come from `lucide-react`.
