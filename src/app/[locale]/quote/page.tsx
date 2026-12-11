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
      <section className="overflow-hidden px-6 pb-6 pt-[72px]">
        <div className="mx-auto max-w-[1100px]" data-scroll="fly-up">
          <h1 className="text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">{d.quotePage.title}</h1>
          <p className="mt-5 max-w-2xl text-[clamp(17px,2.2vw,22px)] leading-relaxed text-muted">{d.quotePage.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 py-14">
        <QuoteForm dict={d} />
      </section>
    </PageShell>
  );
}
