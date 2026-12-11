import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { QuoteForm } from "@/components/QuoteForm";
import { getDict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return pageMetadata(locale, "/quote", d.meta.quoteTitle, d.meta.quoteDescription);
}

export default async function QuotePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <PageShell locale={locale} path="/quote">
      <section className="hero-glow bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-rise text-5xl font-black tracking-tight sm:text-6xl">{d.quotePage.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{d.quotePage.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-14">
        <QuoteForm dict={d} />
      </section>
    </PageShell>
  );
}
