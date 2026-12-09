"use client";
import { useEffect, useId, useRef, useState } from "react";
import {
  Workflow,
  Database,
  Code2,
  ShieldCheck,
  GitBranch,
  MessageSquare,
  TriangleAlert,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
} from "lucide-react";
import {
  WIDTH,
  HEIGHT,
  nodes,
  edges,
  groups,
  type Kind,
  type AssemblyNode,
} from "@/lib/case-studies/workforce-assembly";
const kinds = {
  call: {
    label: "Orchestration",
    color: "var(--accent-indigo)",
    icon: Workflow,
  },
  data: {
    label: "Data processing",
    color: "var(--accent-green)",
    icon: Database,
  },
  api: { label: "REST API", color: "var(--accent-violet)", icon: Code2 },
  valid: { label: "Validation", color: "var(--chart-5)", icon: ShieldCheck },
  route: { label: "Routing", color: "var(--accent-cyan)", icon: GitBranch },
  msg: {
    label: "Notification",
    color: "var(--muted-foreground)",
    icon: MessageSquare,
  },
  error: {
    label: "Error handling",
    color: "var(--destructive)",
    icon: TriangleAlert,
  },
};
function Glyph({
  kind,
  x,
  y,
  size = 20,
}: {
  kind: Kind;
  x: number;
  y: number;
  size?: number;
}) {
  const Icon = kinds[kind].icon;
  return (
    <Icon
      x={x}
      y={y}
      width={size}
      height={size}
      color={kinds[kind].color}
      strokeWidth={1.7}
    />
  );
}
export function AssemblyViewer() {
  const uid = useId().replace(/:/g, "");
  const viewport = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    root = useRef<HTMLDivElement>(null),
    expandButton = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(1),
    [full, setFull] = useState(false),
    [selected, setSelected] = useState<AssemblyNode | null>(null);
  const fit = () => {
    if (viewport.current)
      setZoom(
        Math.min(1, Math.max(0.15, (viewport.current.clientWidth - 4) / WIDTH)),
      );
  };
  useEffect(() => {
    viewport.current?.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [full]);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (full && !d.open) d.showModal();
    else if (!full && d.open) d.close();
  }, [full]);

  function jump(id: string) {
    const g = groups.find((g) => g.id === id);
    if (g)
      viewport.current?.scrollTo({
        top: g.y * zoom,
        left: g.x * zoom,
        behavior: "auto",
      });
  }
  const renderCanvas = () => (
    <>
      <div className="flex shrink-0 flex-wrap items-center gap-[0.4rem] border-b border-border bg-card p-[0.7rem] [&_strong]:mr-auto [&_strong]:text-[0.8rem] max-[540px]:[&_strong]:w-full [&_button]:min-h-[34px] [&_button]:max-w-full [&_button]:rounded-[6px] [&_button]:border [&_button]:border-border [&_button]:bg-background [&_button]:px-2 [&_button]:py-[0.35rem] [&_button]:text-xs [&_button]:text-foreground [&_button:hover]:border-[var(--accent-indigo)] [&_button:hover]:text-[var(--accent-indigo)] [&_select]:min-h-[34px] [&_select]:max-w-full [&_select]:rounded-[6px] [&_select]:border [&_select]:border-border [&_select]:bg-background [&_select]:px-2 [&_select]:py-[0.35rem] [&_select]:text-xs [&_select]:text-foreground">
        <strong>Integration assembly</strong>
        <select
          aria-label="Navigate to subprocess"
          value=""
          onChange={(e) => jump(e.target.value)}
        >
          <option value="" disabled>
            Navigate to…
          </option>
          {groups
            .filter((g) => !g.inner)
            .map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
        </select>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.15, z - 0.1))}
        >
          <Minus size={15} />
        </button>
        <span className="text-xs text-muted-foreground">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}
        >
          <Plus size={15} />
        </button>
        <button type="button" onClick={fit}>
          Fit
        </button>
        <button
          ref={expandButton}
          type="button"
          aria-label={full ? "Close expanded view" : "Expand workflow"}
          onClick={() => setFull((v) => !v)}
        >
          {full ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
      </div>
      <div
        className={
          full
            ? "min-h-0 flex-1 overflow-auto overscroll-contain bg-background [background-image:radial-gradient(var(--muted-foreground)_0.55px,transparent_0.55px)] [background-size:16px_16px]"
            : "h-[clamp(350px,55vh,600px)] overflow-auto overscroll-contain bg-background [background-image:radial-gradient(var(--muted-foreground)_0.55px,transparent_0.55px)] [background-size:16px_16px]"
        }
        ref={viewport}
        tabIndex={0}
        aria-label="Scrollable integration assembly"
      >
        <svg
          className="block max-w-none shrink-0 [&_text]:select-none [&_text]:[font-family:inherit]"
          width={WIDTH * zoom}
          height={HEIGHT * zoom}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="group"
          aria-label="Sanitized Studio integration assembly"
        >
          <defs>
            {[false, true].map((error) => (
              <marker
                key={String(error)}
                id={`${uid}-${error ? "err" : "arrow"}`}
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path
                  d="M0 0L8 4L0 8z"
                  fill={error ? kinds.error.color : "var(--muted-foreground)"}
                />
              </marker>
            ))}
          </defs>
          {groups.map((g) => (
            <g key={g.id}>
              <rect
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={8}
                className={
                  g.inner
                    ? "fill-background stroke-border [fill-opacity:0.65] [stroke-dasharray:4_4]"
                    : "fill-card stroke-border [stroke-width:1.5]"
                }
              />
              {!g.inner && (
                <>
                  <path
                    d={`M${g.x} ${g.y + 36}H${g.x + g.w}`}
                    stroke="var(--border)"
                  />
                  <Glyph kind="call" x={g.x + 12} y={g.y + 9} />
                </>
              )}
              <text
                x={g.x + (g.inner ? 12 : 40)}
                y={g.y + 24}
                className={
                  g.inner
                    ? "fill-muted-foreground text-[13px] font-semibold"
                    : "fill-foreground text-[15px] font-[650]"
                }
              >
                {g.title}
              </text>
            </g>
          ))}
          {edges.map((e) => {
            const d = e.points
              .map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`)
              .join(" ");
            return (
              <path
                key={e.id}
                d={d}
                className={
                  e.error
                    ? "fill-none stroke-destructive [stroke-width:1.4] [stroke-opacity:0.8] [stroke-linejoin:round]"
                    : "fill-none stroke-muted-foreground [stroke-width:1.4] [stroke-opacity:0.8] [stroke-linejoin:round]"
                }
                markerEnd={`url(#${uid}-${e.error ? "err" : "arrow"})`}
              />
            );
          })}
          {nodes.map((n) => (
            <g
              key={n.id}
              className="group cursor-pointer outline-none"
              role="button"
              tabIndex={0}
              aria-label={n.title}
              aria-pressed={selected?.id === n.id}
              onClick={() => setSelected(n)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(n);
                }
              }}
            >
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                rx={6}
                className="fill-card [stroke-width:1.5] group-hover:[stroke:var(--accent-indigo)] group-hover:[stroke-width:2.5] group-focus-visible:[stroke:var(--accent-indigo)] group-focus-visible:[stroke-width:2.5]"
                stroke={
                  selected?.id === n.id
                    ? "var(--accent-indigo)"
                    : "var(--border)"
                }
              />
              <rect
                x={n.x + 1}
                y={n.y + 1}
                width={4}
                height={n.h - 2}
                rx={2}
                fill={kinds[n.kind].color}
              />
              <Glyph kind={n.kind} x={n.x + 12} y={n.y + 13} />
              <text
                x={n.x + 38}
                y={n.y + 29}
                className="fill-foreground text-[12px] font-[650]"
              >
                {n.title}
              </text>
              {n.steps && (
                <>
                  <path
                    d={`M${n.x + 10} ${n.y + 42}H${n.x + n.w - 10}`}
                    stroke="var(--border)"
                  />
                  {n.steps.map((s, i) => {
                    const cx = n.x + ((i + 0.5) * n.w) / n.steps!.length;
                    return (
                      <g key={i}>
                        <Glyph kind={s.kind} x={cx - 10} y={n.y + 56} />
                        <text
                          x={cx}
                          y={n.y + 92}
                          className="fill-muted-foreground text-[11px]"
                          textAnchor="middle"
                        >
                          {s.label}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}
              {[n.x, n.x + n.w].map((x) => (
                <circle
                  key={x}
                  cx={x}
                  cy={n.y + n.h / 2}
                  r={2.6}
                  fill="var(--card)"
                  stroke="var(--muted-foreground)"
                />
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-[0.6rem] border-t border-border p-[0.8rem] max-[540px]:gap-[0.4rem] [&_span]:flex [&_span]:items-center [&_span]:gap-[0.3rem] [&_span]:text-[0.7rem] [&_span]:text-muted-foreground">
        {(Object.keys(kinds) as Kind[]).map((k) => {
          const Icon = kinds[k].icon;
          return (
            <span key={k}>
              <Icon size={15} color={kinds[k].color} />
              {kinds[k].label}
            </span>
          );
        })}
      </div>
      <div
        className="min-h-20 shrink-0 border-t border-border bg-card px-4 py-[0.85rem] max-[540px]:min-h-[60px] [&_strong]:text-[0.85rem] [&_p]:my-[0.3rem]! [&_p]:text-[0.8rem]"
        aria-live="polite"
      >
        <strong>{selected?.title || "Explore the assembly"}</strong>
        <p>
          {selected?.description ||
            "Select a component to inspect its responsibility. Use zoom or the subprocess menu to navigate."}
        </p>
      </div>
    </>
  );
  return (
    <figure className="my-6 min-w-0 [&_figcaption]:mt-[0.7rem] [&_figcaption]:text-xs [&_figcaption]:leading-[1.7] [&_figcaption]:text-muted-foreground">
      <div
        className="overflow-hidden rounded-[10px] border border-border bg-card"
        ref={root}
      >
        {!full && renderCanvas()}
        <dialog
          ref={dialog}
          className="fixed inset-4 m-auto h-[calc(100%_-_2rem)] w-[calc(100%_-_2rem)] max-h-none max-w-none overflow-hidden rounded-[10px] border border-border bg-card p-0 text-foreground open:flex open:flex-col backdrop:bg-black/60 max-[540px]:inset-0 max-[540px]:h-full max-[540px]:w-full max-[540px]:rounded-none"
          onCancel={() => setFull(false)}
          onClose={() => {
            setFull(false);
            requestAnimationFrame(() => expandButton.current?.focus());
          }}
        >
          {full && renderCanvas()}
        </dialog>
      </div>
      <figcaption>
        Sanitized reconstruction of the integration assembly. Local subprocess
        calls are shown as separate groups; the shared HTTP executor is invoked
        by all three API flows. Internal identifiers, expressions and
        environment configuration are omitted.
      </figcaption>
    </figure>
  );
}
