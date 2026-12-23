# Vivek Pathak — Portfolio

A dark cyber/neon personal portfolio for Vivek Pathak, Software Engineer.
Live at **https://vikpthk02.github.io/portfolio/vivekPathak/** once deployed.

## Highlights

- Animated terminal preloader, floating glass navbar with scroll progress and active-section pill.
- Full-viewport Three.js hero: a particle sphere that morphs and reacts to the mouse, over a perspective grid.
- D3 force-directed skill graph (draggable, filterable by category) plus an accessible skill list.
- D3 horizontal career timeline with scroll-in bars, and a GSAP ScrollTrigger-scrubbed vertical timeline.
- D3 radial gauges for impact metrics.
- Tilt/glass project cards, achievements, and a validated contact form.
- Lenis smooth scrolling, custom cursor on fine pointers, full `prefers-reduced-motion` support.

## Tech stack

Vite · React 19 · TypeScript (strict) · Tailwind CSS v4 · D3 · Three.js · GSAP (ScrollTrigger) · Motion · Lenis · lucide-react · ESLint (flat config).

All dependencies are pinned to exact versions (`.npmrc` sets `save-exact=true`) and `package-lock.json` is committed.

## Local development

Requires Node 24 (CI uses 24) and npm 11.

```bash
npm install        # or: npm ci
npm run dev        # dev server (http://localhost:5173/portfolio/vivekPathak/)
npm run lint       # ESLint
npm run build      # type-check (tsc -b) + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173/portfolio/vivekPathak/
```

## Editing content

All text, metrics, experience, projects, skills and achievements live in
**`src/data/profile.ts`**. Edit that file and the page updates; no component changes are needed.

Project screenshots are in `public/projects/` (WebP). Reference them with a path relative to `public/`, e.g. `projects/physio.webp`. The app resolves them with `import.meta.env.BASE_URL`, so they work under `/portfolio/vivekPathak/`.

The resume is `public/Resume_Vivek_Pathak.pdf`. Profile photo: `public/profile.jpg`.

## Contact form

The form validates input in the browser, then:

- If `VITE_CONTACT_ENDPOINT` is set to an `https://` URL (Formspree, Getform or similar), it POSTs JSON `{ name, email, message }` to it and shows a success or error toast.
- Otherwise it opens a `mailto:` draft to the address in `profile.ts`.

To enable the endpoint locally, copy `.env.example` to `.env.local` and set the value. Do **not** commit `.env*` files (they are git-ignored).

For the deployed site, the workflow passes a repository variable into the build:

1. Go to **Settings → Secrets and variables → Actions → Variables → New repository variable**.
2. Name: `VITE_CONTACT_ENDPOINT`. Value: an `https://` URL, e.g. a Formspree form endpoint.
3. Re-run the deploy workflow (or push to `main`).

Leave the variable unset to keep the mailto fallback.

## Deploying to GitHub Pages

The workflow `.github/workflows/deploy.yml` runs `npm ci`, `npm run lint` and `npm run build` on every push to `main` (and on manual dispatch). It then publishes `dist/` under `/vivekPathak/` and puts `pages-root/index.html` at the site root, so `https://vikpthk02.github.io/portfolio/` redirects to `https://vikpthk02.github.io/portfolio/vivekPathak/`.

One-time setup:

1. Create (or reuse) the repository `vikpthk02/portfolio` (lowercase; GitHub Pages paths are case-sensitive).
2. Push this project to its `main` branch:
   ```bash
   git remote add origin https://github.com/vikpthk02/portfolio.git
   git push -u origin main
   ```
   If you keep the old repository, this project can replace its contents on `main`. The old CRA history can stay or be replaced; that decision is yours.
3. In the repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Watch the **Actions** tab. The site will be live at `https://vikpthk02.github.io/portfolio/vivekPathak/`.

The Vite `base` is `/portfolio/vivekPathak/` (see `vite.config.ts`). If you rename the repository or the `vivekPathak` folder, update `base`, the "Assemble Pages site" step in the workflow, `pages-root/index.html`, and the canonical/OG URLs in `index.html` together.

## Project layout

```
src/
  App.tsx, main.tsx, index.css     app shell, Tailwind v4 theme tokens
  data/profile.ts                  single source of truth for content
  components/
    layout/   Background, Preloader, Navbar, CursorGlow, Footer
    sections/ Hero, About, Skills, Experience, Impact, Projects, Achievements, Contact
    three/    HeroScene (Three.js, lazy-loaded)
    d3/       SkillGraph, ExperienceTimeline, MetricGauges (lazy-loaded)
    ui/       reusable primitives (Magnetic, TiltCard, CountUp, Toast, ...)
  hooks/      useMediaQuery, useInView
  lib/        assets, format, validation, scroll
  theme/      category colours
public/       favicon, robots.txt, .nojekyll, images, resume
```

## Accessibility and SEO

Semantic landmarks, skip link, alt text, focus-visible outlines, labelled icon buttons, and reduced-motion support. Meta description, Open Graph and Twitter tags and a theme colour are set in `index.html`.
