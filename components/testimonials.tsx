"use client";

import { useLanguage } from "@/lib/i18n";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-outline-subtle bg-surface py-12">
      <div className="mx-auto max-w-7xl px-gutter-md sm:px-page-margin">
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-dashed border-outline bg-surface-subtle p-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <h2 id="testimonials-heading" className="font-title text-title-md text-on-surface">
              {t.testimonials.heading}
            </h2>
            <p className="font-body text-body-sm text-on-surface-secondary">{t.testimonials.placeholder}</p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface-secondary">
            {t.testimonials.badge}
          </span>
        </div>
      </div>
    </section>
  );
}