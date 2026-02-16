# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (starts on localhost:3000)
- **Build:** `npm run build`
- **Lint:** `npm run lint` (ESLint with Next.js core-web-vitals and TypeScript rules)

No test framework is configured.

## Architecture

This is a single-page portfolio site built with **Next.js 16** (App Router), **TypeScript**, and **Tailwind CSS v4**.

### Structure

- `src/app/` — Next.js App Router: root layout, single page, global CSS
- `src/components/` — Section components (Hero, About, Skills, Experience, Projects, Contact, Footer, Navbar)

### Key Patterns

- **Single page, multi-section layout:** `page.tsx` composes all section components vertically. Navigation uses hash anchors (#about, #skills, etc.).
- **Server components by default:** Only `Navbar.tsx` uses `"use client"` for mobile menu state. All other components are server components.
- **Static data:** All content (skills, jobs, projects) is hardcoded as constants within components — no API or database.
- **Import alias:** `@/*` maps to `./src/*`

### Styling

- Tailwind CSS v4 via `@tailwindcss/postcss`
- CSS custom properties defined in `globals.css` for theming (background, foreground, primary, muted, border, card colors)
- Dark mode via CSS `prefers-color-scheme` media query
- Fonts: Geist (sans) and Geist Mono loaded via `next/font/google` in `layout.tsx`
