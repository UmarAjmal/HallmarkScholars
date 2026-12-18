"use client";

import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { ContactActions } from "@/components/contact-actions";
import { FloatingIsland } from "@/components/floating-island";
import { useLanguage } from "@/lib/i18n";

const navHref = {
  services: "/services",
  howItWorks: "#how-it-works",
  about: "#about",
  faq: "/faq",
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
    <header className="pointer-events-none sticky top-0 z-50 w-full">
      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-2 px-3 pt-2 pb-1 sm:px-6 sm:pt-4">
        <FloatingIsland className="pointer-events-auto w-full md:w-auto">
          <div className="flex h-12 min-w-0 items-center justify-between gap-2 px-2.5 sm:h-14 sm:gap-gutter-lg sm:px-5">
            <Brand href="/" island />

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 md:flex lg:gap-gutter-xl"
            >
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

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-gutter-sm">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === "en" ? t.langToggle.ariaToAr : t.langToggle.ariaToEn}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-outline-subtle/80 bg-surface-subtle/80 px-2.5 text-on-surface-secondary transition-colors duration-state-change ease-state-change hover:bg-surface-subtle hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-1.5 sm:px-3"
              >
                <Globe className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" strokeWidth={1.75} aria-hidden />
                <span className="font-label text-label-sm text-on-surface">EN</span>
                <span className="hidden font-label text-label-sm text-on-surface-secondary sm:inline">
                  / العربية
                </span>
              </button>

              <ContactActions
                variant="compact"
                className="hidden gap-1.5 md:flex"
                bookClassName="!rounded-full"
                whatsappClassName="!rounded-full"
              />

              <button
                type="button"
                aria-label={open ? t.menu.close : t.menu.open}
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-surface-subtle/90 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
              >
                {open ? (
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                )}
              </button>
            </div>
          </div>
        </FloatingIsland>

        {open ? (
          <FloatingIsland shape="card" className="pointer-events-auto md:hidden">
            <div className="flex flex-col gap-gutter-md px-gutter-md py-gutter-md">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg py-2.5 font-label text-label-md text-on-surface-secondary transition-colors hover:bg-surface-subtle/80 hover:text-on-surface"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <ContactActions
                variant="mobile"
                className="flex-col items-stretch"
                bookClassName="!w-full !rounded-full"
                whatsappClassName="!w-full !rounded-full"
              />
            </div>
          </FloatingIsland>
        ) : null}
      </div>
    </header>
  );
}