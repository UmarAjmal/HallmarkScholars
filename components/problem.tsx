"use client";

import { Clock, HelpCircle, Layers, MessageSquareWarning } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const icons = [HelpCircle, Layers, MessageSquareWarning, Clock];

export function Problem() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="problem-heading" className="border-t border-outline-subtle bg-surface-subtle py-16 md:py-section">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2
            id="problem-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.problem.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.problem.sub}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {t.problem.cards.map((card, index) => {
            const Icon = icons[index] ?? HelpCircle;
            return (
              <article
                key={card.title}
                className="flex h-full flex-col gap-4 rounded-lg border border-outline-subtle bg-surface p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="font-title text-title-md text-pretty text-on-surface">{card.title}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}