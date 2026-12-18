import type { Metadata } from "next";
import { ServicesDetail } from "@/components/services-detail";
import { pageMetadata } from "@/lib/seo";
import { servicesPageEn } from "@/lib/services-page-content";

export const metadata: Metadata = pageMetadata({
  title: servicesPageEn.metaTitle,
  description: servicesPageEn.metaDescription,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <ServicesDetail />
    </main>
  );
}