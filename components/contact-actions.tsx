"use client";

import { BookLink } from "@/components/book-link";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { useLanguage } from "@/lib/i18n";

type Variant = "primary" | "compact" | "outline" | "outlineFull" | "primaryFull" | "onPrimary" | "mobile";

export function ContactActions({
  variant = "primary",
  whatsappVariant,
  className = "",
  bookClassName = "",
  whatsappClassName = "",
}: {
  variant?: Variant;
  whatsappVariant?: Variant;
  className?: string;
  bookClassName?: string;
  whatsappClassName?: string;
}) {
  const { t } = useLanguage();
  const waVariant = whatsappVariant ?? variant;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <BookLink variant={variant} className={bookClassName}>
        {t.cta.bookFree}
      </BookLink>
      <WhatsAppLink variant={waVariant} className={whatsappClassName}>
        {t.cta.whatsapp}
      </WhatsAppLink>
    </div>
  );
}