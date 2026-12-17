"use client";

import { ShieldCheck, UserCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-outline-subtle bg-surface-subtle py-16 md:py-section"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-gutter-md sm:px-page-margin lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <h2
            id="about-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.about.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.about.tagline}</p>
          <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.p1}</p>
          <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.p2}</p>
        </div>

        <div className="lg:col-span-6">
          <article className="flex flex-col gap-4 rounded-lg border border-outline-subtle bg-surface p-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary">
                <UserCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="font-title text-title-md text-on-surface">{t.about.founderTitle}</h3>
            </div>
            <p className="font-body text-body-md text-pretty text-on-surface-secondary">{t.about.founderBio}</p>
            <div className="flex items-center gap-2 border-t border-outline-subtle pt-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
              <span className="font-label text-label-sm text-on-surface-secondary">{t.about.ethics}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}