import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { site } from "@/lib/site";
import { content } from "@/lib/content";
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

export const metadata: Metadata = {
  title: {
    default: content.en.meta.title,
    template: `%s | ${site.name}`,
  },
  description: content.en.meta.description,
  metadataBase: new URL(site.url),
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
        <Providers>
          <div className="flex min-h-screen flex-col bg-surface">
            <Header />
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}