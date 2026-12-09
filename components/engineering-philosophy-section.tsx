"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Network,
  Scale,
  Code2,
  Workflow,
  Layers,
  SearchCheck,
  Terminal,
} from "lucide-react";

import { TypingCommand } from "@/components/ui/typing-command";
import { EncryptedText } from "@/components/ui/encrypted-text";

import {
  appleEase,
  crispSpring,
  contentGrid,
  introContainer,
  sectionViewport,
  stableLabelReveal,
  stableHeadingReveal,
  stableCopyReveal,
} from "@/lib/motion";

import { cn } from "@/lib/utils";

const INDIGO = "var(--accent-indigo)";
const GREEN = "var(--accent-green)";
const BORDER = "var(--border)";
const MUTED = "var(--muted-foreground)";
const FOREGROUND = "var(--foreground)";
const BACKGROUND = "var(--background)";
const CARD = "var(--card)";

const principles = [
  {
    id: "architecture",
    label: "Architecture",
    icon: Network,
    title: "Architecture Before Implementation",
    description:
      "Understand requirements, constraints, dependencies, and long-term implications before committing to a technical solution.",
    perspective:
      "Architecture should emerge from the problem being solved, not from a predetermined technology or design pattern.",
  },
  {
    id: "trade-offs",
    label: "Trade-offs",
    icon: Scale,
    title: "Pragmatism Over Perfection",
    description:
      "Balance scalability, complexity, opportunity cost, and total cost of ownership.",
    perspective:
      "Design for realistic requirements and anticipated growth without introducing complexity that delivers little practical value.",
  },
  {
    id: "maintainability",
    label: "Clarity",
    icon: Code2,
    title: "Clarity Over Cleverness",
    description:
      "Prioritize readability, correctness, and maintainability over minimizing lines of code or introducing unnecessary abstractions.",
    perspective:
      "The shortest implementation is not always the simplest to understand, debug, extend, or maintain.",
  },
  {
    id: "automation",
    label: "Automation",
    icon: Workflow,
    title: "Automation as Leverage",
    description:
      "Invest in reusable systems, automated workflows, and engineering practices that compound productivity over time.",
    perspective:
      "Automation should eliminate repetitive effort, improve consistency, and create more time for meaningful engineering work.",
  },
  {
    id: "ownership",
    label: "Ownership",
    icon: Layers,
    title: "End-to-End Ownership",
    description:
      "Consider the entire software lifecycle, from requirements and architecture through deployment, security, monitoring, and production support.",
    perspective:
      "A solution is not complete simply because the code works. It must also be deployable, secure, observable, and maintainable.",
  },
  {
    id: "validation",
    label: "Evidence",
    icon: SearchCheck,
    title: "Evidence Over Assumptions",
    description:
      "Validate technical decisions through testing, observation, and critical reasoning.",
    perspective:
      "Leverage AI to accelerate engineering without surrendering independent judgment, verification, or accountability.",
  },
] as const;

type Principle = (typeof principles)[number];
type PrincipleId = Principle["id"];

const fadeReveal = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: appleEase,
    },
  },
};

/* --------------------------------------------------
 * Shared Visualization Components
 * -------------------------------------------------- */

