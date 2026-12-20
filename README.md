# Bhuvana Sri Chikoti — Virtual Assistant & Business Operations Portfolio

A responsive, editorial Next.js (App Router) portfolio website showcasing executive assistance, client administration, SOP documentation, and AI-enabled business operations.

## Visual Identity

Strict two-colour editorial palette across the entire website:

| Role | Name | Hex |
| --- | --- | --- |
| Primary canvas & light typography on dark | Powder Blue | `#9DB3D3` |
| Typography, CTAs, dossier, Contact & Footer | Vintage Wine | `#3F1521` |

Typography: **Playfair Display** (editorial serif headings & numerals) paired with **Plus Jakarta Sans** (clean sans-serif body & UI).

## Routes

- `/` — Homepage (Hero, About Me, Services, Featured Projects, Tools & Skills, Relevant Experience, Contact, Footer)
- `/projects/executive-support` — Project 01 Case Study (Studio North Executive Support)
- `/projects/client-management` — Project 02 Case Study (Studio North Client Management & Operations)
- `/projects/catalystops-ai` — Project 03 Case Study (CatalystOps AI Event Operations Platform)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3005`.

### Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Central Content Configuration

All personal information, contact links, placeholders, services, experience, project metrics, and screenshot inventories live in a single file:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

Any value formatted as `[UPPERCASE_PLACEHOLDER]` is automatically detected by `isPlaceholder()` so public visitors never see raw brackets, broken links, or empty image containers.

## Remaining Placeholders Requiring Your Input

Update these values in `src/data/portfolio.ts`:

1. `profile.email` — Currently `[EMAIL_PLACEHOLDER]`. Replacing with your professional email activates direct `mailto:` buttons in the Contact section and Footer.
2. `profile.resumePath` — Currently `[RESUME_FILE_PLACEHOLDER]`. Place your PDF in `public/resume/Bhuvana-Sri-Chikoti-Resume.pdf` and set `resumePath: "/resume/Bhuvana-Sri-Chikoti-Resume.pdf"`.
3. `profile.profileImagePath` — Currently `[PROFILE_IMAGE_PLACEHOLDER]`. Place your headshot in `public/profile.jpg` and set `profileImagePath: "/profile.jpg"` (otherwise the tasteful `BC` editorial dossier card renders).
4. `featuredProjects[2].liveUrl` & `caseStudies.catalystOps.liveUrl` — Configured to `https://catalystops-ai.vercel.app/` (update anytime in `src/data/portfolio.ts`).
5. `caseStudies.catalystOps.optionalScreenshots` — Optional screenshot slots (`Dashboard`, `Task Tracker`, `Template Library`, `Outreach Tracker`, `Calendar`). Add images to `public/projects/catalystops/` and fill in `src`, `width`, and `height` to display them automatically.
6. `experience[0..2].period` — Currently `[DATE_PLACEHOLDER_DEVCATALYST]`, `[DATE_PLACEHOLDER_VISWAM]`, and `[DATE_PLACEHOLDER_SOCIAL_MEDIA]`.
7. `siteUrl` — Update with your production Vercel URL after deployment so `sitemap.xml`, `robots.txt`, and Open Graph links point to your real domain.

## Project Asset Hygiene

- The original folders `Project 1 - Executive Support/` and `Project 2 - Client Management/` are **preserved untouched**.
- Verified screenshots are copied into `public/projects/executive-support/` and `public/projects/client-management/` with clean descriptive filenames.
- **Privacy exclusion**: Three Gmail screenshots from `Project 1 - Executive Support/Inbox management/` (`Screenshot 2026-12-11 210050.png`, `210133.png`, `210202.png`) were intentionally **excluded** from the public site because they displayed a personal Gmail address (`chbhuvana0505@gmail.com`) in the reply compose header. Redact before publishing if you wish to include them later.

## Deployment (Vercel)

1. Push this repository to GitHub (excluding or keeping private any sensitive source folders as preferred — note: `Project 1 - Executive Support` and `Project 2 - Client Management` are not required at runtime because all published assets are in `public/projects/`).
2. Import the repository in Vercel.
3. Keep default Next.js build settings (`npm run build`).
4. Deploy and update `siteUrl` in `src/data/portfolio.ts`.
