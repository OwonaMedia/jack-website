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
      <section className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">{p.title}</h1>
        <p className="mt-3 text-sm text-muted">{d.legal.lastUpdated}</p>
        <p role="note" className="mt-6 rounded-[18px] border border-[#6e4a12] bg-[#2a1c05] p-4 text-sm text-[#ffd9a0]">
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
