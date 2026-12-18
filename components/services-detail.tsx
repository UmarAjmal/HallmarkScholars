"use client";

import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  FileStack,
  FileType,
  GraduationCap,
  LineChart,
  Link2,
  PenLine,
  ShieldCheck,
  Sparkles,
  University,
} from "lucide-react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

const offeringIcons = [
  BarChart3,
  LineChart,
  FileStack,
  BookOpen,
  PenLine,
  GraduationCap,
  Sparkles,
  FileType,
  Link2,
  ShieldCheck,
  University,
  BarChart3,
  BarChart3,
  LineChart,
  GraduationCap,
  University,
];

export function ServicesDetail() {
  const { t } = useLanguage();
  const page = t.servicesPage;

  return (
    <div className="flex flex-col">
      <section className="relative bg-surface-subtle pt-14 md:pt-section">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-gutter-md sm:px-page-margin">
          <div className="flex flex-col gap-3">
            <h1 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
              {page.heading}
            </h1>
            <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{page.sub}</p>
            {page.ethical.trim() ? (
              <p className="font-body text-body-md text-on-surface-secondary">{page.ethical}</p>
            ) : null}
          </div>
        </div>
        <SectionWave className="mt-12 text-surface md:mt-16" />
      </section>

      <section className="relative bg-surface py-8 md:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 xl:grid-cols-3">
            {page.offerings.map((offering, index) => {
              const Icon = offeringIcons[index] ?? BarChart3;
              return (
                <Link
                  key={offering.id}
                  href={`/services/${offering.id}`}
                  className="group flex h-full flex-col gap-4 rounded-xl border border-outline-subtle bg-surface p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-headline text-headline-md leading-none text-primary/25" aria-hidden>
                      {offering.number}
                    </span>
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-md text-on-surface group-hover:text-primary">{offering.title}</h2>
                    <span className="font-label text-label-sm text-primary">{offering.tags}</span>
                  </div>
                  <p className="font-body text-body-sm text-pretty text-on-surface-secondary">{offering.description}</p>
                  <ul className="mt-auto flex flex-col gap-2">
                    {offering.bullets.slice(0, 3).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 font-body text-body-sm text-on-surface-secondary"
                      >
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2} aria-hidden />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              );
            })}
          </div>
          <p className="pt-2 font-label text-label-md text-on-surface-secondary">
            {page.closingNote}
          </p>
        </div>
        <SectionWave className="mt-10 text-surface-subtle md:mt-12" flip />
      </section>
    </div>
  );
}