"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { ContactActions } from "@/components/contact-actions";
import { FaqList } from "@/components/faq-list";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";
import { getServicePage } from "@/lib/service-pages";

export function ServicePageView({ slug }: { slug: string }) {
  const { t, lang } = useLanguage();
  const pack = t.servicePages;
  const page = getServicePage(slug, pack);

  if (!page) return null;

  const related = page.related
    .map((relatedSlug) => getServicePage(relatedSlug, pack))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <main className="flex-1">
      <section className="relative bg-surface-subtle pt-10 md:pt-section">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-gutter-md sm:px-page-margin">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-label text-label-sm text-primary hover:text-primary-hover"
          >
            <BackIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            {pack.back}
          </Link>
          <h1 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
            {page.heading}
          </h1>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{page.intro}</p>
          {page.note ? (
            <p className="font-body text-body-md text-pretty text-on-surface-secondary">{page.note}</p>
          ) : null}
          <ContactActions
            className="w-full flex-col items-stretch sm:w-auto sm:flex-row"
            bookClassName="w-full sm:w-auto"
            whatsappClassName="w-full sm:w-auto"
          />
        </div>
        <SectionWave className="mt-12 text-surface md:mt-16" />
      </section>

      <section className="relative bg-surface py-12 md:py-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-12 px-gutter-md sm:px-page-margin">
          {page.sections.map((section) => (
            <article key={section.title} className="flex flex-col gap-4">
              <h2 className="font-title text-title-md text-on-surface md:text-headline-md">{section.title}</h2>
              {section.body ? (
                <p className="font-body text-body-md text-pretty text-on-surface-secondary md:text-body-lg">
                  {section.body}
                </p>
              ) : null}
              {section.bullets?.length ? (
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 font-body text-body-sm text-on-surface-secondary"
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2} aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}

          {page.faqs.length ? (
            <div className="flex flex-col gap-6 border-t border-outline-subtle pt-10">
              <h2 id="service-faq" className="font-title text-title-md text-on-surface md:text-headline-md">
                {pack.faqHeading}
              </h2>
              <FaqList items={page.faqs} headingId="service-faq" />
            </div>
          ) : null}

          {related.length ? (
            <div className="flex flex-col gap-4 border-t border-outline-subtle pt-10">
              <h2 className="font-title text-title-md text-on-surface">{pack.relatedHeading}</h2>
              <ul className="grid list-none grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex h-full flex-col gap-1 rounded-lg border border-outline-subtle bg-surface-subtle p-4 transition-colors hover:border-primary/35 hover:bg-surface"
                    >
                      <span className="font-label text-label-md text-on-surface">{item.heading}</span>
                      <span className="font-body text-body-sm text-on-surface-secondary line-clamp-2">
                        {item.intro}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <SectionWave className="mt-12 text-surface-subtle md:mt-16" flip />
      </section>
    </main>
  );
}