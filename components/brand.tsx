import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Brand({
  href = "/",
  island = false,
}: {
  href?: string;
  island?: boolean;
}) {
  const logoClass = island
    ? "h-8 w-8 sm:h-9 sm:w-9"
    : "h-9 w-9";

  return (
    <Link
      href={href}
      className={`inline-flex min-w-0 items-center gap-1.5 rounded-full px-0.5 text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-2 ${
        island ? "max-w-[58%] sm:max-w-none" : ""
      }`}
    >
      <Image
        src={site.logoSrc}
        alt=""
        width={72}
        height={72}
        className={`shrink-0 rounded-full object-cover shadow-sm ring-1 ring-outline-subtle/60 ${logoClass}`}
        priority
      />
      <span
        className={`truncate font-headline tracking-tight text-on-surface ${
          island
            ? "min-w-0 text-sm font-semibold sm:text-title-md"
            : "text-title-md whitespace-nowrap"
        }`}
      >
        {site.name}
      </span>
    </Link>
  );
}