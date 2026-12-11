import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getDict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return pageMetadata(locale, "/faq", d.meta.faqTitle, d.meta.faqDescription);
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const items = [...d.faq.items, ...d.faqPage.moreItems];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteConfig.url}/${locale}/faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <PageShell locale={locale} path="/faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b-2 border-ink bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-pop text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">{d.faqPage.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{d.faqPage.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
