import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServicePageView } from "@/components/service-page";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { getServicePage, getServiceSlugs } from "@/lib/service-pages";
import { servicePagesEn } from "@/lib/service-pages-en";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getServiceSlugs(servicePagesEn).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug, servicePagesEn);
  if (!page) return { title: "Service", robots: { index: false, follow: false } };
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug, servicePagesEn);
  if (!page) notFound();
  const jsonLd = serviceJsonLd(slug);
  return (
    <>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
      <ServicePageView slug={slug} />
    </>
  );
}