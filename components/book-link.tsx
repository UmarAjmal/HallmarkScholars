import { Calendar } from "lucide-react";
import { site } from "@/lib/site";

const variants = {
  primary:
    "rounded-md bg-primary px-6 py-3.5 text-on-primary hover:bg-primary-hover focus-visible:ring-primary focus-visible:ring-offset-2",
  compact:
    "rounded-full bg-primary px-4 py-2 text-on-primary hover:bg-primary-hover focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5 sm:py-2.5",
  outline:
    "rounded-md border border-outline bg-surface px-6 py-3.5 text-on-surface hover:bg-surface-subtle focus-visible:ring-primary focus-visible:ring-offset-2",
  outlineFull:
    "w-full rounded-md border border-outline bg-surface px-5 py-3 text-on-surface hover:bg-surface-subtle focus-visible:ring-primary",
  primaryFull:
    "w-full rounded-md bg-primary px-5 py-3 text-on-primary hover:bg-primary-hover focus-visible:ring-primary focus-visible:ring-offset-2",
  onPrimary:
    "rounded-md bg-surface px-7 py-3.5 text-primary hover:bg-surface-subtle focus-visible:ring-on-primary",
  mobile:
    "rounded-md bg-primary px-5 py-3 text-on-primary hover:bg-primary-hover focus-visible:ring-primary",
} as const;

type Variant = keyof typeof variants;

export function BookLink({
  children,
  variant = "primary",
  icon = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
}) {
  return (
    <a
      href={site.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 ${variants[variant]} ${className}`}
    >
      {icon ? <Calendar className="h-4 w-4" strokeWidth={1.75} aria-hidden /> : null}
      <span className="font-label text-label-lg">{children}</span>
    </a>
  );
}