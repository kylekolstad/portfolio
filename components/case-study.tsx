"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Terminal, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/projects";
import { studies } from "@/lib/case-studies";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { appleEase } from "@/lib/motion";
import { StudyDiagram } from "./case-study-diagrams";
import styles from "./case-study.module.css";

export function CaseStudy({project}: {project:Project}) {
  const study = studies[project.slug];
  const reduced = useReducedMotion();
  const [active,setActive] = useState(study.sections[0].id);
  const [expanded,setExpanded] = useState(false);
  useEffect(() => {
    setActive(study.sections[0].id);
    setExpanded(false);
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let id = study.sections[0].id;
        for (const section of study.sections) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= 150) id = section.id;
        }
        setActive(current => current === id ? current : id);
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
  const index = projects.findIndex(p=>p.slug===project.slug);
  const previous = projects[index-1]; const next = projects[index+1];
  const contents = (mobile:boolean) => <nav aria-label={mobile ? "Mobile case study contents" : "Case study contents"} className="space-y-1">{study.sections.map((section,i)=><a key={section.id} href={`#${section.id}`} aria-current={active===section.id ? "location" : undefined} onClick={event=>{event.preventDefault();setExpanded(false);document.getElementById(section.id)?.scrollIntoView({behavior:reduced?"instant":"smooth",block:"start"});}} className={`flex min-h-10 items-center gap-3 rounded-r-md border-l-2 px-3 py-2 text-sm transition-colors ${active===section.id ? "border-[var(--accent-indigo)] bg-[var(--accent-indigo)]/10 text-[var(--accent-indigo)]" : "border-border text-muted-foreground hover:text-foreground"}`}><span className="font-mono text-xs opacity-70">{String(i+1).padStart(2,"0")}</span>{section.title}</a>)}</nav>;
  return <main className={`${styles.study} relative min-h-screen min-w-0 bg-background`}><div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-30 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"/>
    <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-36 lg:px-10">
      <motion.header initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.55,ease:appleEase}}>
        <Link href="/projects" scroll={false} className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4"/> Back to projects</Link>
        <div className="flex items-center gap-2 break-all font-mono text-xs text-[var(--accent-green)] sm:text-sm"><Terminal className="h-4 w-4 shrink-0"/> $ cat {project.slug}.md</div>
        <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground"><span>{study.organization}</span><span>/</span><span>{project.category}</span><span>/</span><span>{project.status}</span></div>
        <h1 className="mt-4 max-w-5xl break-words text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{project.title}</h1><p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-xl">{study.subtitle}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">{study.metrics.map(metric=><div key={metric.label} className="rounded-xl border border-border bg-card/60 p-4 sm:p-5"><p className="break-words text-2xl font-semibold tracking-tight text-[var(--accent-indigo)]">{metric.value}</p><p className="mt-1 text-xs text-muted-foreground">{metric.label}</p></div>)}</div>
        <div className="mt-4 rounded-xl border border-border bg-card/40 p-5"><p className="font-mono text-xs text-muted-foreground">// my role</p><p className="mt-2 font-medium">{project.role}</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map(tag=><span key={tag} className="rounded-md border border-border px-3 py-1 font-mono text-xs">{tag}</span>)}</div></div>
      </motion.header>
      <div className="mt-12 grid min-w-0 gap-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
        <aside id="study-rail" className="relative hidden min-w-0 lg:block"><div id="study-rail-panel" className={styles.railPanel}><p className="mb-4 font-mono text-xs text-muted-foreground">// on this page</p>{contents(false)}</div></aside>
        <div className="rounded-xl border border-border bg-card/60 p-3 lg:hidden"><button type="button" aria-expanded={expanded} aria-controls="study-mobile-contents" onClick={()=>setExpanded(v=>!v)} className="flex min-h-11 w-full items-center justify-between gap-3 px-2 text-left text-sm font-medium">On this page <ChevronDown className={`h-4 w-4 transition-transform ${expanded?"rotate-180":""}`}/></button>{expanded&&<div id="study-mobile-contents">{contents(true)}</div>}</div>
        <article className="min-w-0 space-y-12 sm:space-y-16">{study.sections.map((section,i)=><motion.section key={`${project.slug}-${section.id}`} id={section.id} initial={reduced?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}} transition={{duration:.45,ease:appleEase}} className="scroll-mt-32 border-t border-border pt-7 sm:pt-9"><p className="mb-2 font-mono text-xs text-[var(--accent-indigo)]">{String(i+1).padStart(2,"0")} / CASE STUDY</p><h2 className="mb-5 break-words text-2xl font-semibold tracking-tight sm:text-3xl">{reduced ? section.title : <><span className="sr-only">{section.title}</span><span aria-hidden="true"><EncryptedText text={section.title} revealDelayMs={35} /></span></>}</h2><div className="space-y-4 text-base leading-7 text-muted-foreground">{section.paragraphs.map(p=><motion.p key={p} initial={reduced?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:.55,ease:appleEase}}>{p}</motion.p>)}</div>
          {section.points&&<ul className="mt-5 space-y-3">{section.points.map(p=><motion.li key={p} initial={reduced?false:{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.4,ease:appleEase}} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"><Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-green)]"/>{p}</motion.li>)}</ul>}
          {section.diagram&&<StudyDiagram slug={project.slug} section={section.id} diagram={section.diagram}/>}
          {section.decisions&&<div className="mt-6 grid gap-3 sm:grid-cols-2">{section.decisions.map(d=><div key={d.title} className="min-w-0 rounded-xl border border-border bg-card/50 p-5"><h3 className="mb-3 font-semibold">{d.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{d.choice}</p><div className="mt-4 border-t border-border pt-3"><p className="mb-1 font-mono text-xs text-[var(--accent-indigo)]">// trade-off</p><p className="text-sm leading-relaxed text-muted-foreground">{d.tradeoff}</p></div></div>)}</div>}
          {section.example&&<div className="mt-6 overflow-hidden rounded-xl border border-border bg-card"><div className="flex items-center gap-2 border-b border-border px-4 py-3"><span className="h-2 w-2 rounded-full bg-red-400"/><span className="h-2 w-2 rounded-full bg-amber-400"/><span className="h-2 w-2 rounded-full bg-emerald-400"/><span className="ml-2 text-xs text-muted-foreground">{section.example.title}</span></div><div className="space-y-2 p-4 font-mono text-xs leading-relaxed text-[var(--accent-green)] sm:text-sm">{section.example.lines.map(line=><p key={line} className="break-words">{line}</p>)}</div></div>}
        </motion.section>)}<p className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">Professional case study. Internal endpoints, credentials, sensitive infrastructure configuration and institutional data are intentionally omitted.</p>
        <div className="grid gap-3 sm:grid-cols-2">{[previous,next].map((p,i)=>p?<Link key={p.slug} href={`/projects/${p.slug}`} scroll={false} className="group rounded-xl border border-border bg-card/50 p-5 transition-colors hover:border-[var(--accent-indigo)]"><span className="flex items-center gap-2 text-xs text-muted-foreground">{i===0&&<ArrowLeft className="h-4 w-4"/>}{i===0?"Previous project":"Next project"}{i===1&&<ArrowRight className="h-4 w-4"/>}</span><p className="mt-2 font-medium group-hover:text-[var(--accent-indigo)]">{p.title}</p></Link>:<Link key={i} href="/projects" scroll={false} className="rounded-xl border border-border p-5 text-sm hover:border-[var(--accent-indigo)]">All projects <ArrowRight className="ml-2 inline h-4 w-4"/></Link>)}</div><Link href="/#contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background">Get in touch <ArrowRight className="h-4 w-4"/></Link></article>
      </div>
    </div>
  </main>;
}
