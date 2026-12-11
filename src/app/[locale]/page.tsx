import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { PricingCards } from "@/components/PricingCards";
import { getDict, isLocale } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDict(locale);
  return {
    title: d.meta.siteTitle,
    description: d.meta.homeDescription,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", fr: "/fr", "x-default": "/en" } },
    openGraph: {
      title: d.meta.siteTitle,
      description: d.meta.homeDescription,
      url: `/${locale}`,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
  };
}

const primaryBtn =
  "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-7 py-3.5 font-semibold text-white shadow-[0_12px_38px_-10px_rgba(99,102,241,0.9)] transition duration-300 hover:opacity-90 hover:shadow-[0_16px_44px_-8px_rgba(139,92,246,0.8)]";
const secondaryBtn =
  "inline-flex items-center justify-center rounded-full border border-line bg-white/5 px-7 py-3.5 font-semibold text-ink backdrop-blur transition duration-300 hover:border-brand hover:text-brand";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const wa = whatsappLink(d.common.whatsappMessage);

  return (
    <PageShell locale={locale} path="">
      {/* Hero */}
      <section className="hero-glow bg-soft">
        <div className="animate-rise mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <h1 className="max-w-4xl text-5xl font-black leading-[1.04] tracking-tight sm:text-7xl">
            {d.hero.lines.map((line, i) => (
              <span key={line} className={`block ${i === 0 ? "" : "grad-text"}`}>
                {line}
              </span>
            ))}
          </h1>
          <p className="animate-rise-slow mt-6 max-w-2xl text-lg text-muted sm:text-xl">{d.hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/quote`} className={primaryBtn}>
              {d.hero.ctaPrimary}
            </Link>
            <Link href={`/${locale}/pricing`} className={secondaryBtn}>
              {d.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Two areas */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.areas.title}</h2>
        <p className="mt-3 max-w-2xl text-muted">{d.areas.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[d.areas.websites, d.areas.automation].map((area) => (
            <article key={area.title} className="glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
              <h3 className="text-xl font-semibold">{area.title}</h3>
              <p className="mt-2 text-muted">{area.text}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {area.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-brand">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.benefits.title}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {d.benefits.items.map((b) => (
              <li key={b.title} className="glass rounded-2xl p-6">
                <h3 className="font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing models */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.models.title}</h2>
        <p className="mt-3 max-w-2xl text-muted">{d.models.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[d.models.subscription, d.models.oneTime].map((m) => (
            <article key={m.title} className="glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
              <h3 className="text-xl font-semibold">{m.title}</h3>
              <p className="mt-2 text-muted">{m.text}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" className="text-brand">✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="mt-12 text-2xl font-bold">{d.compare.title}</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4">
                  <span className="sr-only">{d.compare.title}</span>
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">{d.compare.headSub}</th>
                <th scope="col" className="py-3 font-semibold">{d.compare.headOnce}</th>
              </tr>
            </thead>
            <tbody>
              {d.compare.rows.map((r) => (
                <tr key={r.label} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-medium">{r.label}</th>
                  <td className="py-3 pr-4 text-muted">{r.sub}</td>
                  <td className="py-3 text-muted">{r.once}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12">
          <PricingCards locale={locale} mode="monthly" />
          <p className="mt-6">
            <Link href={`/${locale}/pricing`} className="font-semibold text-brand hover:underline">
              {d.hero.ctaSecondary} →
            </Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.process.title}</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {d.process.steps.map((s, i) => (
              <li key={s.title} className="glass rounded-2xl p-6">
                <span className="text-sm font-bold text-brand">{i + 1}</span>
                <h3 className="mt-2 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.faq.title}</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {d.faq.items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section id="quote" className="bg-gradient-to-r from-[#1e3a8a] via-[#4338ca] to-[#6d28d9] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{d.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">{d.cta.text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-[#4338ca] shadow-lg transition hover:bg-soft"
              >
                {d.common.whatsapp}
              </a>
            ) : null}
            {siteConfig.contactEmail ? (
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                {siteConfig.contactEmail}
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
