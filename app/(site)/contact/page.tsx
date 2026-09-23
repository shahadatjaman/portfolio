import type { Metadata } from "next";
import { ContactPanel } from "../../contact-panel";
import { createPageMetadata, pageSeo } from "../../seo";

export const metadata: Metadata = createPageMetadata(pageSeo.contact);

export default function ContactPage() {
  return <ContactPanel />;
}