function Diagram({
  children,
  label,
  viewBox = "0 0 400 280",
}: {
  children: import("react").ReactNode;
  label: string;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className="mx-auto block h-auto w-full max-w-[520px] overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

type PulseTiming = { duration: number; windows: [number, number][] };

function SinglePulse({
  timing,
  children,
}: {
  timing: PulseTiming;
  children: import("react").ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;
  const points = new Map<number, number>([
    [0, 0],
    [1, 0],
  ]);
  for (const [start, end] of timing.windows) {
    [0, 1, 0].forEach((value, index) => {
      const t = start + ((end - start) * index) / 2;
      const wrapped = ((t % 1) + 1) % 1;
      points.set(wrapped, value);
    });
    // Interpolate across the cycle boundary for a wrapping node.
    if (start < 0 || end > 1) {
      const boundary = start < 0 ? 0 : 1;
      const phase = ((boundary - start) / (end - start)) * 2;
      const values = [0, 1, 0];
      const i = Math.min(1, Math.floor(phase));
      const value = values[i] + (values[i + 1] - values[i]) * (phase - i);
      points.set(0, value);
      points.set(1, value);
    }
  }
  const entries = [...points.entries()].sort((a, b) => a[0] - b[0]);
  return (
    <g opacity={0} pointerEvents="none" aria-hidden="true">
      <animate
        attributeName="opacity"
        values={entries.map((e) => e[1]).join(";")}
        keyTimes={entries.map((e) => e[0]).join(";")}
        dur={`${timing.duration}s`}
        repeatCount="indefinite"
        calcMode="linear"
      />
      {children}
    </g>
  );
}

function DiagramNode({
  x,
  y,
  width = 112,
  height = 44,
  label,
  active = false,
  success = false,
  delay = 0,
  pulse,
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  label: string;
  active?: boolean;
  success?: boolean;
  delay?: number;
  pulse?: PulseTiming;
}) {
  const reducedMotion = useReducedMotion();

  const accent = success ? GREEN : INDIGO;

  return (
    <motion.g
      initial={{
        opacity: reducedMotion ? 1 : 0,
      }}
      animate={{ opacity: 1 }}
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : delay,
        ease: appleEase,
      }}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={8}
        fill={active || success ? accent : BACKGROUND}
        fillOpacity={active || success ? 0.08 : 1}
        stroke={active || success ? accent : BORDER}
        strokeOpacity={active || success ? 0.65 : 1}
        strokeWidth={1}
      />

      {pulse && (
        <SinglePulse timing={pulse}>
          <rect
            x={x - 2}
            y={y - 2}
            width={width + 4}
            height={height + 4}
            rx={10}
            fill="none"
            stroke={accent}
            strokeWidth={5}
            strokeOpacity={0.16}
          />
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            rx={8}
            fill="none"
            stroke={accent}
            strokeWidth={1.8}
          />
        </SinglePulse>
      )}
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={success ? GREEN : FOREGROUND}
        fontSize={12}
        fontWeight={500}
      >
        {label}
      </text>
    </motion.g>
  );
}

function DiagramCaption({
  x = 200,
  y,
  children,
}: {
  x?: number;
  y: number;
  children: import("react").ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={MUTED}
      fontSize={11}
      className="font-mono"
    >
      {children}
    </text>
  );
}

function Connection({
  d,
  color = INDIGO,
  dashed = false,
  opacity = 0.65,
}: {
  d: string;
  color?: string;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "5 5" : undefined}
      opacity={opacity}
    />
  );
}

/*
 * The signal follows the exact same SVG path as the
 * visible connection. This prevents disconnected
 * lines and inconsistent movement.
 */
/*
 * One signal follows a complete route. Opacity keyframes hide it
 * while it passes through nodes, and keep the loop reset invisible.
 */
function ProcessSignal({
  d,
  duration,
  keyTimes,
  opacityValues,
  color = INDIGO,
  discrete = false,
}: {
  d: string;
  duration: number;
  keyTimes: string;
  opacityValues: string;
  color?: string;
  discrete?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <g aria-hidden="true" opacity={0}>
      <animateMotion
        path={d}
        dur={`${duration}s`}
        repeatCount="indefinite"
        calcMode="paced"
      />
      <animate
        attributeName="opacity"
        values={opacityValues}
        keyTimes={keyTimes}
        dur={`${duration}s`}
        repeatCount="indefinite"
        calcMode={discrete ? "discrete" : "linear"}
      />
      <circle r={7} fill={color} opacity={0.12} />
      <circle r={3} fill={color} />
    </g>
  );
}

function Arrow({
  x,
  y,
  direction = "right",
  color = INDIGO,
}: {
  x: number;
  y: number;
  direction?: "right" | "left" | "up" | "down";
  color?: string;
}) {
  const rotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  }[direction];

  return (
    <path
      d="M-5 -4 L0 0 L-5 4"
      transform={`translate(${x} ${y}) rotate(${rotation})`}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function AnimatedCurve({
  d,
  color,
  delay = 0,
  dashed = false,
}: {
  d: string;
  color: string;
  delay?: number;
  dashed?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  if (dashed) {
    return (
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeDasharray="5 5"
        initial={{
          opacity: reducedMotion ? 1 : 0,
        }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          delay: reducedMotion ? 0 : delay,
        }}
      />
    );
  }

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{
        pathLength: reducedMotion ? 1 : 0,
        opacity: reducedMotion ? 1 : 0,
      }}
      animate={{
        pathLength: 1,
        opacity: 1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 1.25,
        delay: reducedMotion ? 0 : delay,
        ease: appleEase,
      }}
    />
  );
}

/* --------------------------------------------------
 * Architecture Before Implementation
 * -------------------------------------------------- */

