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