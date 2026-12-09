import { projects } from "@/lib/projects";
const baseUrl = "https://kylekolstad.com";
export default function sitemap() {
  return [
    { url: baseUrl },
    { url: `${baseUrl}/projects` },
    ...projects.map((p) => ({ url: `${baseUrl}/projects/${p.slug}` })),
  ];
}
