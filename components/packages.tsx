"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Packages() {
  const { t } = useLanguage();

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="border-t border-outline-subtle bg-surface py-16 md:py-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2
            id="packages-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.packages.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.packages.sub}</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-3">
          {t.packages.items.map((pkg) => (
            <article
              key={pkg.name}
              className={
                pkg.popular
                  ? "flex h-full flex-col gap-6 rounded-lg border-2 border-primary bg-surface p-6 shadow-md"
                  : "flex h-full flex-col gap-6 rounded-lg border border-outline-subtle bg-surface p-6"
              }
            >
              <div className="flex flex-col gap-4">
                <header className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">{pkg.name}</h3>
                  {pkg.popular ? (
                    <p className="font-label text-label-sm text-primary">{t.packages.popular}</p>
                  ) : null}
                  <p className="font-body text-body-sm text-on-surface-secondary">{pkg.desc}</p>
                </header>
                <div className="font-headline text-headline-lg text-on-surface">{pkg.price}</div>
                <ul className="flex flex-col gap-2.5 text-on-surface-secondary">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 font-body text-body-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={2} aria-hidden />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}