function ArchitectureVisualization() {
  const firstConnection = "M172 64 H228";

  const secondConnection = "M294 88 V152";

  const thirdConnection = "M228 176 H172";

  const feedbackConnection =
    "M106 200 V224 Q106 240 90 240 H22 Q10 240 10 228 V76 Q10 64 22 64 H40";

  return (
    <Diagram label="Requirements lead to evaluation, design, and implementation, with feedback informing future requirements.">
      {/* Connections */}

      <Connection d={firstConnection} />

      <Connection d={secondConnection} />

      <Connection d={thirdConnection} />

      <Connection d={feedbackConnection} color={GREEN} dashed />

      {/* Continuous Architecture Flow */}

      <ProcessSignal
        d="M172 64 H228 H294 V88 V152 V176 H228 H172 H106 V200 V224 Q106 240 90 240 H22 Q10 240 10 228 V76 Q10 64 22 64 H40 H172"
        duration={16}
        keyTimes="0.000000;0.006000;0.055883;0.061883;0.161338;0.167338;0.226062;0.232062;0.331517;0.337517;0.387401;0.393401;0.492856;0.498856;0.848132;0.854132;1.000000"
        opacityValues="0;1;1;0;0;1;1;0;0;1;1;0;0;1;1;0;0"
      />

      {/* Direction Indicators */}

      <Arrow x={224} y={64} />

      <Arrow x={294} y={148} direction="down" />

      <Arrow x={176} y={176} direction="left" />

      <Arrow x={36} y={64} color={GREEN} />

      {/* Architecture Stages */}

      <DiagramNode
        x={40}
        y={40}
        width={132}
        height={48}
        label="Understand"
        pulse={{ duration: 16, windows: [[0.854132, 1]] }}
      />

      <DiagramNode
        x={228}
        y={40}
        width={132}
        height={48}
        label="Evaluate"
        pulse={{ duration: 16, windows: [[0.061883, 0.161338]] }}
        delay={0.1}
      />

      <DiagramNode
        x={228}
        y={152}
        width={132}
        height={48}
        label="Design"
        pulse={{ duration: 16, windows: [[0.232062, 0.331517]] }}
        active
        delay={0.2}
      />

      <DiagramNode
        x={40}
        y={152}
        width={132}
        height={48}
        label="Implement"
        pulse={{ duration: 16, windows: [[0.393401, 0.492856]] }}
        delay={0.3}
      />

      {/* Stage Context */}

      <DiagramCaption x={106} y={108}>
        Requirements
      </DiagramCaption>

      <DiagramCaption x={294} y={108}>
        Constraints
      </DiagramCaption>

      <DiagramCaption x={294} y={220}>
        Architecture
      </DiagramCaption>

      <DiagramCaption x={106} y={140}>
        Execution
      </DiagramCaption>

      <DiagramCaption x={225} y={244}>
        Feedback & refinement
      </DiagramCaption>
    </Diagram>
  );
}

/* --------------------------------------------------
 * Pragmatism Over Perfection
 * -------------------------------------------------- */

function TradeoffsVisualization() {
  const reducedMotion = useReducedMotion();

  const valueCurve = "M42 224 C90 120 125 77 190 56 S290 35 366 32";

  const complexityCurve = "M42 224 C140 221 205 190 254 137 S328 56 366 18";

  return (
    <Diagram label="Conceptual graph showing diminishing returns in value as engineering complexity increases.">
      {/* Chart Grid */}

      {[64, 104, 144, 184].map((y) => (
        <line
          key={y}
          x1={42}
          y1={y}
          x2={366}
          y2={y}
          stroke={BORDER}
          strokeDasharray="3 6"
          opacity={0.65}
        />
      ))}

      {/* Axes */}

      <path
        d="M42 18 V224 H372"
        fill="none"
        stroke={MUTED}
        strokeWidth={1}
        opacity={0.55}
      />

      {/* Practical Design Range */}

      <motion.rect
        x={160}
        y={18}
        width={68}
        height={206}
        rx={4}
        fill={INDIGO}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.07 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          delay: reducedMotion ? 0 : 0.8,
        }}
      />

      {/* Value and Complexity Curves */}

      <AnimatedCurve d={valueCurve} color={GREEN} />

      <AnimatedCurve d={complexityCurve} color={INDIGO} delay={0.2} />

      {/* Design Target */}

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : 1.2,
        }}
      >
        <line
          x1={194}
          y1={56}
          x2={194}
          y2={224}
          stroke={INDIGO}
          strokeDasharray="4 5"
          opacity={0.7}
        />

        <SinglePulse timing={{ duration: 6, windows: [[0.35, 0.75]] }}>
          <circle
            cx={194}
            cy={55}
            r={13}
            fill="none"
            stroke={GREEN}
            strokeWidth={2}
          />
        </SinglePulse>
        <circle cx={194} cy={55} r={10} fill={GREEN} opacity={0.12} />

        <circle cx={194} cy={55} r={4} fill={GREEN} />

        <rect
          x={137}
          y={104}
          width={114}
          height={32}
          rx={6}
          fill={CARD}
          stroke={INDIGO}
          strokeOpacity={0.4}
        />

        <text
          x={194}
          y={124}
          textAnchor="middle"
          fill={FOREGROUND}
          fontSize={11}
        >
          Practical balance
        </text>
      </motion.g>

      {/* Curve Labels */}

      <text x={275} y={58} fill={GREEN} fontSize={12}>
        Value
      </text>

      <text x={281} y={151} fill={INDIGO} fontSize={12}>
        Complexity
      </text>

      <DiagramCaption y={252}>Engineering investment</DiagramCaption>

      <text
        transform="translate(16 124) rotate(-90)"
        textAnchor="middle"
        fill={MUTED}
        fontSize={11}
        className="font-mono"
      >
        Relative impact
      </text>
    </Diagram>
  );
}

