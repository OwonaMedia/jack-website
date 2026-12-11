import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getDict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return pageMetadata(locale, "/privacy", d.meta.privacyTitle, d.meta.privacyDescription);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const p = d.privacyPage;
  return (
    <PageShell locale={locale} path="/privacy">
      <section className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-5xl font-black uppercase tracking-tight">{p.title}</h1>
        <p className="mt-3 text-sm text-muted">{d.legal.lastUpdated}</p>
        <p role="note" className="mt-6 rounded-2xl border-2 border-ink bg-[#ffe08a] p-4 text-sm font-medium text-ink shadow-hard-sm">
          {d.legal.draftNotice}
        </p>
        {p.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-xl font-semibold">{s.h}</h2>
            {s.p.map((para) => (
              <p key={para.slice(0, 40)} className="mt-2 text-muted">{para}</p>
            ))}
          </section>
        ))}
      </section>
    </PageShell>
  );
}
