import { About } from "@/components/about";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Packages } from "@/components/packages";
import { Problem } from "@/components/problem";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Problem />
      <Services />
      <HowItWorks />
      <Packages />
      <About />
      <Testimonials />
      <Faq />
      <FinalCta />
    </main>
  );
}