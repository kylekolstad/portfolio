import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import { CaseStudy } from "@/components/case-studies/case-study";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects
    .filter((project) => project.status !== "In Development")
    .map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project && project.status !== "In Development"
    ? { title: `${project.title} | Kyle Kolstad`, description: project.summary }
    : {};
}
export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project || project.status === "In Development") notFound();
  return <CaseStudy project={project} />;
}
