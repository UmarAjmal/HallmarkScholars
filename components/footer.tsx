"use client";

import Link from "next/link";
import { Brand } from "@/components/brand";
import { site } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const nav = [
    { href: "/#services", label: t.nav.services },
    { href: "/#how-it-works", label: t.nav.howItWorks },
    { href: "/#packages", label: t.nav.packages },
    { href: "/#about", label: t.nav.about },
    { href: "/#faq", label: t.nav.faq },
  ];

  const socials = [
    { href: site.linkedin, label: t.footer.linkedin },
    { href: site.instagram, label: t.footer.instagram },
    { href: site.x, label: t.footer.x },
    { href: site.whatsapp, label: t.footer.whatsapp },
  ];

  return (
    <footer className="border-t border-outline-subtle bg-surface py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-gutter-md sm:px-page-margin">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-5">
            <Brand href="/" />
            <p className="max-w-sm font-body text-body-sm text-on-surface-secondary">{t.footer.tagline}</p>
            {site.email ? (
              <p className="font-label text-label-sm text-on-surface-secondary">
                {t.footer.contact}:{" "}
                <a href={`mailto:${site.email}`} className="hover:text-on-surface">
                  {site.email}
                </a>
              </p>
            ) : null}
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 md:col-span-4">
            <span className="font-label text-label-sm text-on-surface">{t.footer.navigation}</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-body text-body-sm text-on-surface-secondary hover:text-on-surface"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-2.5 md:col-span-3">
            <span className="font-label text-label-sm text-on-surface">{t.footer.connect}</span>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex items-center gap-1.5 rounded border border-outline-subtle px-2.5 py-1.5 font-label text-label-sm text-on-surface-secondary hover:text-on-surface"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded border border-outline-subtle px-2.5 py-1.5 font-label text-label-sm text-on-surface-secondary"
                  >
                    {item.label}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-outline-subtle pt-6 sm:flex-row sm:items-center">
          <p className="font-body text-body-sm text-on-surface-secondary">
            © {year} {site.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-body text-body-sm text-on-surface-secondary hover:text-on-surface"
            >
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="font-body text-body-sm text-on-surface-secondary hover:text-on-surface">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}