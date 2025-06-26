# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Modern blog built with Next.js 14, TypeScript, and Tailwind CSS. Uses App Router for routing and Turbopack for fast development.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Development**: Turbopack for fast dev server

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Homepage
│   └── globals.css   # Global styles
├── components/       # Reusable React components
└── lib/             # Utility functions

content/
└── posts/           # Blog posts (MDX files)

docs/                # Project documentation
```

## Development Workflow

1. Start dev server with `npm run dev`
2. Pages are in `src/app/` directory
3. Components go in `src/components/`
4. Blog posts will be in `content/posts/` as MDX files
5. Global styles in `src/app/globals.css`

## Next Steps

- Install dependencies with `npm install`
- Add MDX support for blog posts
- Create blog listing and individual post pages
- Add content management for posts