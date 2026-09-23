import type { Metadata } from "next";
import { ProjectsPanel } from "../../projects-panel";
import { createPageMetadata, pageSeo } from "../../seo";

export const metadata: Metadata = createPageMetadata(pageSeo.projects);

export default function ProjectsPage() {
  return <ProjectsPanel />;
}
