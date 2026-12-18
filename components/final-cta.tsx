"use client";

import { ContactActions } from "@/components/contact-actions";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="final-cta-heading" className="relative bg-primary px-0 pt-12 text-on-primary md:pt-section">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-gutter-md text-center sm:px-page-margin">
        <h2
          id="final-cta-heading"
          className="font-headline text-headline-lg-mobile text-balance text-on-primary md:text-headline-lg"
        >
          {t.finalCta.heading}
        </h2>
        <p className="max-w-prose font-body text-body-lg text-pretty text-on-primary/90">{t.finalCta.sub}</p>
        <ContactActions
          variant="onPrimary"
          whatsappVariant="primary"
          className="w-full flex-col items-stretch sm:w-auto sm:flex-row sm:justify-center"
          bookClassName="w-full sm:w-auto"
          whatsappClassName="w-full sm:w-auto"
        />
      </div>
      <SectionWave className="mt-12 text-surface-subtle md:mt-16" flip />
    </section>
  );
}