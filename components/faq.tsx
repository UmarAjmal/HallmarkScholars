"use client";

import { FaqList } from "@/components/faq-list";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

export function Faq({ nextWaveClassName = "text-surface-subtle" }: { nextWaveClassName?: string }) {
  const { t } = useLanguage();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 bg-surface pt-12 md:scroll-mt-28 md:pt-section"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex flex-col gap-3">
          <h2
            id="faq-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.faq.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.faq.sub}</p>
        </div>
        <FaqList items={t.faq.items} headingId="faq-heading" />
      </div>
      <SectionWave className={`mt-12 md:mt-16 ${nextWaveClassName}`} />
    </section>
  );
}