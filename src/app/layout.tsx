import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Preloader } from "@/components/preloader";
import { Footer } from "@/components/footer";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | سرمایه‌گذاری امروز، ارزش‌آفرینی فردا`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "هلدینگ سرمایه گذاری",
    "آکام خزر",
    "سرمایه گذاری",
    "سرمایه گذاری در شمال",
    "املاک و مستغلات",
    "صنعت و تولید",
    "زیرساخت",
    "توسعه کسب و کار",
    "فرصت های سرمایه گذاری",
    "شرکت سرمایه گذاری",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | سرمایه‌گذاری امروز، ارزش‌آفرینی فردا`,
    description: site.description,
    images: [
      {
        url: "/images/hero-tower.jpg",
        width: 1408,
        height: 768,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | سرمایه‌گذاری امروز، ارزش‌آفرینی فردا`,
    description: site.description,
    images: ["/images/hero-tower.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#0a2230",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="h-full">
      <body className="flex min-h-full flex-col">
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          رفتن به محتوای اصلی
        </a>
        <Preloader />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
