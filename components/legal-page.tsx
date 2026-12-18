"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { t } = useLanguage();
  const title = kind === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle;
  const body = kind === "privacy" ? t.legal.privacyBody : t.legal.termsBody;

  return (
    <main className="flex-1 border-t border-outline-subtle bg-surface">
      <article className="mx-auto flex max-w-3xl flex-col gap-6 px-gutter-md py-12 sm:px-page-margin md:py-section">
        <h1 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">
          {title}
        </h1>
        <p className="font-body text-body-lg text-pretty text-on-surface-secondary">{body}</p>
        <Link
          href="/"
          className="font-label text-label-md text-primary hover:text-primary-hover"
        >
          {t.legal.backHome}
        </Link>
      </article>
    </main>
  );
}