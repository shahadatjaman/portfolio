import type { Metadata } from "next";
import { ExperiencePanel } from "../../experience-panel";
import { createPageMetadata, pageSeo } from "../../seo";

export const metadata: Metadata = createPageMetadata(pageSeo.experience);

export default function ExperiencePage() {
  return <ExperiencePanel />;
}
