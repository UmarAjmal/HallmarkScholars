import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

const variants = {
  primary:
    "rounded-md bg-emerald-accent px-6 py-3.5 text-on-primary hover:opacity-90 focus-visible:ring-emerald-accent focus-visible:ring-offset-2",
  compact:
    "rounded-full bg-emerald-accent px-4 py-2 text-on-primary hover:opacity-90 focus-visible:ring-emerald-accent focus-visible:ring-offset-2 sm:px-5 sm:py-2.5",
  outline:
    "rounded-md border border-outline bg-surface px-6 py-3.5 text-on-surface hover:bg-surface-subtle focus-visible:ring-emerald-accent focus-visible:ring-offset-2",
  outlineFull:
    "w-full rounded-md border border-outline bg-surface px-5 py-3 text-on-surface hover:bg-surface-subtle focus-visible:ring-emerald-accent",
  primaryFull:
    "w-full rounded-md bg-emerald-accent px-5 py-3 text-on-primary hover:opacity-90 focus-visible:ring-emerald-accent focus-visible:ring-offset-2",
  onPrimary:
    "rounded-md border border-on-primary/40 bg-on-primary/10 px-7 py-3.5 text-on-primary hover:bg-on-primary/20 focus-visible:ring-on-primary",
  mobile:
    "rounded-md bg-emerald-accent px-5 py-3 text-on-primary hover:opacity-90 focus-visible:ring-emerald-accent",
} as const;

type Variant = keyof typeof variants;

export function WhatsAppLink({
  children,
  variant = "primary",
  icon = true,
  className = "",
}: {
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
}) {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 ${variants[variant]} ${className}`}
    >
      {icon ? <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden /> : null}
      <span className="font-label text-label-lg">{children}</span>
    </a>
  );
}