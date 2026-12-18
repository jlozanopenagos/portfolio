# Portfolio - Astro + Tailwind

Personal portfolio website built with Astro and Tailwind CSS, focused on presenting profile, experience, and projects in a clean and multilingual format.

## General Description

This project is a modern personal portfolio for & by Julian Lozano.

Main goals:
- Present professional profile and contact channels.
- Show academic/professional experience in a timeline-like format.
- Showcase selected projects with links, repository, images, and tags.
- Support multiple languages (English, Spanish, French).
- Provide light/dark/system theme switching.

Tech stack:
- Astro 6
- Tailwind CSS 4
- TypeScript
- Astro i18n routing

## Project Structure

```text
portfolio/
|- public/
|  |- projects/                 # Static images used by project cards
|- src/
|  |- assets/                   # Local assets
|  |- components/               # Reusable Astro UI components
|  |  |- icons/                 # SVG/icon Astro components
|  |  |- Hero.astro             # Main presentation section
|  |  |- Header.astro           # Navigation + language + theme controls
|  |  |- Projects.astro         # Project listing section
|  |  |- Experience.astro       # Experience section
|  |  |- ...
|  |- data/                     # Localized JSON content for projects/experience
|  |  |- projects.en.json
|  |  |- projects.es.json
|  |  |- projects.fr.json
|  |  |- experience.en.json
|  |  |- experience.es.json
|  |  |- experience.fr.json
|  |- i18n/                     # Locale config, dictionary and helpers
|  |  |- config.ts
|  |  |- ui.ts
|  |  |- utils.ts
|  |- layouts/
|  |  |- Layout.astro           # Global shell, metadata, theme init, transitions
|  |- pages/
|  |  |- index.astro            # Root entry page
|  |  |- [locale]/index.astro   # Locale route page (en/es/fr)
|  |- styles/
|  |  |- global.css             # Global Tailwind and shared styles
|- astro.config.mjs             # Astro config, i18n, integrations
|- tsconfig.json
|- package.json
```

## How Routing and i18n Work

- Locales are defined in `src/i18n/config.ts` as `en`, `es`, `fr`.
- Locale dictionaries live in `src/i18n/ui.ts`.
- Helper utilities in `src/i18n/utils.ts` detect locale from URL path and generate locale-safe routes.
- Astro i18n is configured in `astro.config.mjs` with prefixed default locale, so URLs are:
	- `/en/`
	- `/es/`
	- `/fr/`

## Theme and UI Behavior

- Theme options: light, dark, system.
- Theme preference is persisted in localStorage under `theme`.
- Initial theme is applied in `Layout.astro` before first paint to reduce flash.
- Theme selector is in `src/components/ThemeToggle.astro`.
- Header includes:
	- Section navigation
	- Language switcher
	- Theme toggle menu

## Content Editing Guide

To update portfolio content:

- Hero text and general UI labels:
	- Edit translation keys in `src/i18n/ui.ts`.

- Experience section content:
	- Edit `src/data/experience.en.json`, `src/data/experience.es.json`, `src/data/experience.fr.json`.

- Projects section content:
	- Edit `src/data/projects.en.json`, `src/data/projects.es.json`, `src/data/projects.fr.json`.
	- Add/update project images in `public/projects/`.
	- Multiple images for a project carousel can be added either by:
		1. Placing numbered files with the same base name (e.g. `tmv-1.webp`, `tmv-2.webp`) or inside a matching subfolder (`public/projects/tmv/01.webp`, `02.webp`) — auto-discovered across all locales without editing JSON files.
		2. Defining an explicit `"images": ["/projects/...", "/projects/..."]` array on the project entry in `src/data/projects.*.json`.

Tip: keep the same data structure across all locale JSON files to avoid rendering issues.

## Important Notes

- The project uses Astro View Transitions (`ClientRouter`) for smooth navigation.

- Sitemap and robots.txt are generated via `@astrojs/sitemap` and `astro-robots-txt` integrations.

