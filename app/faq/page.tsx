import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { content } from "@/lib/content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.en.faq.heading,
  description: content.en.faq.sub,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main className="flex-1">
      <JsonLd data={faqJsonLd()} />
      <Faq />
    </main>
  );
}