"use client";

import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { BookLink } from "@/components/book-link";
import { useLanguage } from "@/lib/i18n";

const navHref = {
  services: "#services",
  howItWorks: "#how-it-works",
  about: "#about",
  faq: "#faq",
} as const;

export function Header() {
  const { lang, t, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: navHref.services, label: t.nav.services },
    { href: navHref.howItWorks, label: t.nav.howItWorks },
    { href: navHref.about, label: t.nav.about },
    { href: navHref.faq, label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-gutter-lg px-gutter-md sm:px-page-margin">
        <Brand href="/" />

        <nav aria-label="Primary navigation" className="hidden items-center gap-gutter-xl md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-md whitespace-nowrap text-on-surface-secondary transition-colors duration-state-change ease-state-change hover:text-on-surface"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-gutter-sm sm:gap-gutter-md">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "en" ? t.langToggle.ariaToAr : t.langToggle.ariaToEn}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded border border-outline-subtle bg-surface px-2.5 py-1.5 text-on-surface-secondary transition-colors duration-state-change ease-state-change hover:bg-surface-subtle hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-3"
          >
            <Globe className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
            <span className="font-label text-label-sm text-on-surface">EN</span>
            <span className="font-label text-label-sm text-on-surface-secondary">/ العربية</span>
          </button>

          <BookLink variant="compact" className="max-sm:hidden">
            {t.cta.bookFree}
          </BookLink>

          <button
            type="button"
            aria-label={open ? t.menu.close : t.menu.open}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex cursor-pointer items-center justify-center rounded border border-outline-subtle bg-surface p-2 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div className="flex flex-col gap-gutter-md border-t border-outline-subtle bg-surface px-gutter-md py-gutter-md md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 font-label text-label-md text-on-surface-secondary hover:text-on-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <BookLink variant="mobile">{t.cta.bookFree}</BookLink>
        </div>
      ) : null}
    </header>
  );
}