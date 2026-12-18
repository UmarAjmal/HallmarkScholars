import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.en.legal.privacyTitle,
  description: content.en.legal.privacyBody,
  path: "/privacy",
});

export default function Privacy() {
  return <LegalPage kind="privacy" />;
}