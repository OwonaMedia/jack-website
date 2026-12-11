import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PricingCards } from "@/components/PricingCards";
import { getDict, isLocale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return {
    title: d.meta.pricingTitle,
    description: d.meta.pricingDescription,
    alternates: {
      canonical: `/${locale}/pricing`,
      languages: { en: "/en/pricing", fr: "/fr/pricing", "x-default": "/en/pricing" },
    },
    openGraph: {
      title: d.meta.pricingTitle,
      description: d.meta.pricingDescription,
      url: `/${locale}/pricing`,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
  };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const p = d.pricingPage;

  return (
    <PageShell locale={locale} path="/pricing">
      <section className="border-b-2 border-ink bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-pop text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-black uppercase tracking-tight">{p.subscriptionTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{p.subscriptionText}</p>
        <div className="mt-6">
          <PricingCards locale={locale} mode="monthly" />
        </div>

        <h2 className="mt-14 text-2xl font-bold">{p.oneTimeTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{p.oneTimeText}</p>
        <div className="mt-6">
          <PricingCards locale={locale} mode="oneTime" />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
            <h2 className="text-xl font-semibold">{p.customTitle}</h2>
            <p className="mt-2 text-muted">{p.customText}</p>
            <Link
              href={`/${locale}/quote`}
              className="mt-4 inline-flex btn-push inline-flex rounded-full border-2 border-ink bg-brand px-5 py-2.5 font-bold text-white shadow-hard-sm"
            >
              {d.common.requestQuote}
            </Link>
          </article>
          <article className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
            <h2 className="text-xl font-semibold">{p.automationTitle}</h2>
            <p className="mt-2 text-muted">{p.automationText}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {p.automationPoints.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span aria-hidden="true" className="text-brand">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="mt-10 text-sm text-muted">{p.note}</p>
      </section>
    </PageShell>
  );
}
