"use client";

import { ArrowUpRight, CalendarCheck, Map } from "lucide-react";
import { BookLink } from "@/components/book-link";
import { useLanguage } from "@/lib/i18n";

const icons = [CalendarCheck, Map, ArrowUpRight];

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-outline-subtle bg-surface-subtle py-16 md:py-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2
            id="how-it-works-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.howItWorks.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.howItWorks.sub}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          {t.howItWorks.steps.map((step, index) => {
            const Icon = icons[index] ?? CalendarCheck;
            const isLast = index === t.howItWorks.steps.length - 1;
            return (
              <article
                key={step.title}
                className="flex h-full flex-col gap-4 rounded-lg border border-outline-subtle bg-surface p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-label text-label-md ${
                      isLast
                        ? "bg-emerald-tint text-on-emerald-tint"
                        : "bg-primary text-on-primary"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <Icon
                    className={`h-5 w-5 ${isLast ? "text-emerald-accent" : "text-primary"}`}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
                  <p className="font-body text-body-md text-pretty text-on-surface-secondary">{step.desc}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex justify-start">
          <BookLink variant="primary" icon>
            {t.cta.bookFree}
          </BookLink>
        </div>
      </div>
    </section>
  );
}