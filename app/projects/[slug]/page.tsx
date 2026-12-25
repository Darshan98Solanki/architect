import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectsExperience from "@/components/templates/luxury-residential-properties-website-estaymart/projects/ProjectsExperience";
import { PROJECTS, getProject } from "@/components/templates/luxury-residential-properties-website-estaymart/projects/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} (${p.status}) — Rudra Design`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <ProjectsExperience initialSlug={project.slug} />;
}
