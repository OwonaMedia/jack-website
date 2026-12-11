import type { Metadata } from "next";
import "../globals.css";
import { isLocale, locales } from "@/lib/i18n";
import { siteConfig } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
    areaServed: "CM",
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Websites & Digital Solutions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Automation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Solutions" } },
    ],
  };
  return (
    <html lang={isLocale(locale) ? locale : "en"}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
