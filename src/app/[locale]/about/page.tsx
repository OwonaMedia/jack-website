import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getDict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return pageMetadata(locale, "/about", d.meta.aboutTitle, d.meta.aboutDescription);
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const p = d.aboutPage;
  return (
    <PageShell locale={locale} path="/about">
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="text-4xl font-extrabold tracking-tight">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="max-w-3xl space-y-4 text-muted">
          {p.paragraphs.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-bold">{p.valuesTitle}</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {p.values.map((v) => (
            <li key={v.title} className="rounded-2xl border border-line p-6">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link href={`/${locale}/quote`} className="inline-flex rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
            {d.common.requestQuote}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
