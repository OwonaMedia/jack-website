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
      <section className="overflow-hidden px-6 pb-6 pt-[72px]">
        <div className="mx-auto max-w-[1100px]" data-scroll="fly-up">
          <h1 className="text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-[clamp(17px,2.2vw,22px)] leading-relaxed text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1100px] px-6 py-14">
        <div className="max-w-3xl space-y-4 text-muted">
          {p.paragraphs.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-bold">{p.valuesTitle}</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {p.values.map((v) => (
            <li key={v.title} className="nova-card p-[30px]">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link href={`/${locale}/quote`} className="btn-nova">
            {d.common.requestQuote}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
