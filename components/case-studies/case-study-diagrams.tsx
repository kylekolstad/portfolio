"use client";
import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpDown,
  ArrowRight,
  Database,
  ShieldCheck,
  Server,
  Layers,
  Globe,
  Container,
  GitBranch,
  Activity,
  FileText,
} from "lucide-react";
import type { StudySection } from "@/lib/case-studies";

type DiagramData = NonNullable<StudySection["diagram"]>;
function nodeIcon(title: string) {
  const t = title.toLowerCase();
  if (/postgres|oracle|database|persistence|warehouse/.test(t))
    return { Icon: Database, tone: "var(--accent-green)" };
  if (/redis|cache/.test(t))
    return { Icon: Layers, tone: "var(--accent-green)" };
  if (/security|auth|jwt|okta|scan|verification|secret/.test(t))
    return { Icon: ShieldCheck, tone: "var(--accent-violet)" };
  if (/container|replica|kubernetes|runtime|workload/.test(t))
    return { Icon: Container, tone: "var(--accent-cyan)" };
  if (/git|branch|promotion|source change/.test(t))
    return { Icon: GitBranch, tone: "var(--accent-indigo)" };
  if (/monitor|health|metrics|log|job history/.test(t))
    return { Icon: Activity, tone: "var(--accent-cyan)" };
  if (/client|consumer|browser/.test(t))
    return { Icon: Globe, tone: "var(--accent-indigo)" };
  if (/configuration|overlay|image|manifest/.test(t))
    return { Icon: FileText, tone: "var(--accent-indigo)" };
  return { Icon: Server, tone: "var(--accent-indigo)" };
}
function Node({
  title,
  detail,
  future = false,
}: {
  title: string;
  detail: string;
  future?: boolean;
}) {
  const { Icon, tone } = nodeIcon(title);
  return (
    <div
      className={`min-w-0 rounded-xl border bg-background p-3 text-center sm:p-4 ${future ? "border-dashed border-[var(--accent-green)]" : "border-border"}`}
    >
      <Icon
        size={22}
        className="mx-auto mb-2"
        style={{ color: tone }}
        aria-hidden="true"
      />
      <p className="break-words text-sm font-semibold">{title}</p>
      <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}
function Flow({
  label,
  both = false,
  future = false,
}: {
  label: string;
  both?: boolean;
  future?: boolean;
}) {
  const reduced = useReducedMotion();
  const Icon = both ? ArrowUpDown : ArrowDown;
  return (
    <div
      className={`flex min-h-12 items-center justify-center gap-2 py-2 text-xs ${future ? "text-[var(--accent-green)]" : "text-[var(--accent-indigo)]"}`}
    >
      <motion.span
        initial={false}
        whileInView={reduced ? {} : { opacity: [0.45, 1, 0.7] }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Icon className="h-4 w-4 shrink-0" />
      </motion.span>
      <span className="max-w-[85%] break-words text-center">{label}</span>
    </div>
  );
}
function Boundary({
  title,
  children,
  future = false,
}: {
  title: string;
  children: ReactNode;
  future?: boolean;
}) {
  return (
    <div
      className={`min-w-0 rounded-xl border p-3 sm:p-4 ${future ? "border-dashed border-[var(--accent-green)]/60" : "border-[var(--accent-indigo)]/40"}`}
    >
      <p
        className={`mb-3 font-mono text-xs ${future ? "text-[var(--accent-green)]" : "text-[var(--accent-indigo)]"}`}
      >
        {title}
      </p>
      {children}
    </div>
  );
}
function Pair({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 gap-3 sm:grid-cols-2">{children}</div>;
}
function Kafka() {
  return (
    <>
      <Pair>
        <Node title="Applications" detail="Synchronous service consumers" />
        <Node
          title="Enterprise systems"
          detail="Workday, Banner and other sources"
        />
      </Pair>
      <Flow both label="REST requests / responses and enterprise data access" />
      <Boundary title="Current API foundation · testing">
        <Node
          title="Enterprise API platform"
          detail="Spring Boot · reusable services · PostgreSQL · Redis"
        />
      </Boundary>
      <Boundary title="Proposed event-driven extension" future>
        <Flow
          both
          future
          label="Publish domain events / consume subscribed events"
        />
        <Node
          future
          title="Apache Kafka"
          detail="Event topics · decoupled producers and consumers"
        />
        <Flow future label="Independent subscriptions" />
        <Pair>
          <Node
            future
            title="Warehouse ingestion"
            detail="Validate, transform and load selected events"
          />
          <Node
            future
            title="Other event consumers"
            detail="Asynchronous business processing"
          />
        </Pair>
        <Flow future label="Ingestion pipeline writes curated data" />
        <Node future title="Data warehouse" detail="Analytics and reporting" />
        <p className="mt-3 text-xs text-muted-foreground">
          Other enterprise producers may also publish to Kafka through suitable
          connectors or integration services. Kafka is proposed, not deployed.
        </p>
      </Boundary>
    </>
  );
}
function Framework() {
  return (
    <>
      <Boundary title="Before / independent implementations">
        <div className="grid gap-2 sm:grid-cols-3">
          {["A", "B", "C"].map((x) => (
            <Node
              key={x}
              title={`Client ${x}`}
              detail="Repeated foundational work and custom features"
            />
          ))}
        </div>
      </Boundary>
      <Flow label="Extract recurring implementation patterns" />
      <Boundary title="After / shared foundation">
        <div className="grid gap-2 sm:grid-cols-3">
          {["A", "B", "C"].map((x) => (
            <Node
              key={x}
              title={`Client ${x}`}
              detail="Project-specific features"
            />
          ))}
        </div>
        <Flow label="Compose and extend shared capabilities" />
        <Node
          title="Reusable framework and component library"
          detail="Common implementation patterns and reusable interface capabilities"
        />
      </Boundary>
      <div className="mt-4 flex items-center justify-center gap-4 text-center">
        <div>
          <p className="text-2xl font-semibold">3</p>
          <p className="text-xs text-muted-foreground">Developers before</p>
        </div>
        <ArrowRight className="h-5 w-5 text-[var(--accent-green)]" />
        <div>
          <p className="text-2xl font-semibold text-[var(--accent-green)]">1</p>
          <p className="text-xs text-muted-foreground">Developer after</p>
        </div>
      </div>
    </>
  );
}
export function StudyDiagram({
  slug,
  section,
  diagram,
}: {
  slug: string;
  section: string;
  diagram: DiagramData;
}) {
  let content: ReactNode;
  if (slug === "enterprise-api-platform" && section === "future")
    content = <Kafka />;
  else if (slug === "reusable-web-framework") content = <Framework />;
  else
    content = diagram.rows.map((row, i) => (
      <div key={i}>
        {i > 0 && (
          <div
            className="flex h-9 items-center justify-center text-muted-foreground"
            aria-hidden="true"
          >
            <ArrowDown size={18} />
          </div>
        )}
        <div
          className={`grid gap-2 ${row.length === 1 ? "grid-cols-1" : row.length === 2 ? "grid-cols-2" : row.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}
        >
          {row.map((n) => (
            <Node key={n.label} title={n.label} detail={n.detail} />
          ))}
        </div>
      </div>
    ));
  return (
    <figure className="my-7 min-w-0 rounded-2xl border border-border bg-card/60 p-4 sm:p-6">
      <figcaption className="mb-5 font-mono text-xs text-[var(--accent-green)]">
        // {diagram.title}
      </figcaption>
      <div className="mx-auto max-w-3xl space-y-2">{content}</div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        {diagram.note}
      </p>
    </figure>
  );
}
