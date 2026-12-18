"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqList({
  items,
  headingId,
}: {
  items: { q: string; a: string }[];
  headingId?: string;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3" role="list" aria-labelledby={headingId}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${headingId ?? "faq"}-panel-${index + 1}`;
        return (
          <div key={item.q} className="overflow-hidden rounded-lg border border-outline-subtle bg-surface" role="listitem">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 px-4 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:px-6 sm:py-5"
            >
              <span className="min-w-0 text-start font-title text-body-md text-on-surface sm:text-title-md">{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-on-surface-secondary transition-transform duration-state-change ${open ? "rotate-180" : ""}`}
                strokeWidth={1.75}
                aria-hidden
              />
            </button>
            {open ? (
              <div id={panelId} className="px-4 pb-4 sm:px-6 sm:pb-5">
                <p className="font-body text-body-md text-pretty text-on-surface-secondary">{item.a}</p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}