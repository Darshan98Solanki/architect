import type { Metadata } from "next";
import ProjectsExperience from "@/components/templates/luxury-residential-properties-website-estaymart/projects/ProjectsExperience";

export const metadata: Metadata = {
  title: "Projects — Rudra Design, Architecture Studio",
  description: "House designs by Rudra Design: concept homes with pictures and 360° views. Plan your home and book a consultation.",
};

export default function ProjectsPage() {
  return <ProjectsExperience />;
}
