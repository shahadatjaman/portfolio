import type { Metadata } from "next";
import { SkillsPanel } from "../../skills-panel";
import { createPageMetadata, pageSeo } from "../../seo";

export const metadata: Metadata = createPageMetadata(pageSeo.skills);

export default function SkillsPage() {
  return <SkillsPanel />;
}
