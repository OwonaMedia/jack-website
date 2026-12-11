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
      <section className="overflow-hidden px-6 pb-6 pt-[72px]">
        <div className="mx-auto max-w-[1100px]" data-scroll="fly-up">
          <h1 className="text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-[clamp(17px,2.2vw,22px)] leading-relaxed text-muted">{p.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1100px] px-6 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="nova-card p-[30px]">
            <h2 className="text-xl font-semibold">{p.quoteCardTitle}</h2>
            <p className="mt-2 text-muted">{p.quoteCardText}</p>
            <Link href={`/${locale}/quote`} className="btn-nova mt-4 !px-5 !py-2 text-sm font-semibold">
              {d.common.requestQuote}
            </Link>
          </article>
          {wa ? (
            <article className="nova-card p-[30px]">
              <h2 className="text-xl font-semibold">{p.whatsappCardTitle}</h2>
              <p className="mt-2 text-muted">{p.whatsappCardText}</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg bg-[#128c4a] px-5 py-2 font-semibold text-white hover:bg-[#0f7a40]">
                {d.common.whatsapp}
              </a>
            </article>
          ) : null}
          {siteConfig.contactEmail ? (
            <article className="nova-card p-[30px]">
              <h2 className="text-xl font-semibold">{p.emailCardTitle}</h2>
              <p className="mt-2 text-muted">{p.emailCardText}</p>
              <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex font-semibold text-brand hover:underline">
                {siteConfig.contactEmail}
              </a>
            </article>
          ) : null}
        </div>
        {!hasDirect ? <p className="mt-8 max-w-2xl rounded-[28px] bg-bg2 border border-line p-[30px] text-muted">{p.noChannelsText}</p> : null}
        <h2 className="mt-14 text-2xl font-bold">{p.locationTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{p.locationText}</p>
      </section>
    </PageShell>
  );
}
