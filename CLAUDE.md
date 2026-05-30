# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`gabrielebalog-blog` is a statically-exported **Next.js 14** blog (App Router) about digital
education and "brain rot" (digital cognitive decline). The site, content, and UI copy are in
**Italian** (`<html lang="it">`). The author is Gabriele Balog (https://gabrielebalog.com).

The repository also contains a large, **separate legacy subproject** under `wordpress-tabula-rasa/`
(a WordPress theme plus the "TARES" AI tutoring system, written in PHP/vanilla JS). That code is
**not part of the Next.js build** and is not exercised by the npm scripts below. Unless a task
explicitly mentions WordPress, TARES, or PHP, work only in the Next.js app (`src/`, `content/`,
config files). See [Legacy WordPress / TARES subproject](#legacy-wordpress--tares-subproject).

> Note: `README.md` describes "TARES" in aspirational/marketing terms and references many features
> and npm scripts that do **not** exist in this repo. Treat `package.json`, the actual `src/` code,
> and this file as the source of truth, not `README.md`.

## Tech Stack

- **Framework**: Next.js 14.0.4 with the App Router
- **Output mode**: **Static export** (`output: 'export'` in `next.config.js`) → emits to `out/`
- **Language**: TypeScript 5.3 (strict, path alias `@/*` → `src/*`)
- **UI**: React 18.2
- **Styling**: Tailwind CSS 3.4 + `@tailwindcss/typography`
- **Content parsing**: `gray-matter` (frontmatter) + `reading-time`
- **Fonts**: `next/font/google` — Inter (`--font-inter`, sans) and Merriweather (`--font-merriweather`, serif)
- **Dev server**: Turbopack (`next dev --turbo`)
- **Hosting**: Vercel (static; `vercel.json`, `outputDirectory: out`)

> `@next/mdx`, `@mdx-js/*`, and `next-mdx-remote` appear in deps but are **not currently wired up**
> (see the [MDX is not actually rendered](#gotchas--non-obvious-conventions) gotcha).

## Development Commands

```bash
npm install            # install dependencies (node_modules is NOT committed)

npm run dev            # dev server with Turbopack (http://localhost:3000)
npm run build          # production static build → out/
npm run start          # serve a non-export production build (rarely used given static export)
npm run lint           # next lint --fix

npm run sitemap        # node scripts/generate-sitemap.js
npm run migrate:wp     # node scripts/wordpress-migrator.js (WordPress → markdown import)
npm run analyze        # ANALYZE=true next build (bundle analyzer)

npm run deploy:staging     # vercel
npm run deploy:production  # vercel --prod
```

There is **no test runner** configured. "Verifying" a change means it builds (`npm run build`)
and lints (`npm run lint`) cleanly, plus a manual check in `npm run dev`.

## Project Structure

```
src/
├── app/                      # App Router routes (all server components, statically rendered)
│   ├── layout.tsx            # Root layout: fonts, <Header>, footer, global metadata
│   ├── page.tsx              # Homepage (hero, featured + recent posts, category overview)
│   ├── globals.css           # Tailwind layers + global styles
│   ├── about/page.tsx        # /about ("Chi Sono")
│   ├── blog/page.tsx         # /blog (full post listing)
│   ├── blog/[...slug]/page.tsx   # /blog/<category>/<filename> single post
│   ├── osservatorio/page.tsx # /osservatorio category landing
│   └── toolkit/page.tsx      # /toolkit category landing
├── components/
│   ├── Header.tsx            # Sticky nav; defines the category links
│   └── PostCard.tsx          # Post preview card (category labels + colors)
└── lib/
    └── posts.ts              # Filesystem-based content layer (see below)

content/                      # Markdown posts, grouped by category subdirectory
├── osservatorio/*.md
└── toolkit/*.md

scripts/                      # Standalone Node/shell helpers (run manually)
├── generate-sitemap.js
├── wordpress-migrator.js
├── production-build.js
├── build-production.sh
└── deploy.sh

public/                       # robots.txt, sitemap.xml
docs/                         # docs/README.md
wordpress-tabula-rasa/        # SEPARATE legacy WordPress theme + TARES AI system (not built)
```

## Content Model

Posts are **plain Markdown (`.md`) files**, organized as `content/<category>/<filename>.md`.
The post's `slug` is `"<category>/<filename>"`, and its public URL is `/blog/<category>/<filename>`.

Recognized categories (hardcoded in `src/lib/posts.ts`):
`osservatorio`, `metodologie`, `applicazioni`, `toolkit`, `movimento`.

### Frontmatter (gray-matter)

```yaml
---
title: "L'Epidemia Silenziosa: Primi Segni del Brain Rot Digitale"
description: "Breve sommario usato in liste e meta tag"
date: "2025-01-15"           # ISO date; posts are sorted newest-first
category: "osservatorio"      # should match the parent directory
tags: ["brain-rot", "osservazione-clinica"]
featured: true                # featured posts surface on the homepage (max 3)
draft: false                  # draft: true → excluded from getAllPosts()
---
```

`readingTime` is computed automatically from the body; do not set it in frontmatter.

### Content API — `src/lib/posts.ts`

All content access goes through these synchronous, filesystem-reading helpers:

- `getAllPosts(): Post[]` — every non-draft post across all categories, sorted newest-first
- `getPostBySlug(slug): Post | null` — `slug` is `"<category>/<filename>"`
- `getPostsByCategory(category): Post[]`
- `getFeaturedPosts(): Post[]` — `featured` posts, capped at 3

The `Post` interface: `slug, title, description, date, category, tags, featured, readingTime,
content, draft?`. Because these read `process.cwd()/content`, they must run at build time only
(fine here — everything is statically rendered).

## Adding a New Blog Post

1. Create `content/<category>/<your-slug>.md` under one of the five recognized categories.
2. Add the frontmatter block above (`draft: false` to publish).
3. The post auto-appears in `/blog`, its category page (if one exists), and — if `featured` —
   the homepage. No code changes needed.
4. `npm run build` regenerates static params for `/blog/[...slug]` via `generateStaticParams`.

## Styling Conventions

- Tailwind utility classes inline; no CSS modules. `primary.*` is the sky-blue brand palette
  (`tailwind.config.js`). `font-serif` (Merriweather) is used for headings/titles; body is
  `font-sans` (Inter).
- Per-category badge colors and human-readable labels are duplicated in **both**
  `PostCard.tsx` and `blog/[...slug]/page.tsx` (`categoryLabels` / `categoryColors` maps). If
  you add or rename a category, update **both** maps plus `src/lib/posts.ts` and `Header.tsx`.
- Long-form article body is styled with the `prose prose-lg` typography plugin classes.

## Gotchas & Non-Obvious Conventions

- **Static export only.** `output: 'export'` means **no runtime server features** — no API
  routes, no Route Handlers, no `next/image` optimization (`images.unoptimized: true`), no
  server-side `cookies()`/dynamic rendering. Everything must be statically generated.
- **MDX is not actually rendered.** Despite the MDX dependencies, `blog/[...slug]/page.tsx`
  renders the raw Markdown body via `dangerouslySetInnerHTML` after a naive
  `content.replace(/\n/g, '<br />')`. Markdown syntax (headings, lists, links, bold) is **not**
  converted to HTML — only newlines become `<br />`. If a task is "render Markdown properly,"
  this is the place to wire up a real Markdown/MDX pipeline. Keep this in mind when authoring
  posts: rich Markdown will currently render as literal text.
- **Dangling navigation links.** `Header.tsx` links to all five categories plus `/about`, but
  only `/osservatorio`, `/toolkit`, `/about`, and `/blog` have route files. `/metodologie`,
  `/applicazioni`, and `/movimento` currently **404**. Adding one means creating
  `src/app/<category>/page.tsx` (mirror `osservatorio/page.tsx`).
- **Italian everywhere.** Routes, UI copy, category names, and content are Italian; dates are
  formatted with `date-fns` + the `it` locale. Match this when adding UI text.
- **`vercel.json` vs `next.config.js` redirects.** Both define WordPress-blocking redirects
  (`/wp-admin`, `/wp-content`, `/xmlrpc.php`). With static export, the `next.config.js`
  `redirects()`/`headers()` are not emitted into the static output — `vercel.json` is what
  actually applies on Vercel. Keep the two in sync if you change either.
- **`node_modules` is absent** in a fresh clone — run `npm install` before anything.

## Legacy WordPress / TARES subproject

`wordpress-tabula-rasa/` is a self-contained WordPress theme (`functions.php`, `*.php`
templates, `style.css`) plus the "TARES" AI tutor system (the `js/*.js` and `artifacts/*`
files). It predates / parallels the Next.js rewrite and is **not compiled, imported, or served**
by the Next.js app. The `migrate:wp` script (`scripts/wordpress-migrator.js`) exists to import
WordPress content into the `content/` Markdown structure. Do not modify this directory unless a
task explicitly targets the WordPress/TARES code.

## Root-level Tracking & Status Files

The repo root holds many Markdown status/deployment files (`PROJECT_STATUS.md`,
`SESSION_NOTES.md`, `CHANGELOG.md`, plus `LAUNCH_*`, `*_DEPLOYMENT*`, `FINAL_STATUS.md`, etc.).
Several describe the WordPress/TARES effort rather than the Next.js app and can be inconsistent
with the current code. Trust the code first. The protocols below govern the three primary
tracking files.

## Development Protocols

### Continue Development Protocol

⚠️ **CRITICAL**: Always READ tracking files before editing them

Please start by reading these tracking files in order:
1. **READ** PROJECT_STATUS.md - To understand current state
2. **READ** SESSION_NOTES.md - For today's priorities and blockers
3. **READ** CHANGELOG.md - To see recent changes and TODO items

**NEVER edit tracking files without reading them first** - This ensures continuity and prevents information loss.

After reading, briefly summarize:
- Current feature status
- Today's priorities
- Any blockers noted

Then run the startup commands from SESSION_NOTES.md and continue with the listed priorities.

### End of Session Update Protocol

⚠️ **MANDATORY**: Always READ tracking files before editing them

Before closing, please update the tracking files:

1. **READ FIRST, then edit** *CHANGELOG.md* - Add all changes made today with:
   - What was implemented
   - What was fixed
   - TODO items for next session
   - Any new issues discovered

2. **READ FIRST, then edit** *PROJECT_STATUS.md* - Update:
   - Feature status (✅/🚧/❌)
   - Database migration status
   - Service status

3. **READ FIRST, then edit** *SESSION_NOTES.md* - Update:
   - Next session priorities
   - Any blockers or issues
   - Specific commands needed next time

**CRITICAL RULE**: Read the current content of each file before making any edits to maintain continuity and prevent information loss.
