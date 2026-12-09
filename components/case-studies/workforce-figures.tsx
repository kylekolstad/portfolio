"use client";
import { FileSpreadsheet, ArrowDown, ArrowLeftRight } from "lucide-react";
import { AssemblyViewer } from "./workforce-assembly";

type Kind = "assembly" | "matching" | "rooms" | "multipart";
const exact = ["North", "Campus", "Biomedical", "Research"];
function Tokens({ words }: { words: string[] }) {
  return (
    <div className="my-[0.7rem] flex flex-wrap gap-[0.35rem]">
      {words.map((w) => (
        <span
          key={w}
          className={
            "rounded-[5px] border border-border bg-background px-2 py-1 text-[0.8rem] text-muted-foreground " +
            (exact.includes(w)
              ? "[--match:var(--accent-green)] [border-color:color-mix(in_srgb,var(--match)_55%,var(--border))] [background:color-mix(in_srgb,var(--match)_9%,var(--card))] text-foreground!"
              : /^Centr[ee]$|^Center$/.test(w)
                ? "[--match:var(--chart-5)] [border-color:color-mix(in_srgb,var(--match)_55%,var(--border))] [background:color-mix(in_srgb,var(--match)_9%,var(--card))] text-foreground!"
                : "")
          }
        >
          {w}
        </span>
      ))}
    </div>
  );
}
function Matching() {
  return (
    <figure className="my-[1.4rem] overflow-hidden rounded-[10px] border border-border bg-card text-foreground [&_figcaption]:border-b [&_figcaption]:border-border [&_figcaption]:bg-[color-mix(in_srgb,var(--muted)_50%,var(--card))] [&_figcaption]:px-[1.2rem] [&_figcaption]:py-4 [&_strong]:font-[650] [&_small]:my-1 [&_small]:block [&_small]:text-xs [&_small]:leading-[1.6] [&_small]:text-muted-foreground">
      <figcaption>
        <strong>Reconciling inconsistent location names</strong>
        <small>Illustrative example · fictional organizational data</small>
      </figcaption>
      <div className="p-[clamp(0.8rem,3vw,1.4rem)]">
        <div className="mb-[0.8rem] rounded-lg border border-border p-[0.9rem] [&_strong]:my-[0.35rem] [&_strong]:block [&_strong]:leading-[1.6]">
          <small>Source · Workday</small>
          <strong>North Campus Biomedical Research Centre</strong>
          <Tokens words={[...exact, "Centre"]} />
          <small>5 words · operational location name</small>
        </div>
        <div className="mb-[0.8rem] rounded-lg border border-border p-[0.9rem] [&_strong]:my-[0.35rem] [&_strong]:block [&_strong]:leading-[1.6]">
          <small>Destination · ITSM</small>
          <strong>
            Margaret Wilson Biomedical Research Center – North Campus
          </strong>
          <Tokens
            words={[
              "Margaret",
              "Wilson",
              "Biomedical",
              "Research",
              "Center",
              "North",
              "Campus",
            ]}
          />
          <small>7 words · formal location name</small>
        </div>
        <div className="mt-[1.2rem] border-t border-border pt-4 [&>small]:font-mono [&>small]:tracking-[0.08em] [&>small]:text-[var(--accent-indigo)] [&_p]:text-sm">
          <small>STEP 01</small>
          <h3>Identify exact matches first</h3>
          <p>Four words match exactly, even though their positions differ.</p>
          <div className="grid gap-[0.4rem] [&>div]:grid [&>div]:grid-cols-[1fr_30px_1fr] [&>div]:items-center [&>div]:rounded-[6px] [&>div]:border [&>div]:border-border [&>div]:p-[0.4rem] [&>div]:text-center [&>div]:text-[0.8rem] [&_svg]:m-auto">
            {exact.map((w) => (
              <div
                className="[--match:var(--accent-green)] [border-color:color-mix(in_srgb,var(--match)_55%,var(--border))] [background:color-mix(in_srgb,var(--match)_9%,var(--card))] text-foreground!"
                key={w}
              >
                <span>{w}</span>
                <ArrowLeftRight size={15} />
                <span>{w}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[1.2rem] border-t border-border pt-4 [&>small]:font-mono [&>small]:tracking-[0.08em] [&>small]:text-[var(--accent-indigo)] [&_p]:text-sm">
          <small>STEP 02</small>
          <h3>Evaluate the remaining words</h3>
          <p>
            Secondary matching can recognize the spelling variation without
            replacing established exact matches.
          </p>
          <div className="grid gap-[0.4rem] [&>div]:grid [&>div]:grid-cols-[1fr_30px_1fr] [&>div]:items-center [&>div]:rounded-[6px] [&>div]:border [&>div]:border-border [&>div]:p-[0.4rem] [&>div]:text-center [&>div]:text-[0.8rem] [&_svg]:m-auto">
            <div className="[--match:var(--chart-5)] [border-color:color-mix(in_srgb,var(--match)_55%,var(--border))] [background:color-mix(in_srgb,var(--match)_9%,var(--card))] text-foreground!">
              <span>Centre</span>
              <span>≈</span>
              <span>Center</span>
            </div>
          </div>
        </div>
        <div className="mt-[1.2rem] border-t border-border pt-4 [&>small]:font-mono [&>small]:tracking-[0.08em] [&>small]:text-[var(--accent-indigo)] [&_p]:text-sm">
          <small>STEP 03</small>
          <h3>Normalize against the shorter name</h3>
          <p>
            Additional descriptive words should not automatically penalize an
            otherwise equivalent location.
          </p>
          <div className="rounded-lg border border-border bg-background p-4">
            {[
              {
                label: "Exact coverage using longer name",
                value: "4/7 · 57%",
                width: "57.14%",
                color: "var(--muted-foreground)",
              },
              {
                label: "Exact coverage using shorter name",
                value: "4/5 · 80%",
                width: "80%",
                color: "var(--accent-green)",
              },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between gap-2 text-[0.78rem]">
                  <span>{m.label}</span>
                  <strong>{m.value}</strong>
                </div>
                <div className="mt-2 mb-[0.85rem] h-[7px] overflow-hidden rounded-lg bg-muted [&_span]:block [&_span]:h-full [&_span]:rounded-lg">
                  <span style={{ width: m.width, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="my-[1.1rem] rounded-[7px] border border-border border-l-[3px] border-l-[var(--accent-green)] p-4 [&_p]:text-sm">
          <strong>Strong candidate association</strong>
          <p>
            Four exact matches, one potential approximate match, and two
            additional descriptive words. Final acceptance depends on
            confidence, specificity and ambiguity.
          </p>
        </div>
        <small>
          These percentages are exact-word coverage, not final production
          confidence scores. Matching weights and thresholds are intentionally
          omitted.
        </small>
      </div>
    </figure>
  );
}
function Rooms() {
  return (
    <figure className="my-[1.4rem] overflow-hidden rounded-[10px] border border-border bg-card text-foreground [&_figcaption]:border-b [&_figcaption]:border-border [&_figcaption]:bg-[color-mix(in_srgb,var(--muted)_50%,var(--card))] [&_figcaption]:px-[1.2rem] [&_figcaption]:py-4 [&_strong]:font-[650] [&_small]:my-1 [&_small]:block [&_small]:text-xs [&_small]:leading-[1.6] [&_small]:text-muted-foreground">
      <figcaption>
        <strong>Specificity-aware room matching</strong>
        <small>Fictional identifiers</small>
      </figcaption>
      <div className="p-[clamp(0.8rem,3vw,1.4rem)]">
        <div className="rounded-[7px] border border-border bg-background p-[0.9rem] text-center text-sm [overflow-wrap:anywhere]">
          NORTH-CAMPUS-BIOMED-130A<small>Source room</small>
        </div>
        <ArrowDown className="mx-auto my-[0.6rem] text-[var(--accent-indigo)]" />
        <div className="rounded-[7px] border border-border bg-background p-[0.9rem] text-center text-sm [overflow-wrap:anywhere]">
          Normalize room identifier
        </div>
        <ArrowDown className="mx-auto my-[0.6rem] text-[var(--accent-indigo)]" />
        <div className="grid grid-cols-2 gap-[0.7rem]">
          <div className="rounded-[7px] border border-border bg-background p-[0.9rem] text-center text-sm [overflow-wrap:anywhere]">
            30A<small>Less-specific candidate</small>
          </div>
          <div className="rounded-[7px] border border-border bg-background p-[0.9rem] text-center text-sm [overflow-wrap:anywhere] [--match:var(--accent-green)] [border-color:color-mix(in_srgb,var(--match)_55%,var(--border))] [background:color-mix(in_srgb,var(--match)_9%,var(--card))] text-foreground!">
            130A<small>More-specific candidate</small>
          </div>
        </div>
        <ArrowDown className="mx-auto my-[0.6rem] text-[var(--accent-indigo)]" />
        <div className="rounded-[7px] border border-border bg-background p-[0.9rem] text-center text-sm [overflow-wrap:anywhere]">
          130A<small>Authoritative destination value</small>
        </div>
      </div>
    </figure>
  );
}
function Multipart() {
  return (
    <figure className="my-[1.4rem] overflow-hidden rounded-[10px] border border-border bg-card text-foreground [&_figcaption]:border-b [&_figcaption]:border-border [&_figcaption]:bg-[color-mix(in_srgb,var(--muted)_50%,var(--card))] [&_figcaption]:px-[1.2rem] [&_figcaption]:py-4 [&_strong]:font-[650] [&_small]:my-1 [&_small]:block [&_small]:text-xs [&_small]:leading-[1.6] [&_small]:text-muted-foreground">
      <figcaption>
        <strong>
          <span className="mr-2 font-mono text-[var(--accent-green)]">
            POST
          </span>{" "}
          Employee import operation
        </strong>
        <small>Conceptual request</small>
      </figcaption>
      <div className="p-[clamp(0.8rem,3vw,1.4rem)]">
        <dl className="[&>div]:grid [&>div]:grid-cols-[minmax(90px,1fr)_minmax(0,2fr)] [&>div]:gap-[0.6rem] [&>div]:border-b [&>div]:border-border [&>div]:py-[0.7rem] [&>div]:text-[0.8rem] [&>div]:[overflow-wrap:anywhere] [&_dt]:text-muted-foreground">
          {[
            ["Authorization", "Bearer [redacted]"],
            ["Content-Type", "multipart/form-data"],
            ["Accept", "application/json"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="my-4 flex items-center gap-[0.8rem] rounded-lg border border-border bg-background p-4 [&_svg]:shrink-0 [&_svg]:text-[var(--accent-green)]">
          <FileSpreadsheet size={32} />
          <div>
            <strong>Generated workforce import.xlsx</strong>
            <small>
              Binary file part · Dynamic filename · Content-Disposition metadata
            </small>
          </div>
        </div>
        <small>
          Multipart encoding is handled by the integration runtime. Actual
          endpoints, credentials and file contents are omitted.
        </small>
      </div>
    </figure>
  );
}
export function WorkforceFigure({ kind }: { kind: Kind }) {
  switch (kind) {
    case "assembly":
      return <AssemblyViewer />;
    case "matching":
      return <Matching />;
    case "rooms":
      return <Rooms />;
    case "multipart":
      return <Multipart />;
  }
}