/* --------------------------------------------------
 * Clarity Over Cleverness
 * -------------------------------------------------- */

function ClarityVisualization() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="Comparison between an implicit conditional expression and an expressive named boolean."
      className="mx-auto flex w-full min-w-0 max-w-[460px] flex-col"
    >
      {/* Implicit Implementation */}

      <motion.div
        initial={{
          opacity: reducedMotion ? 1 : 0,
          y: reducedMotion ? 0 : 8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.5,
          ease: appleEase,
        }}
        style={{ position: "relative" }}
        className="overflow-hidden rounded-xl border border-border bg-background/60"
      >
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl"
            style={{
              border: "1.5px solid var(--accent-indigo)",
              boxShadow:
                "inset 0 0 12px color-mix(in srgb, var(--accent-indigo) 15%, transparent)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 0] }}
            transition={{
              duration: 6,
              times: [0, 0.16, 0.32, 1],
              delay: 0,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}

        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />

          <span className="font-mono text-[11px] text-muted-foreground">
            Implicit intent
          </span>
        </div>

        <div className="px-4 py-4 font-mono text-[11px] leading-7 sm:text-xs xl:text-sm">
          <div className="break-words">
            <span className="text-[var(--accent-indigo)]">if</span>

            <span className="text-foreground">
              {" (user.active && !user.locked) {"}
            </span>
          </div>

          <div className="pl-4 text-[var(--accent-green)]">
            {"grantAccess();"}
          </div>

          <div className="text-foreground">{"}"}</div>
        </div>
      </motion.div>

      {/* Transformation Connection */}

      <div className="relative flex h-12 items-center justify-center">
        <div className="absolute inset-y-0 left-1/2 w-px bg-border" />

        <motion.div
          initial={{
            scaleY: reducedMotion ? 1 : 0,
          }}
          animate={{ scaleY: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
            delay: reducedMotion ? 0 : 0.4,
            ease: appleEase,
          }}
          className="absolute inset-y-0 left-1/2 w-px origin-top bg-[var(--accent-indigo)]"
        />

        <span className="relative rounded-md border border-border bg-card px-3 py-1 font-mono text-[10px] text-muted-foreground">
          Express intent
        </span>
      </div>

      {/* Expressive Implementation */}

      <motion.div
        initial={{
          opacity: reducedMotion ? 1 : 0,
          y: reducedMotion ? 0 : 8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : 0.7,
          ease: appleEase,
        }}
        style={{ position: "relative" }}
        className="overflow-hidden rounded-xl border border-[var(--accent-green)]/30 bg-[var(--accent-green)]/[0.025]"
      >
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl"
            style={{
              border: "1.5px solid var(--accent-green)",
              boxShadow:
                "inset 0 0 12px color-mix(in srgb, var(--accent-green) 15%, transparent)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 0] }}
            transition={{
              duration: 6,
              times: [0, 0.16, 0.32, 1],
              delay: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}

        <div className="flex items-center gap-2 border-b border-[var(--accent-green)]/15 px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />

          <span className="font-mono text-[11px] text-[var(--accent-green)]">
            Explicit intent
          </span>
        </div>

        <div className="px-4 py-4 font-mono text-[11px] leading-7 sm:text-xs xl:text-sm">
          <div className="break-words">
            <span className="text-[var(--accent-indigo)]">const</span>

            <span className="text-foreground">{" canAccess ="}</span>
          </div>

          <div className="break-words pl-4 text-foreground">
            {"user.active && !user.locked;"}
          </div>

          <div className="h-3" />

          <div>
            <span className="text-[var(--accent-indigo)]">if</span>

            <span className="text-foreground">{" (canAccess) {"}</span>
          </div>

          <div className="pl-4 text-[var(--accent-green)]">
            {"grantAccess();"}
          </div>

          <div className="text-foreground">{"}"}</div>
        </div>
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------
 * Automation as Leverage
 * -------------------------------------------------- */

function AutomationVisualization() {
  const reducedMotion = useReducedMotion();

  const manualEffort = "M42 224 L366 30";

  const automatedEffort = "M42 224 L42 174 L366 120";

  return (
    <Diagram label="Conceptual comparison of cumulative manual effort and automated effort, illustrating initial automation investment and long-term savings.">
      {/* Chart Grid */}

      {[64, 104, 144, 184].map((y) => (
        <line
          key={y}
          x1={42}
          y1={y}
          x2={366}
          y2={y}
          stroke={BORDER}
          strokeDasharray="3 6"
          opacity={0.65}
        />
      ))}

      {/* Axes */}

      <path
        d="M42 18 V224 H372"
        fill="none"
        stroke={MUTED}
        strokeWidth={1}
        opacity={0.55}
      />

      {/* Accumulated Savings */}

      <motion.path
        d="M158 154.5 L366 30 L366 120 Z"
        fill={GREEN}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.09 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          delay: reducedMotion ? 0 : 1.1,
        }}
      />

      {/* Manual Effort */}

      <AnimatedCurve d={manualEffort} color={MUTED} dashed />

      {/* Automated Effort */}

      <AnimatedCurve d={automatedEffort} color={GREEN} delay={0.2} />

      {/* Break-even Point */}

      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : 1.1,
        }}
      >
        <line
          x1={158}
          y1={154.5}
          x2={158}
          y2={224}
          stroke={INDIGO}
          strokeDasharray="4 5"
          opacity={0.7}
        />

        <SinglePulse timing={{ duration: 6, windows: [[0.35, 0.75]] }}>
          <circle
            cx={158}
            cy={154.5}
            r={13}
            fill="none"
            stroke={INDIGO}
            strokeWidth={2}
          />
        </SinglePulse>
        <circle cx={158} cy={154.5} r={9} fill={INDIGO} opacity={0.15} />

        <circle cx={158} cy={154.5} r={4} fill={INDIGO} />

        <text
          x={158}
          y={241}
          textAnchor="middle"
          fill={INDIGO}
          fontSize={10}
          className="font-mono"
        >
          Break-even
        </text>
      </motion.g>

      {/* Chart Labels */}

      <text x={245} y={57} fill={MUTED} fontSize={12}>
        Manual effort
      </text>

      <text x={236} y={151} fill={GREEN} fontSize={12}>
        Automated effort
      </text>

      <text x={280} y={106} textAnchor="middle" fill={GREEN} fontSize={11}>
        Time recovered
      </text>

      <text x={52} y={164} fill={MUTED} fontSize={10}>
        Setup cost
      </text>

      <DiagramCaption y={267}>Repeated executions</DiagramCaption>

      <text
        transform="translate(16 124) rotate(-90)"
        textAnchor="middle"
        fill={MUTED}
        fontSize={11}
        className="font-mono"
      >
        Cumulative effort
      </text>
    </Diagram>
  );
}

/* --------------------------------------------------
 * End-to-End Ownership
 * -------------------------------------------------- */

const lifecycleStages = [
  { label: "Design", x: 200, y: 30 },
  { label: "Develop", x: 318, y: 85 },
  { label: "Test", x: 318, y: 195 },
  { label: "Deploy", x: 200, y: 250 },
  { label: "Operate", x: 82, y: 195 },
  { label: "Improve", x: 82, y: 85 },
];

function OwnershipVisualization() {
  const reducedMotion = useReducedMotion();

  const connections = lifecycleStages.map((stage, index) => {
    const next = lifecycleStages[(index + 1) % lifecycleStages.length];
    const dx = next.x - stage.x;
    const dy = next.y - stage.y;
    const edge = Math.min(
      43 / Math.max(Math.abs(dx), 0.001),
      19 / Math.max(Math.abs(dy), 0.001),
    );
    const length = Math.hypot(dx, dy);
    const inset = edge + 5 / length;
    return {
      x1: stage.x + dx * inset,
      y1: stage.y + dy * inset,
      x2: next.x - dx * inset,
      y2: next.y - dy * inset,
      angle: (Math.atan2(dy, dx) * 180) / Math.PI,
    };
  });

  const lifecyclePath = "M200 30 L318 85 L318 195 L200 250 L82 195 L82 85 Z";
  const visibility = ["0"];
  const times = [0];
  const lengths = lifecycleStages.map((stage, index) => {
    const next = lifecycleStages[(index + 1) % lifecycleStages.length];
    return Math.hypot(next.x - stage.x, next.y - stage.y);
  });
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let traveled = 0;
  connections.forEach((edge, index) => {
    const stage = lifecycleStages[index];
    const start = Math.hypot(edge.x1 - stage.x, edge.y1 - stage.y);
    times.push(
      (traveled + start) / total,
      (traveled + lengths[index] - start) / total,
    );
    visibility.push("1", "0");
    traveled += lengths[index];
  });
  times.push(1);
  visibility.push("0");

  return (
    <Diagram label="Continuous software lifecycle: design, develop, test, deploy, operate, improve, and repeat.">
      {connections.map((edge, index) => (
        <motion.g
          key={index}
          initial={{ opacity: reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            delay: reducedMotion ? 0 : index * 0.08,
          }}
        >
          <path
            d={`M${edge.x1} ${edge.y1} L${edge.x2} ${edge.y2}`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={1.5}
            strokeOpacity={0.65}
          />
          <path
            d="M-5 -4 L0 0 L-5 4"
            transform={`translate(${edge.x2} ${edge.y2}) rotate(${edge.angle})`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
      ))}
      <ProcessSignal
        d={lifecyclePath}
        duration={15}
        discrete
        keyTimes={times.join(";")}
        opacityValues={visibility.join(";")}
      />
      <circle
        cx={200}
        cy={140}
        r={49}
        fill={INDIGO}
        fillOpacity={0.035}
        stroke={INDIGO}
        strokeOpacity={0.13}
      />
      <text
        x={200}
        y={136}
        textAnchor="middle"
        fill={FOREGROUND}
        fontSize={13}
        fontWeight={600}
      >
        Continuous
      </text>
      <text x={200} y={153} textAnchor="middle" fill={INDIGO} fontSize={13}>
        ownership
      </text>
      {lifecycleStages.map((stage, index) => {
        // Use the same distance-based timing as the traveling signal.
        const center =
          lengths.slice(0, index).reduce((sum, length) => sum + length, 0) /
          total;
        const previous =
          (index + lifecycleStages.length - 1) % lifecycleStages.length;
        const incoming =
          Math.hypot(
            connections[previous].x2 - stage.x,
            connections[previous].y2 - stage.y,
          ) / total;
        const outgoing =
          Math.hypot(
            connections[index].x1 - stage.x,
            connections[index].y1 - stage.y,
          ) / total;
        return (
          <DiagramNode
            key={stage.label}
            x={stage.x - 43}
            y={stage.y - 19}
            width={86}
            height={38}
            label={stage.label}
            delay={index * 0.08}
            pulse={{
              duration: 15,
              windows: [[center - incoming, center + outgoing]],
            }}
          />
        );
      })}
    </Diagram>
  );
}

/* --------------------------------------------------
 * Evidence Over Assumptions
 * -------------------------------------------------- */

function EvidenceSignal() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <g aria-hidden="true" opacity={0}>
      <animateMotion
        path="M200 52 V78 V122 V148 V192 V208 Q200 216 208 216 H294 Q302 216 302 224 V232 V251 H366 H382 Q390 251 390 243 V38 Q390 30 382 30 H270 H200 V52 V78 V122 V148 V192 V208 Q200 216 192 216 H106 Q98 216 98 224 V232 V251"
        dur="24s"
        keyPoints="0.00000000;0.02353123;0.06335330;0.08688453;0.12670660;0.24976731;0.32488623;0.64977245;0.73303679;0.75656802;0.79639009;0.81992132;0.85974339;0.98280410;1.00000000;1.00000000"
        keyTimes="0.00000000;0.02689660;0.05172424;0.07862084;0.10344848;0.24410902;0.26893666;0.64028731;0.66511494;0.69201154;0.71683918;0.74373578;0.76856341;0.90922396;0.93405160;1.00000000"
        calcMode="linear"
        repeatCount="indefinite"
      />
      <animate
        attributeName="opacity"
        values="1;0;1;0;1;0;1;0;1;0;1;0;1;0;0;0"
        keyTimes="0.00000000;0.02689660;0.05172424;0.07862084;0.10344848;0.24410902;0.26893666;0.64028731;0.66511494;0.69201154;0.71683918;0.74373578;0.76856341;0.90922396;0.93405160;1.00000000"
        dur="24s"
        calcMode="discrete"
        repeatCount="indefinite"
      />
      <circle r={7} fill={INDIGO} opacity={0.12} />
      <circle r={3} fill={INDIGO} />
    </g>
  );
}

function EvidenceVisualization() {
  const hypothesisPath = "M200 52 V78";

  const experimentPath = "M200 122 V148";

  const supportedPath =
    "M200 192 V208 Q200 216 192 216 H106 Q98 216 98 224 V232";

  const unsupportedPath =
    "M200 192 V208 Q200 216 208 216 H294 Q302 216 302 224 V232";

  const feedbackPath = "M366 251 H382 Q390 251 390 243 V38 Q390 30 382 30 H270";

  return (
    <Diagram
      label="A hypothesis is tested against evidence. Supported findings inform decisions, while unsupported findings lead to a revised hypothesis."
      viewBox="0 0 400 300"
    >
      {/* Main Evaluation Flow */}

      <Connection d={hypothesisPath} />

      <Connection d={experimentPath} />

      {/* Decision Branches */}

      <Connection d={supportedPath} color={GREEN} />

      <Connection d={unsupportedPath} />

      {/* Feedback Loop */}

      <Connection d={feedbackPath} dashed opacity={0.4} />

      {/* Continuous Evaluation Flow */}

      <EvidenceSignal />

      {/* Direction Indicators */}

      <Arrow x={200} y={74} direction="down" />

      <Arrow x={200} y={144} direction="down" />

      <Arrow x={98} y={228} direction="down" color={GREEN} />

      <Arrow x={302} y={228} direction="down" />

      <Arrow x={274} y={30} direction="left" />

      {/* Evaluation Stages */}

      <DiagramNode
        x={130}
        y={8}
        width={140}
        label="Hypothesis"
        pulse={{ duration: 24, windows: [[0.56, 0.64028731]] }}
      />

      <DiagramNode
        x={130}
        y={78}
        width={140}
        label="Experiment"
        pulse={{
          duration: 24,
          windows: [
            [0.0268966, 0.05172424],
            [0.69201154, 0.71683918],
          ],
        }}
        delay={0.1}
      />

      <DiagramNode
        x={130}
        y={148}
        width={140}
        label="Evaluate evidence"
        pulse={{
          duration: 24,
          windows: [
            [0.07862084, 0.10344848],
            [0.74373578, 0.76856341],
          ],
        }}
        active
        delay={0.2}
      />

      {/* Outcomes */}

      <DiagramNode
        x={34}
        y={232}
        width={128}
        height={38}
        label="Inform decision"
        pulse={{ duration: 24, windows: [[0.90922396, 0.99]] }}
        success
        delay={0.3}
      />

      <DiagramNode
        x={238}
        y={232}
        width={128}
        height={38}
        label="Revise hypothesis"
        pulse={{ duration: 24, windows: [[0.24410902, 0.26893666]] }}
        delay={0.3}
      />

      <DiagramCaption x={98} y={290}>
        Supported
      </DiagramCaption>

      <DiagramCaption x={302} y={290}>
        Not supported
      </DiagramCaption>
    </Diagram>
  );
}

/* --------------------------------------------------
 * Visualization Selection
 * -------------------------------------------------- */

function PrincipleVisualization({ id }: { id: PrincipleId }) {
  switch (id) {
    case "architecture":
      return <ArchitectureVisualization />;

    case "trade-offs":
      return <TradeoffsVisualization />;

    case "maintainability":
      return <ClarityVisualization />;

    case "automation":
      return <AutomationVisualization />;

    case "ownership":
      return <OwnershipVisualization />;

    case "validation":
      return <EvidenceVisualization />;
  }
}

/* --------------------------------------------------
 * Principle Description
 * -------------------------------------------------- */

function PrincipleDescription({ principle }: { principle: Principle }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 6,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.25,
        ease: appleEase,
      }}
      className="w-full min-w-0"
    >
      {/* Title */}

      <h3 className="max-w-md text-2xl font-semibold leading-tight tracking-tight text-foreground xl:text-3xl">
        {principle.title}
      </h3>

      {/* Description */}

      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
        {principle.description}
      </p>

      <blockquote className="mt-6 border-l-2 border-[var(--accent-indigo)]/40 pl-4">
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          &ldquo;{principle.perspective}&rdquo;
        </p>
      </blockquote>
    </motion.div>
  );
}

