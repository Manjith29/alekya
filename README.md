# Alekya Kurapati — Portfolio

A single-page portfolio built with Angular 17 (standalone components, signals) and Tailwind CSS. No routing — every section lives on one page and navigation is smooth-scroll only.

## Tech stack

- **Angular 17** — standalone components, signals, new `@if`/`@for`/`@switch` control-flow syntax
- **Tailwind CSS 3** — utility styling, `class`-strategy dark mode
- **@lucide/angular** — icon set
- Plain CSS transitions + `IntersectionObserver` for scroll-reveal animations (no animation library dependency)

## Project structure

```
src/app/
  core/
    data/portfolio-data.ts        # single source of truth for all resume content
    services/theme.service.ts     # light/dark/auto theme, persisted to localStorage
    services/scroll-spy.service.ts
    directives/reveal-on-scroll.directive.ts
  shared/components/              # button, badge, section-heading
  components/
    navbar/  hero/  about/  experience/  skills/  contact/  footer/
  app.component.ts                # assembles all sections, no router
```

To update resume content (jobs, skills, education, contact info), edit **`src/app/core/data/portfolio-data.ts`** — every component reads from it.

## Install & run

```bash
npm install
npm start          # ng serve — http://localhost:4200
```

## Build

```bash
npm run build       # production build to dist/alekya-portfolio
```

## Deployment

### Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Framework preset: **Angular**. Build command: `npm run build`. Output directory: `dist/alekya-portfolio/browser`.
4. Deploy.

### Netlify

1. Push this repo to GitHub.
2. New site from Git in Netlify.
3. Build command: `npm run build`. Publish directory: `dist/alekya-portfolio/browser`.
4. Deploy.

Either host works fine since this is a static Angular SPA with no server-side code.

## Placeholders you still need to fill in

| Item | Where | What to do |
|---|---|---|
| Profile photo | `src/app/components/about/about.component.html` | Replace the "Photo coming soon" placeholder box with an `<img>` pointing at `src/assets/images/profile.jpg` once you have a headshot. |
| GitHub link | `src/app/core/data/portfolio-data.ts` (`personalInfo.github`) + `contact.component.html` | Set your GitHub username, then uncomment the GitHub card block (marked with `TODO(alekya)`). |
| Resume PDF | `src/assets/alekya-kurapati-resume.pdf` | This was auto-generated from the resume text you provided (plain, functional layout). Swap it for your real designed resume file whenever you have one — keep the same filename or update `personalInfo.resumeFile` in `portfolio-data.ts`. |
| Domain / canonical URL | `src/index.html`, `src/robots.txt`, `src/sitemap.xml` | Replace `https://alekyakurapati.dev/` with your real deployed domain once you have one. |
| Open Graph image | `src/index.html` (`og:image`, `twitter:image`) | Add a 1200×630 image at `src/assets/images/og-cover.png` and point the meta tags at it. |

## Notes on scope decisions

- Built in **Angular**, not React — the repo already had a scaffolded `alekya-portfolio` Angular project, so the stack was adapted to match rather than starting a parallel React project.
- `@lucide/angular`'s current version has no brand/social icons (LinkedIn, GitHub) — those are inline SVGs in `contact.component.html` instead.
- No certifications/awards section — none exist yet; add one to `portfolio-data.ts` and a matching block in `about.component.html` when you have some.
