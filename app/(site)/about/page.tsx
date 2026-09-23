import type { Metadata } from "next";
import { AboutPanel } from "../../about-panel";
import { createPageMetadata, pageSeo } from "../../seo";

export const metadata: Metadata = createPageMetadata(pageSeo.about);

export default function AboutPage() {
  return <AboutPanel />;
}