/* --------------------------------------------------
 * Engineering Philosophy Section
 * -------------------------------------------------- */

export function EngineeringPhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [commandStarted, setCommandStarted] = useState(false);

  const reducedMotion = useReducedMotion();

  const activePrinciple = principles[activeIndex];

  return (
    <section
      id="engineering-philosophy"
      aria-labelledby="engineering-philosophy-heading"
      className="relative isolate bg-transparent px-4 py-16 sm:px-6 sm:py-24 lg:py-28 xl:py-32"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl">
        {/* Section Introduction */}

        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={sectionViewport}
          onViewportEnter={() => setCommandStarted(true)}
          variants={introContainer()}
          className="mb-8 sm:mb-10 lg:mb-12"
        >
          <motion.div
            variants={stableLabelReveal}
            className="mb-3 flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--accent-green)] sm:text-sm"
          >
            <Terminal aria-hidden="true" className="h-4 w-4 shrink-0" />

            <span>$</span>

            {reducedMotion ? (
              <span>cat /philosophy.md</span>
            ) : (
              <TypingCommand
                command="cat /philosophy.md"
                active={commandStarted}
                speed={28}
                className="text-[var(--accent-green)]"
              />
            )}
          </motion.div>

          <motion.h2
            id="engineering-philosophy-heading"
            variants={stableHeadingReveal}
            className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
          >
            {reducedMotion ? (
              "Engineering Philosophy"
            ) : (
              <EncryptedText
                text="Engineering Philosophy"
                encryptedClassName="text-muted-foreground"
                revealedClassName="text-foreground"
              />
            )}
          </motion.h2>

          <motion.p
            variants={stableCopyReveal}
            className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I approach engineering as a discipline of decision-making, balancing
            technical depth with practical judgment to build the right solution
            rather than the most complex one.
          </motion.p>
        </motion.div>

        {/* Interactive Content */}

        <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
          {/* Principle Selectors */}

          <motion.div
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={sectionViewport}
            variants={contentGrid(0.04)}
            className="flex min-w-0 flex-col gap-3"
          >
            <motion.div
              variants={fadeReveal}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1"
            >
              <span className="font-mono text-xs text-muted-foreground">
                {"// engineering principles"}
              </span>

              <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                Select a principle to explore
              </span>
            </motion.div>

            <div
              role="group"
              aria-label="Engineering principles"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6"
            >
              {principles.map((principle, index) => {
                const Icon = principle.icon;

                const isActive = activeIndex === index;

                return (
                  <motion.div
                    key={principle.id}
                    variants={fadeReveal}
                    className="min-w-0"
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      aria-controls="philosophy-panel"
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "group relative flex h-full min-h-[72px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center transition-colors duration-300",
                        "sm:min-h-[88px] sm:gap-3 sm:py-4",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isActive
                          ? "border-[var(--accent-indigo)]/40 bg-[var(--accent-indigo)]/5"
                          : "border-border/70 bg-card/40 hover:border-border hover:bg-card/80",
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId={
                            reducedMotion
                              ? undefined
                              : "philosophy-active-indicator"
                          }
                          transition={
                            reducedMotion ? { duration: 0 } : crispSpring
                          }
                          className="absolute inset-x-4 bottom-0 h-[2px] rounded-t-full bg-[var(--accent-indigo)] sm:inset-x-5"
                        />
                      )}

                      <Icon
                        aria-hidden="true"
                        className={cn(
                          "h-5 w-5 shrink-0 transition-colors duration-300 sm:h-6 sm:w-6",
                          isActive
                            ? "text-[var(--accent-indigo)]"
                            : "text-muted-foreground group-hover:text-[var(--accent-indigo)]",
                        )}
                      />

                      <span
                        className={cn(
                          "text-xs font-medium leading-snug transition-colors duration-300 sm:text-sm",
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        {principle.label}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Philosophy Window */}

          <motion.div
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            variants={fadeReveal}
            className="w-full min-w-0"
          >
            <div
              id="philosophy-panel"
              className="overflow-hidden rounded-xl border border-border bg-card sm:rounded-2xl"
            >
              {/* Window Header */}

              <div className="grid min-h-11 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-border bg-muted/30 px-3 py-3 sm:min-h-12 sm:px-5">
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 sm:h-3 sm:w-3" />

                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80 sm:h-3 sm:w-3" />

                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 sm:h-3 sm:w-3" />
                </div>

                <span className="text-center font-mono text-[10px] text-muted-foreground sm:text-xs">
                  philosophy.ts
                </span>

                <span className="justify-self-end whitespace-nowrap font-mono text-[10px] text-muted-foreground sm:text-xs">
                  {String(activeIndex + 1).padStart(2, "0")}
                  {" / "}
                  {String(principles.length).padStart(2, "0")}
                </span>
              </div>

              {/* Terminal Command */}

              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-border/60 px-4 py-3 font-mono text-[11px] leading-relaxed sm:px-6 sm:py-4 sm:text-sm lg:px-8">
                <span className="text-[var(--accent-indigo)]">
                  kyle@portfolio:~$
                </span>

                <span className="text-[var(--accent-green)]">explore</span>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activePrinciple.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.15,
                    }}
                    className="min-w-0 text-muted-foreground [overflow-wrap:anywhere]"
                  >
                    --{activePrinciple.id}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Main Window Content */}

              <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                {/* Description Panel */}

                <div className="flex min-w-0 items-center border-b border-border/60 p-5 sm:p-8 lg:min-h-[400px] lg:border-b-0 lg:border-r lg:p-8 xl:min-h-[440px] xl:p-10">
                  <AnimatePresence mode="wait" initial={false}>
                    <PrincipleDescription
                      key={activePrinciple.id}
                      principle={activePrinciple}
                    />
                  </AnimatePresence>
                </div>

                {/* Visualization Panel */}

                <div className="relative flex min-w-0 items-center justify-center overflow-hidden px-4 py-8 sm:p-8 lg:min-h-[400px] lg:p-6 xl:min-h-[440px] xl:p-10">
                  {/* Dot Grid */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(var(--border) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  {/* Ambient Accent */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, color-mix(in srgb, var(--accent-indigo) 4%, transparent), transparent 75%)",
                    }}
                  />

                  {/* Active Visualization */}

                  <div className="relative z-10 w-full min-w-0 max-w-xl">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activePrinciple.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.22,
                          ease: appleEase,
                        }}
                        className="flex min-w-0 items-center justify-center"
                      >
                        <PrincipleVisualization id={activePrinciple.id} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Accessible Selection Announcement */}

            <span className="sr-only" role="status" aria-live="polite">
              {activePrinciple.title}
            </span>
          </motion.div>
        </div>

        {/* Closing Statement */}

        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={sectionViewport}
          variants={introContainer()}
          className="mx-auto mt-10 max-w-2xl text-center sm:mt-12 lg:mt-14"
        >
          <motion.p
            variants={stableLabelReveal}
            className="mb-3 font-mono text-xs text-[var(--accent-green)]"
          >
            {"// guiding principle"}
          </motion.p>

          <motion.p
            variants={stableHeadingReveal}
            className="text-lg font-semibold leading-relaxed tracking-tight text-foreground sm:text-xl lg:text-2xl"
          >
            <span className="inline-block">Solve the problem.</span>{" "}
            <span className="inline-block text-[var(--accent-indigo)]">
              Design for change.
            </span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
