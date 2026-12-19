const defaultUrl = "https://hallmarkscholars.com";
const defaultName = "Hallmark Scholars";

function trimTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

function optional(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/** Public site config from environment (safe for client components). */
export const site = {
  url: trimTrailingSlash(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || defaultUrl,
  ),
  name: process.env.NEXT_PUBLIC_SITE_NAME?.trim() || defaultName,
  logoSrc: "/HS_Logo.jpeg",
  calendlyUrl:
    optional(process.env.NEXT_PUBLIC_CALENDLY_URL) ||
    "https://calendly.com/hallmarkscholars/free-20-minute-research-clarity-session",
  email: optional(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  linkedin: optional(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  instagram:
    optional(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ||
    "https://www.instagram.com/hallmarkscholars",
  x: optional(process.env.NEXT_PUBLIC_X_URL),
  whatsappPhone: "03263392082",
  whatsapp:
    optional(process.env.NEXT_PUBLIC_WHATSAPP_URL) ||
    "https://wa.me/923263392082",
  whatsappPhone2: "03053401131",
  whatsapp2:
    optional(process.env.NEXT_PUBLIC_WHATSAPP_URL_2) ||
    "https://wa.me/923053401131",
} as const;