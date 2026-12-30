# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

There are no automated tests in this project.

## Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
NEXT_PUBLIC_SANITY_API_VERSION=
STUDIO_USER=
STUDIO_PASS=
```

## Architecture

This is a **Next.js 15 App Router** personal portfolio site with Sanity CMS for blog content and a LaTeX-based resume system.

### Page Structure

The home page (`src/app/page.js`) is one continuous scrolling scene in `src/app/components/home/`: `HomeExperience.js` (sections, URL hash, scroll position), `field.js` (three.js points that morph between scenes), `shapes.js` (one drawing per section and project), `palette.js` (colors), `Panels.js` (About, Contact, project list) and `ProjectReader.js` (case study overlay). The hash names the section on screen: `#about`, `#map`, `#<slug>`, `#<slug>/case`, `#projects`, `#contact`. Adding a project means an entry in `src/lib/projects.js`, a builder in `shapes.js` and a color in `palette.js`. Experience and skills live in `src/lib/profile.js`. The header menu for every page is `src/app/components/SiteNav.js`.

`/projects/[slug]` pages render `CaseStudy.js` with diagrams from `ProjectDiagram.js`.

Separate routes:
- `/blog` and `/blog/[slug]` — blog listing and individual posts
- `/resume` — LaTeX-rendered resume with PDF download
- `/studio/[[...tool]]` — Sanity Studio (CMS editor)

### Middleware (`middleware.ts`)

**Sanity Studio** at `/studio` is protected by HTTP Basic Auth using the `STUDIO_USER` / `STUDIO_PASS` env vars. The blog is public and lives on this site at `/blog`.

### Sanity CMS

There are two Sanity client files — use them correctly:
- `src/lib/sanity.js` — plain `@sanity/client` instance, used by API routes
- `src/sanity/lib/client.js` — `next-sanity` client with live preview support

Blog content schema is defined in `src/sanity/schemaTypes/` (post, author, category, blockContent types). The Studio config is in `sanity.config.js`.

### Resume System

The resume is stored as LaTeX source at `src/lib/main.tex`. The `/resume` page:
1. Calls `/api/resume/source` to get the raw `.tex` content
2. Calls `/api/resume/render` to get an HTML preview rendered from LaTeX
3. On "Download PDF", calls `/api/resume/compile` (POST) which sends the `.tex` to the external `latex.ytotech.com` API and streams back a PDF

`/api/resume/pdf` (GET) is an alternate path that serves a pre-compiled `public/resume.pdf` if it's newer than `main.tex`, falling back to the same cached file otherwise. It does not call the external API.

To update the resume, edit `src/lib/main.tex`.

### Unused dependencies

`chart.js`, `react-chartjs-2`, `puppeteer`, `puppeteer-core`, and `@sparticuz/chromium` are in `package.json` but have no active usage in source. Do not assume these provide working functionality.

### API Routes

All under `src/app/api/`:
- `blog/post/route.js` — GET all posts from Sanity (GROQ query)
- `blog/post/[slug]/route.js` — GET single post by slug
- `resume/source/route.js` — GET raw LaTeX source
- `resume/render/route.js` — GET LaTeX rendered as HTML
- `resume/compile/route.js` — POST LaTeX to external API, returns PDF
- `resume/pdf/route.js` — alternate PDF endpoint

### Styling

Tailwind CSS v4. Design tokens (paper, ink, rule, accent) and shared classes are in `src/app/globals.css`; fonts (Archivo, IBM Plex Sans, IBM Plex Mono) load through `next/font` in `layout.js`. The site has one dark theme. Outside the home page, motion is limited to short CSS transitions.

### Redirect Routes

`next.config.js` defines two sets of redirects:
- **Numeric shortcuts**: `/blog/1` and `/blog/2` permanently redirect to their full slugs.
- **UTM-tagged social shortcuts**: `/li/blog1`, `/ig/blog2`, `/x/blog`, etc. redirect to blog URLs with `utm_source`/`utm_medium`/`utm_campaign` params for LinkedIn, Instagram, and X.

When adding a new blog post, add corresponding entries in both sets.

### Images

`next/image` remote patterns are restricted to `images.unsplash.com` and `cdn.sanity.io`. Using any other external image domain will throw a runtime error. Add new domains to `next.config.js` `images.remotePatterns` before use.
