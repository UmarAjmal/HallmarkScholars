import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: content.en.legal.termsTitle,
  description: content.en.legal.termsBody,
};

export default function Terms() {
  return <LegalPage kind="terms" />;
}