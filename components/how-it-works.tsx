"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarCheck, MessageCircle, Sparkles } from "lucide-react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

const icons = [CalendarCheck, MessageCircle, Sparkles] as const;

const SNOW_FLAKES = [
  { left: "8%", delay: "0s", duration: "11s", size: 3 },
  { left: "18%", delay: "-2s", duration: "14s", size: 2 },
  { left: "32%", delay: "-4s", duration: "12s", size: 4 },
  { left: "48%", delay: "-1s", duration: "16s", size: 2 },
  { left: "62%", delay: "-6s", duration: "13s", size: 3 },
  { left: "74%", delay: "-3s", duration: "15s", size: 2 },
  { left: "86%", delay: "-5s", duration: "12s", size: 4 },
  { left: "94%", delay: "-2.5s", duration: "17s", size: 2 },
] as const;

export function HowItWorks() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const stepCount = t.howItWorks.steps.length;
  const highlightStep = hoveredStep ?? activeStep;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion || hoveredStep !== null) return;

    const interval = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stepCount);
    }, 3600);

    return () => window.clearInterval(interval);
  }, [inView, reduceMotion, hoveredStep, stepCount]);

  useEffect(() => {
    if (reduceMotion) setActiveStep(stepCount - 1);
  }, [reduceMotion, stepCount]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="how-it-works-section relative scroll-mt-24 overflow-x-clip bg-surface-subtle pt-12 md:scroll-mt-28 md:pt-section"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
        <div className="how-it-works-orb how-it-works-orb-a absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-primary-tint blur-3xl" />
        <div className="how-it-works-orb how-it-works-orb-b absolute -bottom-16 end-0 h-64 w-64 rounded-full bg-emerald-tint blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl min-w-0 flex-col gap-8 px-gutter-md sm:px-page-margin md:gap-14">
        <header
          className={`how-it-works-intro flex max-w-3xl flex-col gap-4${inView ? " how-it-works-intro--visible" : ""}`}
        >
          <h2
            id="how-it-works-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.howItWorks.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.howItWorks.sub}</p>
        </header>

        <div
          className={`how-it-works-snow-panel relative overflow-hidden rounded-2xl p-4 sm:p-6 md:p-8${
            inView ? " how-it-works-snow-panel--visible" : ""
          }`}
        >
          <div className="how-it-works-snow-border pointer-events-none absolute inset-0 rounded-2xl" aria-hidden />
          <div className="how-it-works-snow-drift pointer-events-none absolute inset-0 opacity-40" aria-hidden>
            {SNOW_FLAKES.map((flake, i) => (
              <span
                key={i}
                className="how-it-works-snowflake absolute rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                style={{
                  left: flake.left,
                  width: flake.size,
                  height: flake.size,
                  ["--snow-delay" as string]: flake.delay,
                  ["--snow-duration" as string]: flake.duration,
                }}
              />
            ))}
          </div>

          <div className="relative mb-5 md:mb-6" aria-hidden>
            <div className="h-1 overflow-hidden rounded-full bg-outline-subtle/80">
              <div
                className="how-it-works-progress-bar h-full rounded-full bg-gradient-to-r from-primary via-sky-400 to-emerald-accent"
                style={{
                  width: `${((highlightStep + 1) / stepCount) * 100}%`,
                }}
              />
            </div>
          </div>

          <ol className="relative grid list-none grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {t.howItWorks.steps.map((step, index) => {
              const Icon = icons[index] ?? CalendarCheck;
              const isHighlighted = highlightStep === index;
              const isPast = index < highlightStep;
              const isLast = index === stepCount - 1;

              return (
                <li
                  key={step.title}
                  className={`how-it-works-step-shell${inView ? " how-it-works-step-shell--visible" : ""}`}
                  style={{ ["--step-index" as string]: index }}
                >
                  <article
                    className={`how-it-works-card group relative flex h-full min-w-0 flex-col gap-4 overflow-hidden rounded-xl border p-5 sm:gap-5 sm:p-6 ${
                      isHighlighted
                        ? "how-it-works-card--lit border-primary/45"
                        : "border-white/60"
                    }`}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onFocus={() => setHoveredStep(index)}
                    onBlur={() => setHoveredStep(null)}
                    tabIndex={0}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`how-it-works-step-ring relative inline-flex h-11 w-11 items-center justify-center rounded-full font-label text-label-md transition-all duration-300 ease-out group-hover:scale-105 ${
                          isLast
                            ? isHighlighted || isPast
                              ? "bg-emerald-accent text-on-primary"
                              : "bg-emerald-tint/90 text-on-emerald-tint"
                            : isHighlighted || isPast
                              ? "bg-primary text-on-primary"
                              : "bg-primary-tint/90 text-on-primary-tint"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <Icon
                        className={`how-it-works-step-icon h-6 w-6 shrink-0 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 ${
                          isLast ? "text-emerald-accent" : "text-primary"
                        }${isHighlighted ? " how-it-works-step-icon--lit" : ""}`}
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-title text-title-md text-on-surface transition-colors duration-300 group-hover:text-primary">
                        {step.title}
                      </h3>
                      <p className="font-body text-body-md text-pretty text-on-surface-secondary">{step.desc}</p>
                    </div>
                    {isHighlighted && !reduceMotion ? (
                      <span className="how-it-works-card-shimmer pointer-events-none absolute inset-x-4 bottom-0 h-px" aria-hidden />
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <SectionWave className="mt-12 text-surface md:mt-16" flip />
    </section>
  );
}