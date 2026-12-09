"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";

export function ProjectIndex() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const reduced = useReducedMotion();
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const visible = projects.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [p.title, p.summary, p.category, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-lg border px-4 py-2 text-sm transition-colors ${category === c ? "border-[var(--accent-indigo)] bg-[var(--accent-indigo)]/10 text-[var(--accent-indigo)]" : "border-border text-muted-foreground hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-lg border border-border bg-card/50 px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            aria-label="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full min-w-0 bg-transparent text-sm outline-none lg:w-52"
          />
        </label>
      </div>
      <p
        aria-live="polite"
        className="my-5 font-mono text-xs text-muted-foreground"
      >
        {visible.length} {visible.length === 1 ? "project" : "projects"} found
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <motion.div
            key={p.slug}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="min-w-0 h-full"
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>
      {!visible.length && (
        <p className="py-16 text-center text-muted-foreground">
          No matching projects. Try another search or category.
        </p>
      )}
    </div>
  );
}
