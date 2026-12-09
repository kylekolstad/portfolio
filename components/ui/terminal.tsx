"use client";
import { animate } from "motion";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { WindowFrame } from "@/components/ui/window-frame";
import { appleEase } from "@/lib/motion";

const KEY_SOUNDS_DOWN: Record<string, [number, number]> = {
  A: [31542, 85],
  B: [40621, 107],
  C: [39632, 95],
  D: [32492, 85],
  E: [23317, 83],
  F: [32973, 87],
  G: [33453, 94],
  H: [33986, 93],
  I: [25795, 91],
  J: [34425, 88],
  K: [34932, 90],
  L: [35410, 95],
  M: [41610, 93],
  N: [41103, 90],
  O: [26309, 84],
  P: [26804, 83],
  Q: [22245, 95],
  R: [23817, 92],
  S: [32031, 88],
  T: [24297, 92],
  U: [25313, 95],
  V: [40136, 94],
  W: [22790, 89],
  X: [39148, 76],
  Y: [24811, 93],
  Z: [38694, 80],
  " ": [51541, 144],
  "-": [42594, 90],
  "@": [23317, 83],
  "/": [42594, 90],
  ".": [42594, 90],
  ":": [42594, 90],
  "0": [26309, 84],
  "1": [25313, 95],
  "2": [23317, 83],
  "3": [23817, 92],
  "4": [24297, 92],
  "5": [24811, 93],
  "6": [25313, 95],
  "7": [25795, 91],
  "8": [26309, 84],
  "9": [26804, 83],
  Enter: [19065, 110],
};

const KEY_SOUNDS_UP: Record<string, [number, number]> = {
  A: [31632, 80],
  B: [40736, 95],
  C: [39732, 85],
  D: [32577, 80],
  E: [23402, 80],
  F: [33063, 80],
  G: [33553, 85],
  H: [34081, 85],
  I: [25890, 85],
  J: [34515, 85],
  K: [35027, 85],
  L: [35510, 85],
  M: [41710, 85],
  N: [41198, 85],
  O: [26394, 80],
  P: [26889, 80],
  Q: [22345, 85],
  R: [23912, 85],
  S: [32121, 80],
  T: [24392, 85],
  U: [25413, 85],
  V: [40236, 85],
  W: [22880, 85],
  X: [39228, 70],
  Y: [24911, 85],
  Z: [38779, 75],
  " ": [51691, 130],
  "-": [42689, 85],
  "@": [23402, 80],
  "/": [42689, 85],
  ".": [42689, 85],
  ":": [42689, 85],
  "0": [26394, 80],
  "1": [25413, 85],
  "2": [23402, 80],
  "3": [23912, 85],
  "4": [24392, 85],
  "5": [24911, 85],
  "6": [25413, 85],
  "7": [25890, 85],
  "8": [26394, 80],
  "9": [26889, 80],
  Enter: [19180, 100],
};

function useAudio(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const init = async () => {
      try {
        ctxRef.current = new AudioContext();
        const res = await fetch("/sounds/sound.ogg");
        if (!res.ok) return;
        bufferRef.current = await ctxRef.current.decodeAudioData(
          await res.arrayBuffer(),
        );
        readyRef.current = true;
      } catch {}
    };
    init();
    return () => {
      ctxRef.current?.close();
    };
  }, [enabled]);

  const playSound = (sound: [number, number] | undefined) => {
    if (!readyRef.current || !ctxRef.current || !bufferRef.current || !sound)
      return;
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    const src = ctxRef.current.createBufferSource();
    src.buffer = bufferRef.current;
    src.connect(ctxRef.current.destination);
    src.start(0, sound[0] / 1000, sound[1] / 1000);
  };

  const down = (key: string) =>
    playSound(KEY_SOUNDS_DOWN[key.toUpperCase()] || KEY_SOUNDS_DOWN[key]);
  const up = (key: string) =>
    playSound(KEY_SOUNDS_UP[key.toUpperCase()] || KEY_SOUNDS_UP[key]);

  return { down, up };
}

function useInView(ref: React.RefObject<HTMLElement | null>, once = true) {
  const [inView, setInView] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && triggered.current)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (once) {
          if (entry.isIntersecting && !triggered.current) {
            setInView(true);
            triggered.current = true;
            observer.disconnect();
          }
          return;
        }

        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once]);

  return inView;
}

type TokenType =
  | "command"
  | "flag"
  | "string"
  | "number"
  | "operator"
  | "path"
  | "variable"
  | "comment"
  | "default";

