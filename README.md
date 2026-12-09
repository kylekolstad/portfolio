# Kyle Kolstad Portfolio

Personal software engineering portfolio focused on backend systems, enterprise integrations, cloud-native architecture, automation, and engineering philosophy.

The portfolio showcases my professional experience, technical expertise, architectural decision-making, and selected engineering projects through interactive visualizations and detailed technical case studies.

**Live site:** [kylekolstad.com](https://kylekolstad.com)

## Features

- Responsive, mobile-friendly layouts with system, light, and dark themes.
- Interactive engineering philosophy visualizations.
- Animated technical expertise and technology stack displays.
- Professional experience and education timeline.
- Featured projects and a dedicated project directory.
- Detailed technical case studies covering architecture, implementation, engineering decisions, trade-offs, and business impact.
- Interactive architecture diagrams and engineering workflow simulations.
- Persistent navigation with scroll-aware section highlighting.
- Responsive case study navigation with a sticky desktop sidebar and collapsible mobile table of contents.
- Shared terminal-style components, encrypted text animations, and motion primitives.
- Reduced-motion accessibility support.
- Search engine metadata, sitemap, and crawler configuration.

## Featured projects

### Centralized Enterprise API Platform

A centralized enterprise service platform designed to standardize secure data access, consolidate reusable business logic, and support institutional application development and system integration.

Built around Java 25, Spring Boot 4.1.1, PostgreSQL, Oracle, Redis, and Okta, with a future architectural roadmap incorporating Apache Kafka and event-driven data warehouse integration.

**Status:** Testing phase.

### Cloud-Native Engineering Platform

An enterprise engineering foundation focused on container orchestration, declarative application delivery, infrastructure standardization, and automated software development workflows.

Built around Linux, RKE2 Kubernetes, Argo CD, GitHub Actions, and GitOps practices.

### Enterprise Workforce Synchronization

Automated Workday employee-to-user synchronization with DIS, custom Java entity reconciliation, and validated multipart spreadsheet imports.

### Other projects

#### Reusable Component Framework

A reusable website development framework designed to reduce duplicated implementation effort, improve maintainability, and increase engineering productivity across client projects.

Reduced typical project staffing requirements from three developers to one.

## Technology stack

| Category           | Technologies                                  |
| ------------------ | --------------------------------------------- |
| Application        | Next.js 16 App Router, React 19               |
| Language           | TypeScript                                    |
| Styling            | Tailwind CSS 4, shared global theme variables |
| Animation          | Motion, SVG animations                        |
| Typography         | Geist Sans, Geist Mono                        |
| Theme management   | next-themes                                   |
| Package management | pnpm                                          |
| Deployment         | Vercel                                        |
| Analytics          | Vercel Web Analytics, Speed Insights          |

## Run locally

Install Node.js 20.9 or later and pnpm. Run the following commands from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Local development requires no environment variables.

## Verify and run a production build

```sh
pnpm typecheck
pnpm build
pnpm start
```

- `pnpm typecheck` runs TypeScript without emitting JavaScript.
- `pnpm build` creates an optimized production build.
- `pnpm start` serves the production build locally on port 3000 by default.

## Application routes

| Route              | Description                         |
| ------------------ | ----------------------------------- |
| `/`                | Portfolio homepage                  |
| `/projects`        | Project directory                   |
| `/projects/[slug]` | Individual technical case study     |
| `/robots.txt`      | Search engine crawler configuration |
| `/sitemap.xml`     | Search engine sitemap               |

## Project structure

```text
app/
├── layout.tsx
├── page.tsx
├── global.css
├── robots.ts
├── sitemap.ts
└── projects/
    ├── page.tsx
    └── [slug]/
        └── page.tsx

components/
├── hero-section.tsx
├── about-section.tsx
├── engineering-philosophy-section.tsx
├── skills-section.tsx
├── experience-section.tsx
├── projects-section.tsx
├── project-index.tsx
├── project-card.tsx
├── case-studies/
│   ├── case-study.tsx
│   ├── case-study-diagrams.tsx
│   ├── enterprise-figures.tsx
│   ├── workforce-assembly.tsx
│   └── workforce-figures.tsx
├── contact-section.tsx
├── navigation.tsx
├── route-scroll.tsx
├── theme-provider.tsx
├── footer.tsx
└── ui/

lib/
├── motion.ts
├── projects.ts
└── case-studies/
    ├── index.ts
    ├── types.ts
    ├── enterprise.ts
    ├── workforce.ts
    ├── framework.ts
    └── workforce-assembly.ts
```

## Architectural approach

The application separates page composition, reusable presentation components, project content, and shared animation configuration.

- **Persistent application layout** — Global navigation, theme management, route scrolling, and analytics are managed through the root layout.
- **Data-driven case studies** — Project metadata and detailed technical content are maintained separately from their presentation components.
- **Reusable presentation** — Shared case study templates, project cards, terminal components, and animation primitives establish consistent visual and interaction patterns.
- **Project-specific visualizations** — Architecture diagrams and interactive simulations communicate individual engineering concepts rather than relying exclusively on generic visualizations.
- **Tailwind styling** — Components use Tailwind utilities and shared theme variables. Global CSS retains theme tokens and the scoped sticky navigation overflow rule.
- **Responsive design** — Layouts and interactions adapt to desktop, tablet, and mobile devices.
- **Accessible motion** — Animation behavior accommodates reduced-motion preferences.
- **Client-side navigation** — Next.js routing supports navigation between portfolio pages without unnecessary full-page reloads.

## Update the site

| To update                                             | Edit                                                                                                                         |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Homepage section order                                | [`app/page.tsx`](app/page.tsx)                                                                                               |
| Introduction, hero actions, and biography             | [`components/hero-section.tsx`](components/hero-section.tsx), [`components/about-section.tsx`](components/about-section.tsx) |
| Engineering philosophy and interactive visualizations | [`components/engineering-philosophy-section.tsx`](components/engineering-philosophy-section.tsx)                             |
| Technical expertise and technology stack              | [`components/skills-section.tsx`](components/skills-section.tsx)                                                             |
| Career history, education, and résumé                 | [`components/experience-section.tsx`](components/experience-section.tsx)                                                     |
| Project metadata and summaries                        | [`lib/projects.ts`](lib/projects.ts)                                                                                         |
| Featured project presentation                         | [`components/projects-section.tsx`](components/projects-section.tsx)                                                         |
| Project directory and cards                           | [`components/project-index.tsx`](components/project-index.tsx), [`components/project-card.tsx`](components/project-card.tsx) |
| Detailed case study content                           | [`lib/case-studies/index.ts`](lib/case-studies/index.ts)                                                                     |
| Case study layout and styling                         | [`components/case-studies/case-study.tsx`](components/case-studies/case-study.tsx)                                           |
| Interactive architecture diagrams                     | [`components/case-studies/case-study-diagrams.tsx`](components/case-studies/case-study-diagrams.tsx)                         |
| Global navigation                                     | [`components/navigation.tsx`](components/navigation.tsx)                                                                     |
| Route scrolling behavior                              | [`components/route-scroll.tsx`](components/route-scroll.tsx)                                                                 |
| Contact information and social links                  | [`components/contact-section.tsx`](components/contact-section.tsx), [`components/footer.tsx`](components/footer.tsx)         |
| Theme tokens and shared animations                    | [`app/global.css`](app/global.css), [`lib/motion.ts`](lib/motion.ts)                                                         |
| Shared terminal, window, and code display components  | [`components/ui/`](components/ui/)                                                                                           |
| Global metadata and social previews                   | [`app/layout.tsx`](app/layout.tsx)                                                                                           |
| Case study metadata                                   | [`app/projects/[slug]/page.tsx`](app/projects/[slug]/page.tsx)                                                               |
| Search engine indexing                                | [`app/robots.ts`](app/robots.ts), [`app/sitemap.ts`](app/sitemap.ts)                                                         |

## Adding a project

1. Add the project metadata and a unique slug to `lib/projects.ts`.
2. Create a content file in `lib/case-studies/` and register it in `lib/case-studies/index.ts`.
3. Implement any project-specific architecture diagrams in `components/case-studies/case-study-diagrams.tsx`.
4. Configure the project's visibility in the featured projects section and project directory.
5. Verify the case study route, navigation, metadata, and sitemap.
6. Run TypeScript validation and a production build before publishing.

Projects without published case studies should not display active case study links.

## Publishing

The portfolio is hosted on Vercel.

Before publishing:

- Run TypeScript validation and a production build.
- Verify responsive layouts and navigation behavior.
- Test interactive diagrams and animations.
- Verify light, dark, and reduced-motion preferences.
- Confirm project status, technical descriptions, and architectural diagrams are accurate.
- Verify résumé, contact, and external links.

### Domain

If the production domain changes, update it in:

- [`app/layout.tsx`](app/layout.tsx)
- [`app/robots.ts`](app/robots.ts)
- [`app/sitemap.ts`](app/sitemap.ts)

### Résumé

The current résumé is hosted at:

[Download résumé](https://files.kylekolstad.com/portfolio/resume/Kyle_Kolstad_Resume.pdf)

Upload the finalized PDF before publishing. Update any corresponding résumé links if the URL changes.

### Case study accuracy

Technical case studies distinguish implemented capabilities, testing-phase functionality, and proposed architectural improvements.

Architecture diagrams are abstracted for public presentation and intentionally exclude confidential institutional configuration, credentials, and infrastructure details.

## Author

**Kyle Kolstad — Software Engineer**

[Portfolio](https://kylekolstad.com)

## Formatting

The repository includes a Prettier configuration. To apply the exact formatter locally without changing the lockfile, run:

```sh
pnpm dlx prettier@3.6.2 --write .
```
