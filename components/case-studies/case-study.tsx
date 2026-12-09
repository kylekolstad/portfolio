"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { studies } from "@/lib/case-studies";
import { StudyDiagram } from "./case-study-diagrams";
import { EnterpriseFigure } from "./enterprise-figures";
import { WorkforceFigure } from "./workforce-figures";

export function CaseStudy({ project }: { project: Project }) {
  const study = studies[project.slug];
  const [active, setActive] = useState(study.sections[0].id);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    setExpanded(false);
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let id = study.sections[0].id;
        for (const s of study.sections)
          if (
            (document.getElementById(s.id)?.getBoundingClientRect().top ??
              Infinity) <= 150
          )
            id = s.id;
        setActive(id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [study]);
  const available = projects.filter(
    (p) => p.status !== "In Development" && studies[p.slug],
  );
  const index = available.findIndex((p) => p.slug === project.slug);
  const contents = (mobile: boolean) => (
    <nav
      aria-label={mobile ? "Mobile case study contents" : "Case study contents"}
      className="grid gap-[3px] [&_a]:flex [&_a]:gap-[0.7rem] [&_a]:border-l-2 [&_a]:border-transparent [&_a]:px-[0.65rem] [&_a]:py-[0.55rem] [&_a]:text-[0.8rem] [&_a]:leading-[1.4] [&_a]:text-muted-foreground [&_a:hover]:border-[var(--accent-indigo)] [&_a:hover]:bg-[color-mix(in_srgb,var(--accent-indigo)_7%,transparent)] [&_a:hover]:text-[var(--accent-indigo)] [&_a[aria-current]]:border-[var(--accent-indigo)] [&_a[aria-current]]:bg-[color-mix(in_srgb,var(--accent-indigo)_7%,transparent)] [&_a[aria-current]]:text-[var(--accent-indigo)] [&_a_span]:font-mono [&_a_span]:opacity-65"
    >
      {study.sections.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-current={active === s.id ? "location" : undefined}
          onClick={() => setExpanded(false)}
        >
          <span>{String(i + 1).padStart(2, "0")}</span>
          {s.title}
        </a>
      ))}
    </nav>
  );
  return (
    <main className="case-study-page min-h-screen min-w-0 bg-background pt-20 text-foreground">
      <header className="py-[clamp(2.5rem,6vw,5rem)] [background:radial-gradient(ellipse_at_95%_0%,var(--glow-indigo),transparent_65%)]">
        <div className="mx-auto w-full min-w-0 max-w-[1280px] px-[clamp(1rem,3vw,2.5rem)]">
          <Link
            href="/projects"
            scroll={false}
            className="mb-7 inline-flex flex-wrap items-center gap-2 text-sm text-[var(--accent-indigo)] [&_span]:text-muted-foreground"
          >
            <ArrowLeft size={16} /> All projects{" "}
            <span>/ Engineering case study</span>
          </Link>
          <div className="mb-[0.8rem] font-mono text-[0.7rem] font-semibold tracking-[0.11em] uppercase text-[var(--accent-indigo)]">
            {study.organization} · {project.status}
          </div>
          <h1 className="max-w-[950px] text-[clamp(2.1rem,5vw,4.2rem)] leading-[1.12] font-bold tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            {project.title}
          </h1>
          <p className="mt-[1.2rem] max-w-[800px] text-[clamp(1rem,1.7vw,1.25rem)] leading-[1.75] text-muted-foreground">
            {study.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 [&_span]:rounded-[6px] [&_span]:border [&_span]:border-border [&_span]:bg-card [&_span]:px-[0.65rem] [&_span]:py-[0.35rem] [&_span]:font-mono [&_span]:text-xs [&_span]:text-muted-foreground">
            {project.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </header>
      <div className="border-y border-border bg-card">
        <div className="mx-auto w-full min-w-0 max-w-[1280px] px-[clamp(1rem,3vw,2.5rem)] grid grid-cols-2 lg:grid-cols-4 [&>div]:border-r [&>div]:border-border [&>div]:p-[0.8rem] min-[541px]:[&>div]:px-[0.9rem] min-[541px]:[&>div]:py-[1.1rem] [&>div:last-child]:border-0 [&_small]:mb-[0.4rem] [&_small]:block [&_small]:text-xs [&_small]:text-muted-foreground [&_strong]:text-[0.9rem] [&_strong]:font-semibold [&_strong]:[overflow-wrap:anywhere]">
          {[
            { label: "Role", value: project.role },
            { label: "Category", value: project.category },
            { label: "Status", value: project.status },
            { label: "Focus", value: project.impact },
          ].map((m) => (
            <div key={m.label}>
              <small>{m.label}</small>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto w-full min-w-0 max-w-[1280px] px-[clamp(1rem,3vw,2.5rem)] grid grid-cols-1 pb-20 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 border-r border-border pt-8 pr-[1.2rem] lg:block">
          <div className="sticky top-[112px] max-h-[calc(100dvh-132px)] overflow-auto overscroll-y-contain [scrollbar-width:thin]">
            <p className="mb-[0.8rem] font-mono text-[0.7rem] font-semibold tracking-[0.11em] uppercase text-[var(--accent-indigo)]">
              On this page
            </p>
            {contents(false)}
          </div>
        </aside>
        <div className="mt-6 block rounded-[9px] border border-border bg-card p-[0.6rem] lg:hidden [&_button]:flex [&_button]:w-full [&_button]:items-center [&_button]:justify-between [&_button]:p-2">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="mobile-case-contents"
            onClick={() => setExpanded((v) => !v)}
          >
            On this page <ChevronDown size={16} />
          </button>
          {expanded && <div id="mobile-case-contents">{contents(true)}</div>}
        </div>
        <article className="min-w-0 pt-6 lg:pt-9 lg:pl-[clamp(1.5rem,4vw,3.5rem)]">
          {study.sections.map((s, i) => (
            <section
              className="scroll-mt-[120px] mb-[1.7rem] border-b border-border pb-[1.7rem] min-[541px]:mb-[2.3rem] min-[541px]:pb-[2.3rem] [&_h3]:text-base [&_h3]:font-[650] [&_h3]:leading-[1.4] [&_h3]:text-foreground [&_p]:my-[0.7rem] [&_p]:leading-[1.8] [&_p]:text-muted-foreground"
              id={s.id}
              key={`${project.slug}-${s.id}`}
            >
              <div className="mb-[0.8rem] font-mono text-[0.7rem] font-semibold tracking-[0.11em] uppercase text-[var(--accent-indigo)]">
                {String(i + 1).padStart(2, "0")} / {s.title}
              </div>
              <h2 className="mb-4 text-[clamp(1.5rem,3vw,2.15rem)] leading-tight font-[650] tracking-[-0.035em] text-foreground">
                {s.heading || s.title}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {i === 0 && (
                <div className="my-5 grid grid-cols-1 gap-3 min-[541px]:grid-cols-3 [&>div]:min-w-0 [&>div]:rounded-[10px] [&>div]:border [&>div]:border-border [&>div]:bg-card [&>div]:p-4 [&_small]:mb-[0.4rem] [&_small]:block [&_small]:text-xs [&_small]:text-muted-foreground [&_strong]:mb-[0.35rem] [&_strong]:block [&_strong]:text-[1.15rem] [&_strong]:text-[var(--accent-indigo)] [&_strong]:[overflow-wrap:anywhere]">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <strong>{m.value}</strong>
                      <small>{m.label}</small>
                    </div>
                  ))}
                </div>
              )}
              {s.points && (
                <ul className="my-4 grid gap-[0.65rem] [&_li]:flex [&_li]:gap-[0.65rem] [&_li]:text-[0.9rem] [&_li]:text-muted-foreground [&_svg]:mt-1 [&_svg]:shrink-0 [&_svg]:text-[var(--accent-green)]">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Check size={17} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.diagram && (
                <StudyDiagram
                  slug={project.slug}
                  section={s.id}
                  diagram={s.diagram}
                />
              )}
              {s.figure && <WorkforceFigure kind={s.figure} />}
              {s.technicalFigure && (
                <EnterpriseFigure kind={s.technicalFigure} />
              )}
              {s.table && (
                <div className="my-6 max-w-full overflow-x-auto">
                  <table className="w-full border-collapse text-[0.9rem] leading-[1.65] [&_th]:border-b [&_th]:border-border [&_th]:bg-muted [&_th]:p-[0.8rem] [&_th]:text-left [&_th]:align-top [&_th]:font-semibold [&_th]:text-foreground [&_td]:border-b [&_td]:border-border [&_td]:p-[0.8rem] [&_td]:text-left [&_td]:align-top [&_td]:text-muted-foreground [&_td:first-child]:font-medium [&_td:first-child]:text-foreground">
                    <thead>
                      <tr>
                        {s.table.headers.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r, j) => (
                        <tr key={j}>
                          {r.map((cell, k) => (
                            <td key={k}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.related && (
                <Link
                  className="my-6 block rounded-2xl border border-border bg-card p-[1.2rem] text-foreground no-underline hover:border-[var(--accent-indigo)] [&_small]:font-mono [&_small]:text-xs [&_small]:text-[var(--accent-indigo)] [&_h3]:mt-2 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-2 [&_p]:mb-0"
                  href={`/projects/${s.related.slug}`}
                  scroll={false}
                >
                  <small>Companion case study</small>
                  <h3>
                    {s.related.title} <ArrowRight size={16} />
                  </h3>
                  <p>{s.related.detail}</p>
                </Link>
              )}
              {s.cards && (
                <div className="my-5 grid grid-cols-1 gap-3 min-[541px]:grid-cols-2 [&>div]:min-w-0 [&>div]:rounded-[10px] [&>div]:border [&>div]:border-border [&>div]:bg-card [&>div]:p-4 [&>a]:min-w-0 [&>a]:rounded-[10px] [&>a]:border [&>a]:border-border [&>a]:bg-card [&>a]:p-4 [&>a:hover]:border-[var(--accent-indigo)] [&_p]:text-sm [&_p]:mb-0 [&_a_small]:text-xs [&_a_small]:text-muted-foreground [&_a_h3]:mt-2 [&_a_h3]:flex [&_a_h3]:items-center [&_a_h3]:gap-2 [&_h3]:text-base [&_h3]:font-[650] [&_h3]:leading-[1.4] [&_h3]:text-foreground">
                  {s.cards.map((c) => (
                    <div key={c.title}>
                      <h3>{c.title}</h3>
                      <p>{c.detail}</p>
                    </div>
                  ))}
                </div>
              )}
              {s.decisions && (
                <div className="my-[1.2rem] grid gap-[0.85rem] [&>div]:min-w-0 [&>div]:rounded-[10px] [&>div]:border [&>div]:border-border [&>div]:bg-card [&>div]:p-4 [&_p]:text-sm [&_p]:mb-0">
                  {s.decisions.map((d, j) => (
                    <div key={d.title}>
                      <div className="mb-[0.8rem] font-mono text-[0.7rem] font-semibold tracking-[0.11em] uppercase text-[var(--accent-indigo)]">
                        Decision {String(j + 1).padStart(2, "0")}
                      </div>
                      <h3>{d.title}</h3>
                      <p>{d.choice}</p>
                      <p className="border-t border-border pt-3 text-[0.8rem]! [&_strong]:text-foreground">
                        <strong>Trade-off:</strong> {d.tradeoff}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {s.example && (
                <figure className="my-5 overflow-hidden rounded-[10px] border border-border [&_figcaption]:bg-muted [&_figcaption]:px-4 [&_figcaption]:py-3 [&_figcaption]:text-[0.8rem] [&>div]:p-4 [&>div]:font-mono [&>div]:text-[0.8rem] [&>div]:[overflow-wrap:anywhere]">
                  <figcaption>{s.example.title}</figcaption>
                  <div>
                    {s.example.lines.map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </div>
                </figure>
              )}
            </section>
          ))}
          <p className="text-xs leading-[1.7] text-muted-foreground">
            Architecture diagrams and examples are generalized representations.
            Proprietary source code, institutional data, credentials and
            environment-specific configuration are intentionally omitted.
          </p>
          <div className="my-5 grid grid-cols-1 gap-3 min-[541px]:grid-cols-2 [&>div]:min-w-0 [&>div]:rounded-[10px] [&>div]:border [&>div]:border-border [&>div]:bg-card [&>div]:p-4 [&>a]:min-w-0 [&>a]:rounded-[10px] [&>a]:border [&>a]:border-border [&>a]:bg-card [&>a]:p-4 [&>a:hover]:border-[var(--accent-indigo)] [&_p]:text-sm [&_p]:mb-0 [&_a_small]:text-xs [&_a_small]:text-muted-foreground [&_a_h3]:mt-2 [&_a_h3]:flex [&_a_h3]:items-center [&_a_h3]:gap-2 [&_h3]:text-base [&_h3]:font-[650] [&_h3]:leading-[1.4] [&_h3]:text-foreground">
            {[available[index - 1], available[index + 1]].map((p, i) => (
              <Link
                key={i}
                href={p ? `/projects/${p.slug}` : "/projects"}
                scroll={false}
              >
                <small>{i === 0 ? "Previous project" : "Next project"}</small>
                <h3>
                  {p?.title || "All projects"} <ArrowRight size={15} />
                </h3>
              </Link>
            ))}
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-[0.7rem] text-sm text-background"
            href="/#contact"
          >
            Get in touch <ArrowRight size={16} />
          </Link>
        </article>
      </div>
    </main>
  );
}
