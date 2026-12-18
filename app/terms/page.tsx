import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.en.legal.termsTitle,
  description: content.en.legal.termsBody,
  path: "/terms",
});

export default function Terms() {
  return <LegalPage kind="terms" />;
}