# Professional Portfolio — Ryan Alves

Personal portfolio of **Ryan Alves**, a software developer focused on **AI & Machine Learning**.
Bilingual (**pt-BR / en**), statically generated and deployed on Vercel.

<p>
  <a href="https://github.com/RyanAlvesQ/professional_portfolio/actions/workflows/ci.yml">
    <img alt="CI" src="https://github.com/RyanAlvesQ/professional_portfolio/actions/workflows/ci.yml/badge.svg">
  </a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="next-intl" src="https://img.shields.io/badge/i18n-next--intl-27E1F8">
</p>

> **Live site:** _add the Vercel URL here after the first deploy_

---

## Overview

A single-page portfolio built as a fully static site (SSG). It showcases selected work in
software development, data science and artificial intelligence, and it ships in two languages
with locale-aware routing (`/pt` and `/en`).

### Highlights

- **Bilingual by design** — every visible string comes from `messages/pt.json` and
  `messages/en.json`; the language switcher preserves the current route and scroll position.
- **Locale-aware résumé** — the download button serves the PDF matching the active language.
- **Content-driven** — projects and coursework live in typed files (`content/`), never
  hard-coded inside components.
- **Animated background** — a lightweight `<canvas>` aurora with a particle constellation,
  which pauses when the tab is hidden and freezes under `prefers-reduced-motion`.
- **Accessible** — semantic landmarks, visible keyboard focus, WCAG AA contrast,
  44×44px touch targets, and no horizontal scroll from 320px to 1920px.
- **SEO-ready** — per-locale metadata, Open Graph, `hreflang` alternates, `sitemap.xml`
  and `robots.txt`.

---

## Tech stack

| Layer      | Choice                              |
| ---------- | ----------------------------------- |
| Framework  | Next.js 16 (App Router) · React 19  |
| Language   | TypeScript (`strict`, no `any`)     |
| Styling    | Tailwind CSS 3 (design tokens)      |
| i18n       | next-intl 4                         |
| Icons      | Lucide React                        |
| Fonts      | next/font — Space Grotesk + IBM Plex Sans |
| Deployment | Vercel                              |

No backend and no database: all content is served statically.

---

## Getting started

**Requirements:** Node.js 18.18+ (20 LTS or newer recommended).

```bash
git clone https://github.com/RyanAlvesQ/professional_portfolio.git
cd professional_portfolio
npm install
npm run dev
```

Open <http://localhost:3000> — it redirects to `/pt` (the default locale).

### Scripts

| Command             | Description                     |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the development server    |
| `npm run build`     | Production build                |
| `npm run start`     | Serve the production build      |
| `npm run lint`      | Run ESLint                      |
| `npm run typecheck` | Type-check with `tsc --noEmit`  |
| `npm test`          | Unit tests (Vitest)             |
| `npm run test:e2e`  | End-to-end tests (Playwright)   |
| `npm run verify`    | lint + typecheck + unit + build |

---

## Testing & CI/CD

Every push and pull request to `main` runs the **CI** pipeline
(`.github/workflows/ci.yml`). A red pipeline never reaches production.

**Unit tests (Vitest)** — guard the data that drives the site:

- `messages/pt.json` and `messages/en.json` keep **full key parity**, with no empty
  values and matching ICU placeholders.
- Projects and coursework have unique ids, descriptions in **both** locales, and only
  valid `https` links.
- The résumé PDFs really exist in `public/cv/` and start with the `%PDF` magic number,
  so the download button can never 404.

**End-to-end tests (Playwright)** — drive the real production build:

- Locale negotiation: `/` sends a `pt-BR` browser to `/pt`, an `en-US` browser to `/en`,
  and anything unsupported to the default locale.
- `<html lang>`, `hreflang` alternates, `sitemap.xml` and `robots.txt`.
- Every project and course in `content/` actually renders, stars included.
- **No horizontal scroll** at 320 / 375 / 768 / 1024 / 1440 / 1920 px.
- The mobile menu toggles `aria-expanded`; every image has `alt`; every external link
  carries `rel="noopener noreferrer"`.

Run the whole thing locally:

```bash
npm run verify        # lint + types + unit tests + build
npm run build && npm run test:e2e
```

**CD** — `.github/workflows/deploy.yml` deploys to Vercel **only after CI passes** on
`main`. It stays inactive until the `VERCEL_TOKEN`, `VERCEL_ORG_ID` and
`VERCEL_PROJECT_ID` repository secrets are added.

---

## Project structure

```
src/
├─ app/
│  ├─ [locale]/          # layout (html lang, fonts, i18n provider), page, not-found
│  ├─ sitemap.ts
│  └─ robots.ts
├─ features/             # hero · projects · about · contact
├─ shared/
│  ├─ components/        # Header, Footer, LanguageSwitcher, AnimatedBackground, ui/
│  ├─ config/site.ts     # name, e-mail, social links, skills
│  └─ lib/               # cv.ts (locale → PDF), helpers
├─ i18n/                 # routing, request, navigation
└─ proxy.ts              # locale negotiation (Next.js 16 renamed "middleware" → "proxy")

content/
├─ projects.ts           # featured + regular projects
└─ masters.ts            # master's coursework repositories

messages/                # pt.json · en.json (full key parity)
public/
├─ brand/                # signature + portrait
└─ cv/                   # cv-pt.pdf · cv-en.pdf
```

Imports flow downwards: `features/` may import from `shared/`, never the other way around,
and features never import each other.

---

## Internationalization

- Routes: `/pt` (default) and `/en`, handled by `next-intl` with locale prefixes.
- `messages/pt.json` and `messages/en.json` are kept at **full key parity**.
- Project and coursework descriptions are localized inside `content/`.
- `<html lang>` reflects the active locale (`pt-BR` / `en`).

---

## Customization

| What                                  | Where                          |
| ------------------------------------- | ------------------------------ |
| Name, e-mail, social links, skills    | `src/shared/config/site.ts`    |
| Site URL (metadata, sitemap, hreflang)| `SITE.url` in the same file    |
| Projects (and the ⭐ featured flag)    | `content/projects.ts`          |
| Master's coursework                   | `content/masters.ts`           |
| All visible copy                      | `messages/pt.json` · `messages/en.json` |
| Résumé PDFs                           | `public/cv/`                   |
| Colors and type scale                 | `tailwind.config.ts` · `src/app/globals.css` |

---

## Deployment

1. Push the repository to GitHub.
2. Import it on [vercel.com/new](https://vercel.com/new) — Next.js is auto-detected.
3. No environment variables are required.
4. After the first deploy, set `SITE.url` in `src/shared/config/site.ts` to the final domain
   so metadata, `sitemap.xml` and `hreflang` point to the right address.

---

## License

The source code is available for reference and learning.
Personal content and assets — the signature, portrait, résumés and project descriptions —
belong to Ryan Alves and are not licensed for reuse.

© 2026 Ryan Alves
