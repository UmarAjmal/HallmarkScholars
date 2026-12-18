import type { ReactNode } from "react";

type Shape = "pill" | "card";

export function FloatingIsland({
  children,
  className = "",
  shape = "pill",
}: {
  children: ReactNode;
  className?: string;
  shape?: Shape;
}) {
  const round = shape === "pill" ? "rounded-full" : "rounded-2xl";

  return (
    <div
      className={`floating-island-shell relative isolate overflow-hidden p-[2px] ${round} ${className}`}
    >
      <div className={`floating-island-glow absolute inset-0 ${round}`} aria-hidden />
      <div
        className={`relative ${round} bg-surface/78 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.7),0_4px_24px_-6px_rgba(15,23,42,0.12)]`}
      >
        {children}
      </div>
    </div>
  );
}