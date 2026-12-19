import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SalesAgent } from "@/components/sales-agent";
import { TopAlert } from "@/components/top-alert";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/json-ld";
import { content } from "@/lib/content";
import { organizationJsonLd, seoKeywords, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1d4ed8",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: content.en.meta.title,
    template: `%s | ${site.name}`,
  },
  description: content.en.meta.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  keywords: seoKeywords,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLMs.txt" },
        { url: "/llms-full.txt", title: "LLMs full brief" },
      ],
    },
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
  icons: {
    icon: [{ url: site.logoSrc, type: "image/jpeg" }],
    shortcut: [site.logoSrc],
    apple: [{ url: site.logoSrc, type: "image/jpeg" }],
  },
  openGraph: {
    title: content.en.meta.title,
    description: content.en.meta.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    images: [
      {
        url: site.logoSrc,
        alt: site.name,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.en.meta.title,
    description: content.en.meta.description,
    images: [site.logoSrc],
  },
};

const langScript = `(function(){try{var l=localStorage.getItem("hs-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${ibmPlexArabic.variable} bg-surface font-body text-on-surface antialiased`}
      >
        <Script id="hs-lang" strategy="beforeInteractive">
          {langScript}
        </Script>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Providers>
          <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-surface">
            <TopAlert />
            <Header />
            {children}
            <Footer />
            <SalesAgent />
          </div>
        </Providers>
      </body>
    </html>
  );
}