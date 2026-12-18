import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex-1 border-t border-outline-subtle bg-surface">
      <div className="mx-auto flex max-w-xl flex-col gap-4 px-gutter-md py-16 sm:px-page-margin md:py-section">
        <h1 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">Page not found</h1>
        <p className="font-body text-body-md text-on-surface-secondary">
          That URL is not on Hallmark Scholars. Try the services catalogue or go home.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="font-label text-label-md text-primary hover:text-primary-hover">
            Home
          </Link>
          <Link href="/services" className="font-label text-label-md text-primary hover:text-primary-hover">
            Services
          </Link>
        </div>
      </div>
    </main>
  );
}