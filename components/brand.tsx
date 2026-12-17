import Link from "next/link";
import { Compass } from "lucide-react";
import { site } from "@/lib/site";

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center gap-2 rounded px-1 text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary text-on-primary">
        <Compass className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="font-headline text-title-md tracking-tight whitespace-nowrap text-on-surface">
        {site.name}
      </span>
    </Link>
  );
}