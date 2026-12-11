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
      <section className="border-b-2 border-ink bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-pop text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
            <h2 className="text-xl font-semibold">{p.quoteCardTitle}</h2>
            <p className="mt-2 text-muted">{p.quoteCardText}</p>
            <Link href={`/${locale}/quote`} className="mt-4 inline-flex btn-push inline-flex rounded-full border-2 border-ink bg-brand px-5 py-2.5 font-bold text-white shadow-hard-sm">
              {d.common.requestQuote}
            </Link>
          </article>
          {wa ? (
            <article className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
              <h2 className="text-xl font-semibold">{p.whatsappCardTitle}</h2>
              <p className="mt-2 text-muted">{p.whatsappCardText}</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex btn-push rounded-full border-2 border-ink bg-[#128c4a] px-5 py-2.5 font-bold text-white shadow-hard-sm hover:bg-[#0f7a40]">
                {d.common.whatsapp}
              </a>
            </article>
          ) : null}
          {siteConfig.contactEmail ? (
            <article className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
              <h2 className="text-xl font-semibold">{p.emailCardTitle}</h2>
              <p className="mt-2 text-muted">{p.emailCardText}</p>
              <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex font-semibold text-brand hover:underline">
                {siteConfig.contactEmail}
              </a>
            </article>
          ) : null}
        </div>
        {!hasDirect ? <p className="mt-8 max-w-2xl rounded-3xl border-2 border-ink bg-soft p-6 font-medium text-ink shadow-hard-sm">{p.noChannelsText}</p> : null}
        <h2 className="mt-14 text-2xl font-bold">{p.locationTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{p.locationText}</p>
      </section>
    </PageShell>
  );
}
