"use client";

import { GraduationCap, Users } from "lucide-react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 bg-surface pt-12 md:scroll-mt-28 md:pt-section"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-gutter-md sm:px-page-margin lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <h2
            id="about-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.about.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface">{t.about.tagline}</p>
          <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.p1}</p>
          <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.p2}</p>
        </div>

        <div className="lg:col-span-5">
          <article className="flex h-full flex-col gap-5 rounded-xl border border-outline-subtle bg-surface p-6 shadow-sm md:p-7">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary">
                <Users className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="font-title text-title-md text-on-surface">{t.about.teamTitle}</h3>
            </div>
            <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.teamBio}</p>
            <div className="mt-auto flex items-start gap-3 rounded-lg bg-emerald-tint/80 px-4 py-3">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
              <p className="font-body text-body-sm text-pretty text-on-emerald-tint">{t.about.teamHighlight}</p>
            </div>
          </article>
        </div>
      </div>
      <SectionWave className="mt-12 text-surface-subtle md:mt-16" />
    </section>
  );
}