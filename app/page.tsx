import type { Metadata } from "next";
import { About } from "@/components/about";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Problem } from "@/components/problem";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { JsonLd } from "@/components/json-ld";
import { content } from "@/lib/content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.en.meta.title,
  description: content.en.meta.description,
  path: "/",
});

export default function Home() {
  return (
    <main className="flex-1">
      <JsonLd data={faqJsonLd()} />
      <Hero />
      <Problem />
      <Services />
      <HowItWorks />
      <About />
      <Testimonials />
      <Faq nextWaveClassName="text-primary" />
      <FinalCta />
    </main>
  );
}