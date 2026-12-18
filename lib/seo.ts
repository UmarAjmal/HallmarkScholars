import type { Metadata } from "next";
import { content } from "@/lib/content";
import { servicePagesEn } from "@/lib/service-pages-en";
import { site } from "@/lib/site";

export const seoKeywords = [
  "thesis mentoring",
  "PhD research mentoring",
  "Master's dissertation help",
  "SPSS mentoring",
  "STATA R coaching",
  "dissertation statistics",
  "systematic review PRISMA",
  "meta-analysis mentoring",
  "sample size calculation",
  "academic writing coaching",
  "research paper publication support",
  "one-on-one research mentor",
  "Hallmark Scholars",
];

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return site.url;
  return `${site.url}${normalized}`;
}

export const publicPages = [
  { path: "/", title: content.en.meta.title, description: content.en.meta.description, changeFrequency: "weekly" as const, priority: 1 },
  { path: "/services", title: "Research mentoring services", description: content.en.servicesPage.metaDescription, changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/faq", title: content.en.faq.heading, description: content.en.faq.sub, changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/privacy", title: content.en.legal.privacyTitle, description: content.en.legal.privacyBody, changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", title: content.en.legal.termsTitle, description: content.en.legal.termsBody, changeFrequency: "yearly" as const, priority: 0.3 },
] as const;

export function servicePaths() {
  return servicePagesEn.pages.map((page) => ({
    path: `/services/${page.slug}`,
    title: page.metaTitle,
    description: page.metaDescription,
  }));
}

export function pageMetadata({
  title,
  description,
  path,
  keywords = seoKeywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [{ url: site.logoSrc, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.logoSrc],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: absoluteUrl(site.logoSrc),
    description: content.en.meta.description,
    email: site.email,
    telephone: "+923263392082",
    areaServed: ["GB", "US", "CA", "AU", "AE", "SA", "QA", "PK"],
    availableLanguage: ["English", "Arabic"],
    knowsAbout: seoKeywords,
    sameAs: [site.whatsapp, site.calendlyUrl].filter(Boolean),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+923263392082",
        url: site.whatsapp,
        availableLanguage: ["English", "Arabic"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: ["en", "ar"],
    publisher: { "@id": `${site.url}/#organization` },
    description: content.en.meta.description,
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.en.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function serviceJsonLd(slug: string) {
  const page = servicePagesEn.pages.find((item) => item.slug === slug);
  if (!page) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.heading,
    description: page.metaDescription,
    url: absoluteUrl(`/services/${page.slug}`),
    provider: { "@id": `${site.url}/#organization` },
    areaServed: "Worldwide",
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
  };
}