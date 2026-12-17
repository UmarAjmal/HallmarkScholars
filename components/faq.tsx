"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-outline-subtle bg-surface-subtle py-16 md:py-section"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="flex flex-col gap-3">
          <h2
            id="faq-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.faq.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.faq.sub}</p>
        </div>

        <div className="flex flex-col gap-3">
          {t.faq.items.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index + 1}`;
            return (
              <div key={item.q} className="overflow-hidden rounded-lg border border-outline-subtle bg-surface">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="font-title text-title-md text-on-surface">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-on-surface-secondary transition-transform duration-state-change ${open ? "rotate-180" : ""}`}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </button>
                {open ? (
                  <div id={panelId} className="px-6 pb-5">
                    <p className="font-body text-body-md text-pretty text-on-surface-secondary">{item.a}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}