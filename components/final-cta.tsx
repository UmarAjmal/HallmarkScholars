"use client";

import { BookLink } from "@/components/book-link";
import { useLanguage } from "@/lib/i18n";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="final-cta-heading" className="bg-primary py-16 text-on-primary md:py-section">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-gutter-md text-center sm:px-page-margin">
        <h2
          id="final-cta-heading"
          className="font-headline text-headline-lg-mobile text-balance text-on-primary md:text-headline-lg"
        >
          {t.finalCta.heading}
        </h2>
        <p className="max-w-prose font-body text-body-lg text-pretty text-on-primary/90">{t.finalCta.sub}</p>
        <BookLink variant="onPrimary" icon>
          {t.cta.bookFree}
        </BookLink>
      </div>
    </section>
  );
}