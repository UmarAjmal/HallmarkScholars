"use client";

import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  FileStack,
  GraduationCap,
  LineChart,
  PenLine,
} from "lucide-react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

const icons = [BarChart3, LineChart, FileStack, BookOpen, PenLine, GraduationCap];

export function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 bg-surface pt-12 md:scroll-mt-28 md:pt-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2
            id="services-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.services.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.services.sub}</p>
          <p className="font-body text-body-md text-on-surface-secondary">{t.services.ethical}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, index) => {
            const Icon = icons[index] ?? BarChart3;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="flex h-full min-w-0 flex-col gap-3 rounded-lg border border-outline-subtle bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md sm:p-6"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-pretty text-on-surface-secondary">{item.desc}</p>
              </Link>
            );
          })}
        </div>

        <div className="flex justify-center md:justify-start">
          <Link
            href="/services"
            className="inline-flex w-full items-center justify-center rounded-md border border-outline bg-surface px-6 py-3 font-label text-label-lg text-on-surface transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto"
          >
            {t.services.viewAll} →
          </Link>
        </div>
      </div>
      <SectionWave className="mt-12 text-surface-subtle md:mt-16" />
    </section>
  );
}