"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SectionWave } from "@/components/section-wave";
import { useLanguage } from "@/lib/i18n";

const STICKY_TOP_PX = 112;
const VH_PER_STEP = 36;

const WAVE_PATH_D =
  "M 0 80 C 67 18, 100 18, 133 80 S 200 142, 233 80 S 300 18, 333 80 S 400 142, 433 80 S 500 18, 533 80 S 600 142, 633 80 S 700 18, 733 80 S 800 142, 867 80 S 934 18, 1000 80 S 1067 142, 1133 80 S 1167 18, 1200 80";

const WAVE_PATH_MOBILE_D =
  "M 40 0 C 0 60, 0 100, 40 140 S 0 220, 40 260 S 0 340, 40 380 S 0 460, 40 500 S 0 580, 40 620 S 0 700, 40 740 S 0 820, 40 860 S 0 940, 40 980";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function Problem() {
  const { t } = useLanguage();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const desktopWaveRef = useRef<SVGPathElement>(null);
  const mobileWaveRef = useRef<SVGPathElement>(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [compactTimeline, setCompactTimeline] = useState(true);
  const [desktopLen, setDesktopLen] = useState(1600);
  const [mobileLen, setMobileLen] = useState(1600);

  const steps = t.problem.steps;
  const stepCount = steps.length;

  const waveProgress = activeStep < 0 ? 0 : (activeStep + 1) / stepCount;
  const desktopOffset = desktopLen * (1 - waveProgress);
  const mobileOffset = mobileLen * (1 - waveProgress);

  useEffect(() => {
    const measure = () => {
      if (desktopWaveRef.current) setDesktopLen(desktopWaveRef.current.getTotalLength());
      if (mobileWaveRef.current) setMobileLen(mobileWaveRef.current.getTotalLength());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setCompactTimeline(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const syncStepFromScroll = useCallback(() => {
    if (reduceMotion || compactTimeline) return;
    const track = scrollTrackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    if (rect.top > STICKY_TOP_PX + 48) {
      setActiveStep(-1);
      return;
    }

    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveStep(0);
      return;
    }

    const progressed = clamp(-rect.top, 0, scrollable);
    const ratio = progressed / scrollable;
    const raw = ratio * stepCount - 0.02;
    const step = clamp(Math.floor(raw), 0, stepCount - 1);
    setActiveStep(step);
  }, [compactTimeline, reduceMotion, stepCount]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const reduced = mq.matches;
      setReduceMotion(reduced);
      if (reduced) setActiveStep(stepCount - 1);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [stepCount]);

  useEffect(() => {
    if (compactTimeline || reduceMotion) {
      setActiveStep(stepCount - 1);
      return;
    }
    const onScroll = () => syncStepFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    syncStepFromScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [compactTimeline, reduceMotion, stepCount, syncStepFromScroll]);

  const renderStep = (
    step: (typeof steps)[number],
    index: number,
    variant: "desktop" | "mobile",
  ) => {
    if (!compactTimeline && index > activeStep) return null;

    const entering = index === activeStep;

    const card =
      variant === "desktop" ? (
        <div className="flex w-full items-center justify-center rounded-xl border border-outline-subtle bg-surface px-2 py-4 text-center shadow-sm">
          <h3 className="font-label text-label-sm leading-snug text-on-surface">{step.title}</h3>
        </div>
      ) : (
        <div className="flex min-w-0 items-center rounded-xl border border-outline-subtle bg-surface px-3 py-3 shadow-sm sm:px-4 sm:py-3.5">
          <h3 className="font-title text-body-md text-on-surface sm:text-title-md">{step.title}</h3>
        </div>
      );

    return (
      <>
        <div
          className={`research-timeline-node flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-surface shadow-md shadow-primary/20 ${
            variant === "mobile" ? "absolute -start-[3.1rem] top-1 h-9 w-9 sm:-start-[3.35rem] sm:h-10 sm:w-10" : ""
          } ${entering ? "research-timeline-node-enter" : ""} ${index === activeStep ? "research-timeline-node-active" : ""}`}
        >
          <span className="font-label text-label-sm text-primary">{step.phase}</span>
        </div>
        <div className={entering ? "research-timeline-step-enter" : ""}>{card}</div>
      </>
    );
  };

  const desktopWave = {
    strokeDasharray: desktopLen,
    strokeDashoffset: desktopOffset,
  };
  const mobileWave = {
    strokeDasharray: mobileLen,
    strokeDashoffset: mobileOffset,
  };

  return (
    <section
      aria-labelledby="problem-heading"
      className="research-timeline relative overflow-x-clip bg-surface-subtle"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-gutter-md pb-8 pt-12 sm:gap-8 sm:px-page-margin sm:pb-10 sm:pt-16 md:pt-section">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2
            id="problem-heading"
            className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg"
          >
            {t.problem.heading}
          </h2>
          <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{t.problem.sub}</p>
        </div>
      </div>

      <div
        ref={scrollTrackRef}
        style={{
          minHeight:
            compactTimeline || reduceMotion ? undefined : `${stepCount * VH_PER_STEP + 42}vh`,
        }}
        className="relative"
      >
        <div
          className={
            compactTimeline
              ? "relative bg-surface-subtle pb-6"
              : "sticky top-24 z-10 bg-surface-subtle pb-6 pt-4 md:top-28"
          }
        >
          <div className="mx-auto max-w-7xl px-gutter-md sm:px-page-margin">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-label text-label-md uppercase tracking-widest text-primary">
                {t.problem.timelineLabel}
              </p>
              {compactTimeline ? null : (
                <p className="max-w-md font-body text-body-sm text-on-surface-secondary">{t.problem.scrollHint}</p>
              )}
            </div>

            <div className="relative hidden lg:block">
              <svg
                className="pointer-events-none absolute inset-x-0 top-[4.5rem] h-[10rem] w-full"
                viewBox="0 0 1200 160"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="research-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="55%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                <path
                  d={WAVE_PATH_D}
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.2)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="research-timeline-wave-track"
                />
                <path
                  ref={desktopWaveRef}
                  className="research-timeline-wave-glow"
                  d={WAVE_PATH_D}
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={desktopWave}
                />
                <path
                  className="research-timeline-wave-path"
                  d={WAVE_PATH_D}
                  fill="none"
                  stroke="url(#research-wave-gradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={desktopWave}
                />
              </svg>

              <ol className="relative grid grid-cols-9 gap-2">
                {steps.map((step, index) => {
                  const high = index % 2 === 0;
                  return (
                    <li
                      key={step.phase}
                      className={`flex flex-col items-center gap-3 ${high ? "pt-0" : "pt-20"}`}
                    >
                      {renderStep(step, index, "desktop")}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="relative min-w-0 overflow-x-clip lg:hidden">
              <svg
                className="pointer-events-none absolute start-2 top-0 w-16 overflow-visible sm:start-3 sm:w-20"
                style={{ height: `${Math.max(14, stepCount * 5.6)}rem` }}
                viewBox="0 0 80 980"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d={WAVE_PATH_MOBILE_D}
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.18)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  className="research-timeline-wave-track"
                />
                <path
                  ref={mobileWaveRef}
                  className="research-timeline-wave-glow"
                  d={WAVE_PATH_MOBILE_D}
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.32)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  style={mobileWave}
                />
                <path
                  className="research-timeline-wave-path"
                  d={WAVE_PATH_MOBILE_D}
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={mobileWave}
                />
              </svg>

              <ol className="relative flex flex-col gap-5 ps-14 sm:gap-10 sm:ps-16">
                {steps.map((step, index) => (
                  <li key={step.phase} className="relative">
                    {renderStep(step, index, "mobile")}
                  </li>
                ))}
              </ol>
            </div>

            {compactTimeline ? null : (
              <p
                className="mt-6 text-center font-label text-label-sm text-on-surface-secondary"
                aria-live="polite"
              >
                {activeStep >= 0 ? `${activeStep + 1} / ${stepCount}` : `  / ${stepCount}`}
              </p>
            )}
          </div>
        </div>
      </div>
      <SectionWave className="text-surface" flip />
    </section>
  );
}