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
  return pageMetadata(locale, "/services", d.meta.servicesTitle, d.meta.servicesDescription);
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const p = d.servicesPage;
  const cards = [
    { key: "websites", href: "websites", ...p.cards.websites },
    { key: "automation", href: "business-automation", ...p.cards.automation },
    { key: "ai", href: "ai-solutions", ...p.cards.ai },
  ];
  return (
    <PageShell locale={locale} path="/services">
      <section className="hero-glow bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-rise text-5xl font-black tracking-tight sm:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article key={c.key} className="flex flex-col glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
              <h2 className="text-xl font-semibold">{c.title}</h2>
              <p className="mt-2 flex-1 text-muted">{c.text}</p>
              <Link href={`/${locale}/services/${c.href}`} className="mt-4 font-semibold text-brand hover:underline">
                {p.learnMore} →
              </Link>
            </article>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-bold">{p.includedTitle}</h2>
        <ul className="mt-4 max-w-2xl space-y-2 text-sm">
          {p.included.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="text-brand">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link href={`/${locale}/quote`} className="inline-flex rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-7 py-3.5 font-semibold text-white shadow-[0_12px_38px_-10px_rgba(99,102,241,0.9)] transition hover:opacity-90">
            {d.common.requestQuote}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
