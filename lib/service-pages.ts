export type ServiceFaq = { q: string; a: string };

export type ServiceSection = {
  title: string;
  body?: string;
  bullets?: string[];
};

export type ServicePage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  note?: string;
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  related: string[];
};

export type ServicePagesPack = {
  back: string;
  relatedHeading: string;
  faqHeading: string;
  pages: ServicePage[];
};

export function getServicePage(slug: string, pack: ServicePagesPack): ServicePage | undefined {
  return pack.pages.find((page) => page.slug === slug);
}

export function getServiceSlugs(pack: ServicePagesPack): string[] {
  return pack.pages.map((page) => page.slug);
}