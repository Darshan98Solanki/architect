import type { Metadata } from "next";
import ProjectsIndex from "@/components/templates/luxury-residential-properties-website-estaymart/projects/ProjectsIndex";

export const metadata: Metadata = {
  title: "Projects — Rudra Design, Architecture Studio",
  description: "House designs by Rudra Design. See each project's pictures and walk through it in 360°.",
};

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
