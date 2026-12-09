"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { smoothSpring } from "@/lib/motion";
import { ArrowRight, Check } from "lucide-react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import type { Project } from "@/lib/projects";

const MotionLink = motion.create(Link);

export function ProjectCard({ project }: { project: Project }) {
  return (
    <CardContainer
      containerClassName="block py-0 h-full"
      className="h-full w-full"
      rotationStrength={25}
    >
      <CardBody className="apple-motion bg-card/80 backdrop-blur-sm border-t-2 border-t-border border-x border-b border-border/80 rounded-xl p-4 sm:p-6 group flex h-full w-full flex-col shadow-sm hover:border-t-[var(--accent-indigo)] hover:border-border hover:bg-card hover:shadow-xl relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--glow-indigo)] via-transparent to-transparent opacity-0 group-hover:opacity-[0.035]" />
        <div className="relative flex-1">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <CardItem
              as="h3"
              translateZ={35}
              className="text-lg font-semibold group-hover:text-[var(--accent-indigo)]"
            >
              {project.title}
            </CardItem>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/50 bg-muted/50 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
              <span
                className={`h-1.5 w-1.5 rounded-full ${/progress|development|testing/i.test(project.status) ? "bg-yellow-500/80" : "bg-teal-500/80"}`}
              />
              {project.status}
            </span>
          </div>
          <CardItem
            as="p"
            translateZ={30}
            className="text-muted-foreground text-sm mb-4 leading-relaxed"
          >
            {project.summary}
          </CardItem>
          <CardItem
            as="ul"
            translateZ={25}
            className="space-y-3 text-xs text-muted-foreground mb-5"
          >
            {[
              project.impact,
              ...project.outcomes
                .filter((outcome) => outcome !== project.impact)
                .slice(0, 1),
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-teal-500/10 border border-teal-500/20 text-teal-500">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </CardItem>
          <CardItem translateZ={25} className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="apple-motion px-2 py-0.5 bg-accent/50 text-xs rounded font-mono text-muted-foreground border border-border/50 hover:border-border hover:bg-card hover:text-foreground"
              >
                {tag}
              </span>
            ))}
          </CardItem>
        </div>
        {project.status !== "In Development" && (
          <CardItem
            translateZ={35}
            className="relative pt-4 border-t border-border/50 mt-auto w-full"
          >
            <MotionLink
              href={`/projects/${project.slug}`}
              scroll={false}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ y: -1, scale: 0.99 }}
              transition={smoothSpring}
              className="w-full flex items-center justify-center gap-2 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)]"
            >
              Case Study <ArrowRight className="w-4 h-4" />
            </MotionLink>
          </CardItem>
        )}
      </CardBody>
    </CardContainer>
  );
}
