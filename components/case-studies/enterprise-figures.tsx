"use client";

import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDown,
  BookOpen,
  Box,
  Database,
  Fingerprint,
  Globe,
  Layers,
  Mail,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Workflow,
  LayoutDashboard,
} from "lucide-react";
import type { StudySection } from "@/lib/case-studies";

type Kind = NonNullable<StudySection["technicalFigure"]>;
const modules = [
  {
    name: "Course catalog",
    short: "Public institutional data",
    detail:
      "Paginated catalog and individual course retrieval use cached Oracle-backed data. Refresh logic can preserve last-known-good data under supported failure conditions.",
    Icon: BookOpen,
    tone: "green",
  },
  {
    name: "Email management",
    short: "Administrative resources",
    detail:
      "Restricted CRUD operations for email addresses, groups and memberships use validation, relational constraints and audit calls.",
    Icon: Mail,
    tone: "indigo",
  },
  {
    name: "Authentication",
    short: "Identity-provider integration",
    detail:
      "Okta OAuth2/OIDC browser login and selected identity and CSRF information, without returning authentication tokens.",
    Icon: Fingerprint,
    tone: "violet",
  },
  {
    name: "Session management",
    short: "Distributed session lifecycle",
    detail:
      "Redis-backed server-side sessions support activity tracking, expiration status, extension and revocation of visible sessions.",
    Icon: Users,
    tone: "violet",
  },
  {
    name: "Cache management",
    short: "Administration and metadata",
    detail:
      "Restricted inspection and clearing operations; metadata distinguishes ready, stale, unavailable and empty states.",
    Icon: Layers,
    tone: "green",
  },
  {
    name: "Abuse prevention",
    short: "Request-abuse controls",
    detail:
      "Tracks relevant failed requests and maintains temporary or permanent block states through cached and persisted data.",
    Icon: ShieldCheck,
    tone: "violet",
  },
  {
    name: "Operations",
    short: "Operational management",
    detail:
      "Scheduled-job history, operational notifications, per-user read state and refresh coordination.",
    Icon: Activity,
    tone: "cyan",
  },
  {
    name: "Dashboard",
    short: "Application state overview",
    detail:
      "Aggregates current-user information with course-cache status and refresh metadata.",
    Icon: LayoutDashboard,
    tone: "cyan",
  },
  {
    name: "Integrations",
    short: "Machine-to-machine access",
    detail:
      "A dedicated stateless JWT integration path supports controlled secrets-management operations.",
    Icon: Workflow,
    tone: "indigo",
  },
] as const;
function Figure({
  title,
  children,
  note,
}: {
  title: string;
  children: ReactNode;
  note: string;
}) {
  return (
    <figure className="my-7 min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-foreground [&>figcaption]:flex [&>figcaption]:items-center [&>figcaption]:justify-between [&>figcaption]:gap-3 [&>figcaption]:border-b [&>figcaption]:border-border [&>figcaption]:bg-muted [&>figcaption]:px-4 [&>figcaption]:py-[0.85rem] [&>figcaption]:text-[0.85rem] max-[540px]:[&>figcaption]:flex-wrap [&>figcaption_span]:font-mono [&>figcaption_span]:text-[0.72rem] [&>figcaption_span]:text-muted-foreground">
      <figcaption>
        <strong>{title}</strong>
        <span>Technical figure</span>
      </figcaption>
      <div className="p-4 max-[540px]:p-[0.8rem]">
        {children}
        <p className="mt-4! mb-0! leading-[1.6] font-mono text-[0.72rem] text-muted-foreground">
          {note}
        </p>
      </div>
    </figure>
  );
}
function Flow() {
  return (
    <div
      className="flex h-8 items-center justify-center text-muted-foreground"
      aria-hidden="true"
    >
      <ArrowDown size={19} />
    </div>
  );
}
function Node({
  title,
  detail,
  Icon = Server,
  tone = "indigo",
  status,
}: {
  title: string;
  detail: string;
  Icon?: typeof Server;
  tone?: string;
  status?: string;
}) {
  return (
    <div
      className="flex min-w-0 flex-col items-center gap-[0.3rem] rounded-[0.65rem] border border-border bg-background p-4 text-center max-[540px]:px-[0.4rem] max-[540px]:py-[0.7rem] [--tone:var(--accent-indigo)] data-[tone=green]:[--tone:var(--accent-green)] data-[tone=violet]:[--tone:var(--accent-violet)] data-[tone=cyan]:[--tone:var(--accent-cyan)] data-[tone=amber]:[--tone:#b8872c] data-[tone=red]:[--tone:var(--destructive)] [&_svg]:shrink-0 [&_svg]:text-[var(--tone)] [&_strong]:block [&_strong]:text-[0.85rem] [&_strong]:[overflow-wrap:anywhere] [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:leading-[1.5] [&_small]:text-muted-foreground [&_small]:[overflow-wrap:anywhere]"
      data-tone={tone}
    >
      <Icon size={24} aria-hidden="true" />
      <strong>{title}</strong>
      <small>{detail}</small>
      {status && (
        <span className="font-mono text-[0.7rem] text-[var(--tone)] uppercase">
          {status}
        </span>
      )}
    </div>
  );
}
function Modules() {
  const [index, setIndex] = useState(0);
  return (
    <Figure
      title="Explore application modules"
      note="Select a feature to inspect its implemented responsibility. This is a feature map, not a microservice topology."
    >
      <div className="grid grid-cols-2 gap-[0.65rem] max-[540px]:grid-cols-1">
        {modules.map(({ name, short, Icon, tone }, i) => (
          <button
            key={name}
            type="button"
            className="flex min-w-0 cursor-pointer items-start gap-[0.65rem] rounded-[0.6rem] border border-border bg-background p-[0.8rem] text-left text-foreground [--tone:var(--accent-indigo)] data-[tone=green]:[--tone:var(--accent-green)] data-[tone=violet]:[--tone:var(--accent-violet)] data-[tone=cyan]:[--tone:var(--accent-cyan)] data-[tone=amber]:[--tone:#b8872c] data-[tone=red]:[--tone:var(--destructive)] [&_svg]:shrink-0 [&_svg]:text-[var(--tone)] [&_strong]:block [&_strong]:text-[0.85rem] [&_strong]:[overflow-wrap:anywhere] [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:leading-[1.5] [&_small]:text-muted-foreground [&_small]:[overflow-wrap:anywhere] aria-pressed:border-[var(--accent-indigo)] aria-pressed:bg-[color-mix(in_srgb,var(--accent-indigo)_7%,var(--background))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-indigo)]"
            data-tone={tone}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <Icon size={21} />
            <span>
              <strong>{name}</strong>
              <small>{short}</small>
            </span>
          </button>
        ))}
      </div>
      <div
        className="mt-4 rounded-[0.6rem] border border-border bg-muted p-4 [&_p]:mt-[0.4rem]! [&_p]:mb-0! [&_p]:text-[0.85rem]"
        aria-live="polite"
      >
        <strong>{modules[index].name}</strong>
        <p>{modules[index].detail}</p>
      </div>
    </Figure>
  );
}
const cacheStates = [
  {
    label: "Normal operation",
    cache: "Current catalog",
    oracle: "Available",
    outcome: "Current catalog available",
    detail: "Successful refresh updates cached data and associated metadata.",
    tone: "green",
  },
  {
    label: "Oracle unavailable",
    cache: "Last-known-good catalog",
    oracle: "Unavailable",
    outcome: "Previously retrieved data retained",
    detail:
      "A failed refresh can preserve available cached catalog data. Metadata distinguishes stale data from current data.",
    tone: "amber",
  },
  {
    label: "No cached data",
    cache: "Empty or unavailable",
    oracle: "Unavailable",
    outcome: "Empty fallback possible",
    detail:
      "Without available cached data and with the source unavailable, resilience cannot guarantee a populated result.",
    tone: "red",
  },
] as const;
function Cache() {
  const [index, setIndex] = useState(0);
  const s = cacheStates[index];
  return (
    <Figure
      title="Interactive upstream failure scenario"
      note="Illustrative behavior based on implemented refresh and fallback logic, not a live availability test."
    >
      <div className="mb-4 flex flex-wrap gap-2 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:bg-background [&_button]:px-[0.8rem] [&_button]:py-[0.65rem] [&_button]:text-[0.8rem] [&_button]:text-foreground [&_button[aria-pressed=true]]:border-[var(--accent-indigo)] [&_button[aria-pressed=true]]:bg-[color-mix(in_srgb,var(--accent-indigo)_7%,var(--background))] [&_button[aria-pressed=true]]:text-[var(--accent-indigo)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent-indigo)]">
        {cacheStates.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <Node
        title="Course catalog client"
        detail="Request institutional course information"
        Icon={Globe}
      />
      <Flow />
      <Node title="Course catalog service" detail="Cache-backed data access" />
      <Flow />
      <div className="grid grid-cols-2 gap-[0.65rem] max-[540px]:gap-[0.4rem]">
        <Node
          title="Redis cache"
          detail={s.cache}
          Icon={Layers}
          tone={index === 2 ? "amber" : "green"}
          status={index === 2 ? "NO DATA" : "DATA AVAILABLE"}
        />
        <Node
          title="Oracle"
          detail="Institutional datasource"
          Icon={Database}
          tone={index === 0 ? "green" : "red"}
          status={s.oracle}
        />
      </div>
      <Flow />
      <Node
        title="Refresh & resilience"
        detail="Scheduled refresh · Retry · Circuit breaker · Metadata"
        Icon={RefreshCw}
        tone="violet"
      />
      <div
        className="mt-4 rounded-[0.6rem] border border-border bg-muted p-4 [&_p]:mt-[0.4rem]! [&_p]:mb-0! [&_p]:text-[0.85rem] border-l-[3px] [border-left-color:var(--tone)] [--tone:var(--accent-indigo)] data-[tone=green]:[--tone:var(--accent-green)] data-[tone=violet]:[--tone:var(--accent-violet)] data-[tone=cyan]:[--tone:var(--accent-cyan)] data-[tone=amber]:[--tone:#b8872c] data-[tone=red]:[--tone:var(--destructive)]"
        data-tone={s.tone}
        aria-live="polite"
      >
        <strong>{s.outcome}</strong>
        <p>{s.detail}</p>
      </div>
    </Figure>
  );
}
const rolloutStates = [
  {
    label: "Initial state",
    title: "Initial workload",
    detail: "Two ready replicas serve the existing revision.",
    pods: [
      ["A", "v1", "Ready"],
      ["B", "v1", "Ready"],
    ],
  },
  {
    label: "Begin update",
    title: "Replacement starts",
    detail:
      "An illustrative replacement starts while existing ready replicas remain eligible for traffic.",
    pods: [
      ["A", "v1", "Ready"],
      ["B", "v1", "Ready"],
      ["C", "v2", "Starting"],
    ],
  },
  {
    label: "Readiness check",
    title: "Readiness verified",
    detail:
      "The replacement becomes ready and an older instance is removed; another replacement starts.",
    pods: [
      ["B", "v1", "Ready"],
      ["C", "v2", "Ready"],
      ["D", "v2", "Starting"],
    ],
  },
  {
    label: "Complete",
    title: "Updated workload",
    detail:
      "The illustrative rollout completes with two ready replicas on the new revision.",
    pods: [
      ["C", "v2", "Ready"],
      ["D", "v2", "Ready"],
    ],
  },
];
function Rollout() {
  const [index, setIndex] = useState(0);
  const s = rolloutStates[index];
  return (
    <Figure
      title="Interactive rolling deployment illustration"
      note="Conceptual sequence assumes capacity for a temporary extra replica. Actual behavior depends on rollout configuration, scheduling, readiness and available resources; no zero-downtime guarantee is asserted."
    >
      <div className="mb-4 flex flex-wrap gap-2 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:border-border [&_button]:bg-background [&_button]:px-[0.8rem] [&_button]:py-[0.65rem] [&_button]:text-[0.8rem] [&_button]:text-foreground [&_button[aria-pressed=true]]:border-[var(--accent-indigo)] [&_button[aria-pressed=true]]:bg-[color-mix(in_srgb,var(--accent-indigo)_7%,var(--background))] [&_button[aria-pressed=true]]:text-[var(--accent-indigo)] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--accent-indigo)]">
        {rolloutStates.map((v, i) => (
          <button
            key={v.label}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <Node
        title="Application service"
        detail="Traffic to eligible ready instances"
        Icon={Network}
        tone="cyan"
      />
      <Flow />
      <div className="rounded-[0.7rem] border border-dashed border-[var(--accent-indigo)] p-4 [&>span]:font-mono [&>span]:text-[0.72rem] [&>span]:text-muted-foreground">
        <span>Illustrative workload state</span>
        <div className="mt-[0.8rem] flex flex-wrap gap-[0.6rem] [&>*]:flex-[1_1_110px]">
          {s.pods.map(([id, version, status]) => (
            <Node
              key={id}
              title={`Replica ${id}`}
              detail={`Image revision ${version}`}
              status={status}
              Icon={Box}
              tone={status === "Ready" ? "green" : "amber"}
            />
          ))}
        </div>
        <div className="mt-4 h-[5px] overflow-hidden rounded-[5px] bg-border [&>div]:h-full [&>div]:bg-[var(--accent-indigo)] [&>div]:transition-[width] [&>div]:duration-[400ms] [&>div]:ease-in-out motion-reduce:[&>div]:transition-none">
          <div style={{ width: `${(index + 1) * 25}%` }} />
        </div>
      </div>
      <div
        className="mt-4 rounded-[0.6rem] border border-border bg-muted p-4 [&_p]:mt-[0.4rem]! [&_p]:mb-0! [&_p]:text-[0.85rem] border-l-[3px] [border-left-color:var(--tone)] [--tone:var(--accent-indigo)] data-[tone=green]:[--tone:var(--accent-green)] data-[tone=violet]:[--tone:var(--accent-violet)] data-[tone=cyan]:[--tone:var(--accent-cyan)] data-[tone=amber]:[--tone:#b8872c] data-[tone=red]:[--tone:var(--destructive)]"
        data-tone={index === 1 || index === 2 ? "amber" : "green"}
        aria-live="polite"
      >
        <strong>{s.title}</strong>
        <p>{s.detail}</p>
      </div>
    </Figure>
  );
}
export function EnterpriseFigure({ kind }: { kind: Kind }) {
  switch (kind) {
    case "modules":
      return <Modules />;
    case "cache":
      return <Cache />;
    case "rollout":
      return <Rollout />;
  }
}
