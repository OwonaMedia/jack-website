import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { getDict, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappLink } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return pageMetadata(locale, "/contact", d.meta.contactTitle, d.meta.contactDescription);
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const p = d.contactPage;
  const wa = whatsappLink(d.common.whatsappMessage);
  const hasDirect = Boolean(wa || siteConfig.contactEmail);
  return (
    <PageShell locale={locale} path="/contact">
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="text-4xl font-extrabold tracking-tight">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-line p-6">
            <h2 className="text-xl font-semibold">{p.quoteCardTitle}</h2>
            <p className="mt-2 text-muted">{p.quoteCardText}</p>
            <Link href={`/${locale}/quote`} className="mt-4 inline-flex rounded-lg bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark">
              {d.common.requestQuote}
            </Link>
          </article>
          {wa ? (
            <article className="rounded-2xl border border-line p-6">
              <h2 className="text-xl font-semibold">{p.whatsappCardTitle}</h2>
              <p className="mt-2 text-muted">{p.whatsappCardText}</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg bg-[#128c4a] px-5 py-2 font-semibold text-white hover:bg-[#0f7a40]">
                {d.common.whatsapp}
              </a>
            </article>
          ) : null}
          {siteConfig.contactEmail ? (
            <article className="rounded-2xl border border-line p-6">
              <h2 className="text-xl font-semibold">{p.emailCardTitle}</h2>
              <p className="mt-2 text-muted">{p.emailCardText}</p>
              <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex font-semibold text-brand hover:underline">
                {siteConfig.contactEmail}
              </a>
            </article>
          ) : null}
        </div>
        {!hasDirect ? <p className="mt-8 max-w-2xl rounded-2xl bg-soft p-6 text-muted">{p.noChannelsText}</p> : null}
        <h2 className="mt-14 text-2xl font-bold">{p.locationTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{p.locationText}</p>
      </section>
    </PageShell>
  );
}
