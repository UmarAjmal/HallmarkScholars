import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: content.en.legal.privacyTitle,
  description: content.en.legal.privacyBody,
};

export default function Privacy() {
  return <LegalPage kind="privacy" />;
}