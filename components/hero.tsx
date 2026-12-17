"use client";

import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  GraduationCap,
  Languages,
  ListChecks,
  ShieldCheck,
  Video,
} from "lucide-react";
import { BookLink } from "@/components/book-link";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface py-16 md:py-section">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-gutter-md sm:px-page-margin lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full bg-primary-tint px-3.5 py-1.5 text-on-primary-tint"
          >
            <GraduationCap className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
            <span className="font-label text-label-sm">{t.hero.eyebrow}</span>
          </span>

          <h1 className="font-display text-display-lg-mobile text-balance text-on-surface md:text-display-lg">
            {t.hero.headline}
          </h1>

          <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface-secondary">
            {t.hero.sub}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <BookLink variant="primary" icon>
              {t.cta.bookFree}
            </BookLink>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-outline bg-surface px-6 py-3.5 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="font-label text-label-lg">{t.cta.seeHow}</span>
              <ArrowDown className="h-4 w-4 text-on-surface-secondary" strokeWidth={1.75} aria-hidden />
            </a>
          </div>

          <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 border-t border-outline-subtle pt-4 text-on-surface-secondary">
            <span className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-secondary">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
              {t.hero.trust.free}
            </span>
            <span className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-secondary">
              <Video className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
              {t.hero.trust.meet}
            </span>
            <span className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-secondary">
              <Languages className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
              {t.hero.trust.languages}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <article
            aria-label={t.roadmap.title}
            className="flex flex-col gap-5 rounded-lg border border-outline-subtle bg-surface p-6 shadow-md"
          >
            <header className="flex items-start justify-between gap-4 border-b border-outline-subtle pb-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden />
                  <h2 className="font-title text-title-md text-on-surface">{t.roadmap.title}</h2>
                </div>
                <p className="font-body text-body-sm text-on-surface-secondary">{t.roadmap.subtitle}</p>
              </div>
              <span
                role="status"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-tint px-3 py-1 text-on-emerald-tint"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" aria-hidden />
                <span className="font-label text-label-sm">{t.roadmap.onTrack}</span>
              </span>
            </header>

            <ul className="flex flex-col gap-3" aria-label={t.roadmap.title}>
              {t.roadmap.items.map((item) => (
                <li
                  key={item.title}
                  className={
                    item.status === "active"
                      ? "flex items-start gap-3 rounded-md border border-primary/20 bg-primary-tint p-3.5"
                      : item.status === "done"
                        ? "flex items-start gap-3 rounded-md border border-outline-subtle bg-surface-subtle p-3.5"
                        : "flex items-start gap-3 rounded-md border border-outline-subtle bg-surface p-3.5"
                  }
                >
                  {item.status === "done" ? (
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-tint text-on-emerald-tint">
                      <Check className="h-3.5 w-3.5 text-emerald-accent" strokeWidth={2} aria-hidden />
                    </span>
                  ) : item.status === "active" ? (
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={2} aria-hidden />
                    </span>
                  ) : (
                    <span
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-outline"
                      aria-hidden
                    />
                  )}
                  <div className="flex flex-1 flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-label text-label-md ${item.status === "active" ? "text-on-primary-tint" : "text-on-surface"}`}
                      >
                        {item.title}
                      </span>
                      {item.status === "active" ? (
                        <span className="font-label text-label-sm text-primary">{t.roadmap.nextSession}</span>
                      ) : null}
                    </div>
                    <span className="font-body text-body-sm text-on-surface-secondary">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="flex items-center gap-2 border-t border-outline-subtle pt-3 text-on-surface-secondary">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
              <span className="font-label text-label-sm text-on-surface-secondary">{t.roadmap.promise}</span>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}