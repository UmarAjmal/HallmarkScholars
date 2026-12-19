"use client";

import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { Brand } from "@/components/brand";
import { ContactActions } from "@/components/contact-actions";
import { site } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const nav = [
    { href: "/services", label: t.nav.services },
    { href: "/#how-it-works", label: t.nav.howItWorks },
    { href: "/#about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
  ];

  return (
    <footer className="bg-surface-subtle py-10 md:py-12">
      <div className="mx-auto flex max-w-7xl min-w-0 flex-col gap-8 px-gutter-md sm:px-page-margin">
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

          <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 md:col-span-3">
            <span className="font-label text-label-sm text-on-surface">{t.footer.navigation}</span>
            <div className="flex flex-col gap-2">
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

          <div className="flex flex-col gap-3 md:col-span-4">
            <span className="font-label text-label-sm text-on-surface">{t.footer.connect}</span>
            <div className="flex flex-col gap-2">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-secondary hover:text-on-surface"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
                {site.whatsappPhone}
              </a>
              <a
                href={site.whatsapp2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-secondary hover:text-on-surface"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-accent" strokeWidth={1.75} aria-hidden />
                {site.whatsappPhone2}
              </a>
              {site.instagram ? (
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-secondary hover:text-on-surface"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
                  {t.footer.instagram}
                </a>
              ) : null}
            </div>
            <ContactActions
              variant="outline"
              whatsappVariant="primary"
              className="flex-col items-stretch sm:flex-row sm:items-center"
              bookClassName="w-full sm:w-auto"
              whatsappClassName="w-full sm:w-auto"
            />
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