interface Token {
  type: TokenType;
  value: string;
}

function tokenizeBash(text: string): Token[] {
  const tokens: Token[] = [];
  const words = text.split(/(\s+)/);

  let isFirstWord = true;

  for (const word of words) {
    if (/^\s+$/.test(word)) {
      tokens.push({ type: "default", value: word });
      continue;
    }

    if (word.startsWith("#")) {
      tokens.push({ type: "comment", value: word });
      continue;
    }

    if (word.startsWith("$")) {
      tokens.push({ type: "variable", value: word });
      isFirstWord = false;
      continue;
    }

    if (word.startsWith("--") || word.startsWith("-")) {
      tokens.push({ type: "flag", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^["'].*["']$/.test(word)) {
      tokens.push({ type: "string", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^\d+$/.test(word)) {
      tokens.push({ type: "number", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^[|>&<]+$/.test(word)) {
      tokens.push({ type: "operator", value: word });
      isFirstWord = true;
      continue;
    }

    if (word.includes("/") || word.startsWith(".") || word.startsWith("~")) {
      tokens.push({ type: "path", value: word });
      isFirstWord = false;
      continue;
    }

    if (isFirstWord) {
      tokens.push({ type: "command", value: word });
      isFirstWord = false;
      continue;
    }

    tokens.push({ type: "default", value: word });
  }

  return tokens;
}

const tokenColors: Record<TokenType, string> = {
  command: "text-[var(--accent-green)]",
  flag: "text-[var(--accent-indigo)] dark:text-[var(--accent-blue)]",
  string: "text-[var(--accent-indigo)]",
  number: "text-[var(--accent-indigo)]",
  operator: "text-muted-foreground",
  path: "text-[var(--accent-cyan)]",
  variable: "text-[var(--accent-indigo)]",
  comment: "text-muted-foreground dark:text-neutral-500",
  default: "text-foreground dark:text-neutral-300",
};

function SyntaxHighlightedText({ text }: { text: string }) {
  const tokens = tokenizeBash(text);

  return (
    <>
      {tokens.map((token, i) => (
        <span key={i} className={tokenColors[token.type]}>
          {token.value}
        </span>
      ))}
    </>
  );
}

function FormattedOutputText({ text }: { text: string }) {
  const keyValueMatch = text.match(/^(\s*)([A-Za-z][\w -]*)(:)(.*)$/);

  if (keyValueMatch) {
    const [, indent, key, colon, value] = keyValueMatch;
    const normalizedKey = key.trim().toLowerCase();
    const isFocus = normalizedKey === "focus";

    return (
      <>
        {indent}
        <span className="text-foreground dark:text-neutral-300">{key}</span>
        <span className="text-muted-foreground dark:text-neutral-500">
          {colon}
        </span>
        {isFocus ? (
          <StackLikeOutputText text={value} />
        ) : (
          <span className="text-muted-foreground dark:text-neutral-400">
            {value}
          </span>
        )}
      </>
    );
  }

  const jsonParts = text.split(/("(?:[^"\\]|\\.)*"|[{}\[\],:])/g);

  return (
    <>
      {jsonParts.map((part, i) => {
        if (!part) return null;

        if (/^"(?:[^"\\]|\\.)*"$/.test(part)) {
          const nextToken = jsonParts
            .slice(i + 1)
            .find((candidate) => candidate.trim());
          const isKey = nextToken === ":";

          return (
            <span
              key={i}
              className={
                isKey
                  ? "text-[var(--accent-blue)] dark:text-[#9CDCFE]"
                  : "text-[#A31515] dark:text-[#CE9178]"
              }
            >
              {part}
            </span>
          );
        }

        if (/^[{}\[\],:]$/.test(part)) {
          return (
            <span key={i} className="text-foreground dark:text-neutral-300">
              {part}
            </span>
          );
        }

        return (
          <span key={i} className="text-muted-foreground dark:text-neutral-400">
            {part}
          </span>
        );
      })}
    </>
  );
}

function StackLikeOutputText({ text }: { text: string }) {
  const parts = text.split(/(,\s*)/);

  return (
    <>
      {parts.map((part, i) => {
        if (/^,\s*$/.test(part)) {
          return (
            <span
              key={i}
              className="text-muted-foreground dark:text-neutral-500"
            >
              {part}
            </span>
          );
        }

        return (
          <span key={i} className="text-muted-foreground dark:text-neutral-400">
            {part}
          </span>
        );
      })}
    </>
  );
}

interface TerminalLine {
  type: "command" | "output";
  content: string;
}

export interface TerminalProps {
  title?: string;
  commands: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  className?: string;
  contentClassName?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
  outputLineDelay?: number;
  enableSound?: boolean;
  run?: boolean;
  runtimeEnvironment?: string;
  onComplete?: () => void;
  fitContent?: boolean;
  fitWidth?: boolean;
  showPromptOnComplete?: boolean;
  waitForEntrance?: boolean;
  entranceDelay?: number;
  entranceOffsetX?: number;
  entranceOffsetY?: number;
  reserveFinalHeight?: boolean;
  maxReservedHeightVh?: number;
}

export function Terminal({
  commands = ["npx shadcn@latest init"],
  outputs = {},
  username = "kyle@portfolio",
  className,
  contentClassName,
  title,
  runtimeEnvironment,
  typingSpeed = 50,
  delayBetweenCommands = 800,
  initialDelay = 500,
  outputLineDelay = 80,
  enableSound = true,
  onComplete,
  fitContent = false,
  fitWidth = false,
  showPromptOnComplete = true,
  waitForEntrance = true,
  entranceDelay = 0.26,
  entranceOffsetX = 0,
  entranceOffsetY = 18,
  reserveFinalHeight = false,
  maxReservedHeightVh = 36,
}: TerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const isVisibleNow = useInView(containerRef, false);
  const { down, up } = useAudio(enableSound);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [outputIdx, setOutputIdx] = useState(-1);
  const [phase, setPhase] = useState<
    "idle" | "typing" | "executing" | "outputting" | "pausing" | "done"
  >("idle");
  const [entranceStarted, setEntranceStarted] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);
  const completedRef = useRef(false);

  const currentCommand = commands[commandIdx] || "";
  const currentOutputs = useMemo(
    () => outputs[commandIdx] || [],
    [outputs, commandIdx],
  );
  const isLastCommand = commandIdx === commands.length - 1;

  const estimateWrappedRows = (text: string, charsPerRow = 44) => {
    if (!text) return 1;

    return text
      .split("\n")
      .reduce(
        (rows, segment) =>
          rows + Math.max(1, Math.ceil(segment.length / charsPerRow)),
        0,
      );
  };

  const promptText = `${username}:~$ `;
  const commandRows = commands.reduce(
    (sum, command) => sum + estimateWrappedRows(`${promptText}${command}`),
    0,
  );
  const outputRows = Object.values(outputs)
    .flat()
    .reduce((sum, line) => sum + estimateWrappedRows(line), 0);
  const tailPromptRows = showPromptOnComplete
    ? estimateWrappedRows(promptText)
    : 0;

  const estimatedRows = Math.max(3, commandRows + outputRows + tailPromptRows);
  // Account for font line box + terminal content vertical padding so first line doesn't clip.
  const estimatedContentHeightPx = Math.round(estimatedRows * 24 + 40);
  const reservedContentStyle = reserveFinalHeight
    ? {
        height: `min(${estimatedContentHeightPx}px, ${maxReservedHeightVh}vh)`,
        minHeight: `min(${estimatedContentHeightPx}px, ${maxReservedHeightVh}vh)`,
      }
    : undefined;

  const waitWithMotion = (ms: number, onDone: () => void) => {
    let isCancelled = false;
    const control = animate(0, 1, {
      duration: Math.max(0, ms) / 1000,
      ease: "linear",
    });

    control.finished.then(() => {
      if (!isCancelled) onDone();
    });

    return () => {
      isCancelled = true;
      control.stop();
    };
  };

  useEffect(() => {
    if (!inView || phase !== "idle") return;
    if (waitForEntrance && !entranceDone) return;
    if (!waitForEntrance && !entranceStarted) return;
    return waitWithMotion(initialDelay, () => setPhase("typing"));
  }, [
    inView,
    entranceStarted,
    entranceDone,
    waitForEntrance,
    phase,
    initialDelay,
  ]);

  useEffect(() => {
    if (phase !== "typing") return;

    if (charIdx < currentCommand.length) {
      const char = currentCommand[charIdx];
      down(char);
      return waitWithMotion(typingSpeed + Math.random() * 30, () => {
        up(char);
        setCurrentText(currentCommand.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      });
    } else {
      down("Enter");
      return waitWithMotion(40, () => {
        up("Enter");
        setPhase("executing");
      });
    }
  }, [phase, charIdx, currentCommand, typingSpeed, down, up]);

  useEffect(() => {
    if (phase !== "executing") return;

    setLines((prev) => [...prev, { type: "command", content: currentCommand }]);
    setCurrentText("");

    if (currentOutputs.length > 0) {
      setOutputIdx(0);
      setPhase("outputting");
    } else if (isLastCommand) {
      setPhase("done");
    } else {
      setPhase("pausing");
    }
  }, [phase, currentCommand, currentOutputs.length, isLastCommand]);

  useEffect(() => {
    if (phase !== "outputting") return;

    if (outputIdx >= 0 && outputIdx < currentOutputs.length) {
      return waitWithMotion(outputLineDelay, () => {
        setLines((prev) => [
          ...prev,
          { type: "output", content: currentOutputs[outputIdx] },
        ]);
        setOutputIdx((i) => i + 1);
      });
    } else if (outputIdx >= currentOutputs.length) {
      return waitWithMotion(70, () => {
        if (isLastCommand) {
          setPhase("done");
        } else {
          setPhase("pausing");
        }
      });
    }
  }, [phase, outputIdx, currentOutputs, isLastCommand]);

  useEffect(() => {
    if (phase !== "pausing") return;
    return waitWithMotion(delayBetweenCommands, () => {
      setCharIdx(0);
      setOutputIdx(-1);
      setCommandIdx((c) => c + 1);
      setPhase("typing");
    });
  }, [phase, delayBetweenCommands]);

  useEffect(() => {
    if (phase !== "done" || completedRef.current) return;

    completedRef.current = true;
    onComplete?.();
  }, [phase, onComplete]);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [lines, phase]);

  const prompt = (
    <span className="text-muted-foreground dark:text-neutral-500">
      <span className="text-[var(--accent-indigo)]">{username}</span>
      <span className="text-[var(--accent-indigo)]">:</span>
      <span className="text-[var(--accent-indigo)]">~</span>
      <span className="text-muted-foreground dark:text-neutral-500">
        $
      </span>{" "}
    </span>
  );

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, x: entranceOffsetX, y: entranceOffsetY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.01, margin: "0px" }}
      transition={{ delay: entranceDelay, duration: 0.78, ease: appleEase }}
      onAnimationStart={() => {
        setEntranceStarted(true);
      }}
      onAnimationComplete={() => {
        setEntranceDone(true);
      }}
      className={cn(
        "mx-auto px-4 font-mono text-xs",
        fitWidth ? "w-fit max-w-full" : "w-full max-w-xl",
        className,
      )}
    >
      <WindowFrame
        variant="terminal"
        title={
          <>
            {title} {runtimeEnvironment && ` - ${runtimeEnvironment}`}
          </>
        }
        className="terminal-frame-stable rounded-xl shadow-xl"
        contentRef={contentRef}
        contentClassName={cn(
          "no-visible-scrollbar overflow-y-auto p-4 font-mono",
          fitContent ? "h-auto min-h-0" : "h-64 sm:h-72 md:h-80",
          contentClassName,
        )}
        contentStyle={reservedContentStyle}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className="leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]"
          >
            {line.type === "command" ? (
              <span>
                {prompt}
                <SyntaxHighlightedText text={line.content} />
              </span>
            ) : (
              <span className="text-muted-foreground dark:text-neutral-400">
                <FormattedOutputText text={line.content} />
              </span>
            )}
          </div>
        ))}

        {phase === "typing" && (
          <div className="leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
            {prompt}
            <SyntaxHighlightedText text={currentText} />
            <motion.span
              className="ml-0.5 inline-block h-4 w-2 bg-muted-foreground align-middle dark:bg-neutral-300"
              animate={
                isVisibleNow ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }
              }
              transition={
                isVisibleNow
                  ? {
                      duration: 1.06,
                      repeat: Infinity,
                      ease: "linear",
                      times: [0, 0.48, 0.49, 1],
                    }
                  : undefined
              }
            />
          </div>
        )}

        {(phase === "done" ||
          phase === "pausing" ||
          phase === "outputting") && (
          <div className="leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
            {phase !== "done" || showPromptOnComplete ? prompt : null}
            <motion.span
              className="inline-block h-4 w-2 bg-muted-foreground align-middle dark:bg-neutral-300"
              animate={
                isVisibleNow ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }
              }
              transition={
                isVisibleNow
                  ? {
                      duration: 1.06,
                      repeat: Infinity,
                      ease: "linear",
                      times: [0, 0.48, 0.49, 1],
                    }
                  : undefined
              }
            />
          </div>
        )}
      </WindowFrame>
    </motion.div>
  );
}
