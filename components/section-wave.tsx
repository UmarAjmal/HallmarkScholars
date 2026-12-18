type SectionWaveProps = {
  /** Tailwind text-* class matching the NEXT section background so that color flows up through the wave. */
  className?: string;
  flip?: boolean;
};

export function SectionWave({ className = "text-surface", flip = false }: SectionWaveProps) {
  return (
    <div
      className={`section-wave pointer-events-none relative z-[2] -mb-px ${className}`}
      aria-hidden
    >
      <svg
        className={`block h-10 w-full sm:h-14 md:h-20 ${flip ? "-scale-x-100" : ""}`}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0 42C150 18 270 8 420 28C570 48 690 74 840 58C990 42 1110 10 1260 22C1360 30 1410 40 1440 46V80H0Z"
          fill="currentColor"
        />
        <path
          d="M0 42C150 18 270 8 420 28C570 48 690 74 840 58C990 42 1110 10 1260 22C1360 30 1410 40 1440 46"
          fill="none"
          stroke="rgb(29 78 216 / 0.16)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
