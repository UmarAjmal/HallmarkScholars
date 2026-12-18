"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

type TestimonialItem = { quote: string; name: string; program: string };

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <figure className="testimonials-card group flex h-full min-h-[200px] w-[min(78vw,20rem)] shrink-0 flex-col gap-4 rounded-xl border border-outline-subtle bg-surface p-5 shadow-sm sm:min-h-[220px] sm:w-80 sm:p-6">
      <Quote
        className="testimonials-card-quote h-8 w-8 shrink-0 text-primary/30 transition-all duration-300 ease-out group-hover:scale-110 group-hover:text-primary"
        strokeWidth={1.5}
        aria-hidden
      />
      <blockquote className="flex-1 font-body text-body-md text-pretty text-on-surface-secondary transition-colors duration-300 group-hover:text-on-surface">
        “{item.quote}”
      </blockquote>
      <figcaption className="flex flex-col gap-0.5 border-t border-outline-subtle pt-4 transition-colors duration-300 group-hover:border-primary/20">
        <span className="font-label text-label-md text-on-surface transition-colors duration-300 group-hover:text-primary">
          {item.name}
        </span>
        <span className="font-body text-body-sm text-on-surface-secondary">{item.program}</span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const { t, lang } = useLanguage();
  const items = t.testimonials.items;
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [shiftPx, setShiftPx] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  const loopItems = useMemo(() => [...items, ...items], [items]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const half = track.scrollWidth / 2;
      if (half > 0) {
        setShiftPx(half);
        setReady(true);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [lang, items]);

  const trackStyle = ready
    ? ({
        ["--testimonials-shift" as string]: `-${shiftPx}px`,
        ["--testimonials-duration" as string]: `${Math.max(36, items.length * 8)}s`,
        animationPlayState: paused ? "paused" : "running",
      } as React.CSSProperties)
    : { animationPlayState: "paused" as const };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="testimonials-section relative overflow-x-clip bg-surface-subtle pt-12 md:pt-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter-md sm:px-page-margin">
        <div className="testimonials-intro flex max-w-2xl flex-col gap-3">
          <h2
            id="testimonials-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.testimonials.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.testimonials.sub}</p>
        </div>

        <div
          ref={viewportRef}
          className="testimonials-viewport relative -mx-gutter-md overflow-hidden px-gutter-md sm:-mx-page-margin sm:px-page-margin"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
          }}
        >
          <div
            className="pointer-events-none absolute inset-y-0 start-0 z-[1] w-12 bg-gradient-to-r from-surface-subtle to-transparent sm:w-16"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 end-0 z-[1] w-12 bg-gradient-to-l from-surface-subtle to-transparent sm:w-16"
            aria-hidden
          />

          <ul
            ref={trackRef}
            className={`testimonials-track flex w-max list-none gap-gutter-lg py-2${ready ? " testimonials-track--active" : ""}`}
            style={trackStyle}
            aria-label={t.testimonials.heading}
          >
            {loopItems.map((item, index) => (
              <li key={`${item.name}-${index}`} className="shrink-0">
                <TestimonialCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SectionWave className="mt-12 text-surface md:mt-16" flip />
    </section>
  );
}