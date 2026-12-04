# Kyle Kolstad Portfolio

Personal software engineering portfolio focused on backend systems, enterprise integrations, cloud-native architecture, and automation. The single-page site includes an introduction, an interactive tech stack, a career and education timeline, and contact links.

[kylekolstad.com](https://kylekolstad.com)

## Run locally

Install Node.js 20.9 or later and pnpm. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Local development requires no environment variables.

## Verify and run a production build

```sh
pnpm typecheck
pnpm build
pnpm start
```

`pnpm typecheck` runs TypeScript without emitting JavaScript. `pnpm build` creates the production build, and `pnpm start` serves it locally on port 3000 by default.

## Stack

- **Application** — Next.js 16 App Router, React 19, and TypeScript
- **Styling and interaction** — Tailwind CSS 4, Geist fonts, Motion, and `next-themes` with system, light, and dark modes
- **Site metrics** — Vercel Web Analytics and Speed Insights, wired up in the root layout

## Update the site

| To update | Edit |
| --- | --- |
| Homepage section order | [`app/page.tsx`](app/page.tsx) |
| Intro, hero actions, and bio | [`components/hero-section.tsx`](components/hero-section.tsx) and [`components/about-section.tsx`](components/about-section.tsx) |
| Tech stack content and its interactive display | [`components/skills-section.tsx`](components/skills-section.tsx) |
| Career history, education, and résumé link | [`components/experience-section.tsx`](components/experience-section.tsx) |
| Section navigation and social links | [`components/navigation.tsx`](components/navigation.tsx), [`components/contact-section.tsx`](components/contact-section.tsx), and [`components/footer.tsx`](components/footer.tsx) |
| Theme tokens and shared animations | [`app/global.css`](app/global.css) and [`lib/motion.ts`](lib/motion.ts) |
| Shared terminal, window, and code display components | [`components/ui/`](components/ui/) |
| Page title, description, and social previews | [`app/layout.tsx`](app/layout.tsx) |

## Publishing notes

- **Domain** — If the production domain changes, update it in [`app/layout.tsx`](app/layout.tsx), [`app/robots.ts`](app/robots.ts), and [`app/sitemap.ts`](app/sitemap.ts). Next.js serves the crawler files at `/robots.txt` and `/sitemap.xml`.
- **Résumé** — Upload the finalized PDF to the existing [résumé URL](https://files.kylekolstad.com/portfolio/resume/Kyle_Kolstad_Resume.pdf) before publishing. If the URL changes, update the link in the Experience section.
- **Featured Work** — [`components/projects-section.tsx`](components/projects-section.tsx) holds the section while case studies are in progress. When they are ready, render the section on the homepage and restore the navigation item and hero link to `#work` together.
