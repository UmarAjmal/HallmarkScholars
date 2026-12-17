"use client";

import {
  BarChart3,
  BookOpen,
  Compass,
  FileText,
  PenLine,
  Presentation,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const icons = [FileText, Compass, BookOpen, BarChart3, PenLine, Presentation];

export function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-outline-subtle bg-surface py-16 md:py-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2
              id="services-heading"
              className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
            >
              {t.services.heading}
            </h2>
            <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.services.sub}</p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-emerald-accent/20 bg-emerald-tint px-4 py-2 text-on-emerald-tint md:self-auto">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
            <span className="font-label text-label-md">{t.services.ethical}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, index) => {
            const Icon = icons[index] ?? FileText;
            return (
              <article
                key={item.title}
                className="flex h-full flex-col gap-3 rounded-lg border border-outline-subtle bg-surface p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-pretty text-on-surface-secondary">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}