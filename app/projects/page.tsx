import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { ProjectIndex } from "@/components/project-index";

export const metadata: Metadata = {
  title: "Projects | Kyle Kolstad",
  description:
    "Engineering case studies across backend systems, platform engineering, full-stack development and enterprise integration.",
};
export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
      <div className="mb-4 flex items-center gap-2 font-mono text-sm text-[var(--accent-green)]">
        <Terminal className="h-4 w-4" /> $ ls ./projects
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
        Engineering{" "}
        <span className="text-[var(--accent-indigo)]">Projects</span>
      </h1>
      <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
        A collection of systems, technical challenges, and engineering
        decisions. Explore the context, implementation, and outcomes behind each
        project.
      </p>
      <ProjectIndex />
    </main>
  );
}
