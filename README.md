# Portfolio Website -- Placeholder Guide

A Next.js 14 (App Router) + TypeScript + Tailwind CSS personal portfolio, built in the
editorial / minimal / warm-cream-and-gold visual direction requested. Fully functional
and deployable to Vercel as-is, with clearly labeled placeholder content throughout.

## IMPORTANT: If styles don't load (unstyled HTML)
1. Delete node_modules, .next, package-lock.json
2. Run: npm install
3. Run: npm run dev
4. Open http://localhost:3000 in a real browser tab (not a static file)
Tailwind requires the dev server to compile app/globals.css -- opening HTML directly
or a failed/partial npm install will produce unstyled output like browser defaults.

## Quick Start
```
npm install
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel
```
npm i -g vercel
vercel
```
Or connect the repo directly in the Vercel dashboard.

## Where All Placeholders Live
Content is fully separated from presentation -- edit files inside /content and swap
image/PDF assets inside /public. You never need to touch component or page files.

1. /content/site.ts -- name, title, location, availability, email, heroIntro,
   aboutSummary, social links, resume URLs, photo src
2. /content/projects.ts -- all project data + case study content (3 placeholder projects)
3. /content/experience.ts -- work history, education, certifications
4. /content/skills.ts -- four skill groups (Software Dev, Security, Data Analytics, Tools)
5. /content/writing.ts -- articles/research, set externalUrl or leave blank for internal page
6. /public/ -- resume.pdf, images/profile-placeholder.jpg, images/projects/*.jpg,
   images/og-cover.jpg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png
7. Search `[YOUR-DOMAIN]` in app/layout.tsx, app/sitemap.ts, app/robots.ts

## Full List of Placeholder Markers
Search your editor for `[PLACEHOLDER` or `[YOUR` to find every spot needing real content.

## Design System
- Background: warm cream (#F7F3EC)
- Primary text: near-black ink (#141310)
- Accent: orange/amber/gold (#E88C1F core)
- Typography: Inter (sans), Source Serif 4 (italic serif accents), JetBrains Mono (labels)
- Motion respects prefers-reduced-motion

## Routes
/, /about, /projects, /projects/[slug], /experience, /writing, /writing/[slug],
/resume, /contact, plus auto-generated /sitemap.xml, /robots.txt, /manifest.webmanifest

## Notes
- No contact form wired up (optional per spec) -- email/LinkedIn/GitHub links used instead.
- Images use next/image for optimization.
- Writing section supports both "blog" and "curated external links" patterns via externalUrl.
