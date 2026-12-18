"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";

function AlertSegment({ segmentRef }: { segmentRef?: React.RefObject<HTMLSpanElement | null> }) {
  const { t } = useLanguage();
  const a = t.topAlert;

  return (
    <span
      ref={segmentRef}
      className="top-alert-segment inline-flex shrink-0 items-center gap-3 whitespace-nowrap pe-12 font-label text-label-sm text-on-primary"
    >
      <span>{a.confidential}</span>
      <span className="text-on-primary/50" aria-hidden>
        •
      </span>
      <span>
        {a.christmas}{" "}
        <strong className="font-semibold tracking-wide text-sky-100">{a.referralCode}</strong>
      </span>
      <span className="text-on-primary/50" aria-hidden>
        •
      </span>
      <span>{a.bookPaid}</span>
      <span className="ps-3 text-on-primary/40" aria-hidden>
        •
      </span>
    </span>
  );
}

const MIN_COPIES = 3;
const SECONDS_PER_COPY = 9;

export function TopAlert() {
  const { t, lang } = useLanguage();
  const viewportRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [copyCount, setCopyCount] = useState(MIN_COPIES);
  const [shiftPx, setShiftPx] = useState(0);
  const [durationSec, setDurationSec] = useState(24);

  useEffect(() => {
    const viewport = viewportRef.current;
    const measure = measureRef.current;
    if (!viewport || !measure) return;

    const sync = () => {
      const segmentWidth = measure.offsetWidth;
      if (segmentWidth <= 0) return;

      const viewWidth = viewport.clientWidth;
      const needed = Math.max(MIN_COPIES, Math.ceil((viewWidth + segmentWidth) / segmentWidth) + 1);
      setCopyCount(needed);
      setShiftPx(segmentWidth);
      setDurationSec(Math.max(18, needed * SECONDS_PER_COPY));
    };

    sync();

    const ro = new ResizeObserver(sync);
    ro.observe(viewport);
    ro.observe(measure);

    return () => ro.disconnect();
  }, [lang]);

  const ready = shiftPx > 0;
  const style = ready
    ? ({
        ["--top-alert-shift" as string]: `-${shiftPx}px`,
        ["--top-alert-duration" as string]: `${durationSec}s`,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      role="region"
      aria-label={t.topAlert.ariaLabel}
      className="relative z-[60] border-b border-primary-hover/40 bg-primary pt-[env(safe-area-inset-top)] text-on-primary"
    >
      <div ref={viewportRef} className="top-alert-viewport overflow-hidden py-2.5">
        <div
          className={`top-alert-track flex w-max flex-nowrap items-center${ready ? " top-alert-track--ready" : ""}`}
          style={style}
        >
          {Array.from({ length: copyCount }, (_, i) => (
            <AlertSegment key={i} segmentRef={i === 0 ? measureRef : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}