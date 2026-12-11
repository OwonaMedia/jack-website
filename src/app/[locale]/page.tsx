import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { formatFcfa, packages } from "@/config/pricing";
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

const h2Cls = "text-[clamp(34px,5vw,60px)] font-bold leading-[1.08] tracking-[-0.03em]";
const leadCls = "mt-4 text-[clamp(17px,2vw,21px)] leading-relaxed text-muted";
const diagCycle = ["diag-bl", "diag-br", "diag-tl", "diag-tr"] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const c = d.cinema;
  const wa = whatsappLink(d.common.whatsappMessage);
  const numFmt = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US");

  const services = [
    { key: "websites", href: "websites", word: c.megaWords[0], ...d.servicesPage.cards.websites },
    { key: "automation", href: "business-automation", word: c.megaWords[1], ...d.servicesPage.cards.automation },
    { key: "ai", href: "ai-solutions", word: c.megaWords[2], ...d.servicesPage.cards.ai },
  ];
  const grads = [
    "linear-gradient(135deg,#f56300,#ff2d92)",
    "linear-gradient(135deg,#7d7aff,#2997ff)",
    "linear-gradient(135deg,#30d158,#64d2ff)",
  ];

  return (
    <PageShell locale={locale} path="">
      {/* ===== HERO (sticky, 180vh) ===== */}
      <header data-hero className="relative" style={{ height: "180vh" }}>
        <div className="cinema-sticky flex flex-col items-center justify-center px-6 text-center">
          <h1
            data-hero-fade
            className="z-[2] text-[clamp(44px,8vw,96px)] font-bold leading-[1.02] tracking-[-0.03em] will-change-transform"
          >
            {d.hero.lines[0]}
            <br />
            <span className="nova-grad">{d.hero.lines[3]}</span>
          </h1>
          <p data-hero-fade className="z-[2] mt-[14px] max-w-2xl text-[clamp(17px,2.4vw,24px)] text-muted will-change-transform">
            {d.hero.subtitle}
          </p>
          <div
            data-hero-visual
            aria-hidden="true"
            className="hero-visual z-[1] mt-[4vh] w-[min(78vw,560px)] rounded-[28px] p-[3px] shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="rounded-[25px] bg-black/85 px-6 py-5 text-left">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <p className="mt-4 text-lg font-semibold tracking-tight">
                {d.hero.lines[1]} {d.hero.lines[2]}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => (
                  <span key={s.key} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {s.title}
                  </span>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-2 w-3/4 rounded bg-white/15" />
                <div className="h-2 w-1/2 rounded bg-white/10" />
              </div>
            </div>
          </div>
          <div data-hero-fade className="z-[2] mt-[26px] flex flex-wrap items-center justify-center gap-3 will-change-transform">
            <Link href={`/${locale}/quote`} className="btn-nova">
              {d.hero.ctaPrimary}
            </Link>
            <Link href={`/${locale}/pricing`} className="btn-ghost">
              {d.hero.ctaSecondary}
            </Link>
          </div>
          <div className="scroll-hint absolute bottom-[26px] left-1/2 text-xs uppercase tracking-[0.14em] text-muted">
            {d.common.scrollHint}
          </div>
        </div>
      </header>

      {/* ===== SWAP LINES (320vh) ===== */}
      <section data-swap className="relative" style={{ height: "320vh" }}>
        <div className="cinema-sticky flex items-center justify-center">
          <div className="relative w-[min(90vw,900px)] text-center">
            {c.swapLines.map((line) => (
              <p
                key={line.accent}
                data-swap-line
                className="swap-line absolute inset-0 flex items-center justify-center text-[clamp(30px,5.4vw,64px)] font-bold leading-[1.12] tracking-[-0.025em]"
              >
                <span>
                  {line.lead}
                  <b className="nova-grad-warm font-bold">{line.accent}</b>
                </span>
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ZOOM TEXT (260vh) ===== */}
      <section data-zoom className="relative" style={{ height: "260vh" }}>
        <div className="cinema-sticky flex flex-col items-center justify-center px-6 text-center">
          <h2 data-zoom-title className="zoom-title text-[clamp(52px,11vw,140px)] font-bold leading-none tracking-[-0.035em]">
            {c.zoom.line1}
            <br />
            <span className="nova-grad">{c.zoom.grad}</span>
          </h2>
          <p data-zoom-sub className="zoom-sub mt-[22px] max-w-2xl text-[clamp(17px,2.4vw,24px)] text-muted">
            {c.zoom.sub}
          </p>
        </div>
      </section>

      {/* ===== WORDS (340vh) ===== */}
      <section data-words className="relative" style={{ height: "340vh" }}>
        <div className="cinema-sticky flex items-center justify-center px-6">
          <p className="words-p max-w-[920px] text-center text-[clamp(24px,4vw,46px)] font-semibold leading-[1.35] tracking-[-0.015em]">
            {c.manifest.split(/\s+/).map((w, i) => (
              <span key={i} className="w">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ===== CINEMA MEGA: services as giant lines ===== */}
      <section className="overflow-hidden px-6 py-[70px]">
        <div className="mx-auto mb-[10px] max-w-[1200px]">
          <p className="kicker" data-scroll="fly-down">{c.megaKicker}</p>
          <h2 className={h2Cls} data-scroll="fly-r">
            {c.megaTitle}
          </h2>
        </div>
        <div className="mx-auto max-w-[1280px]">
          <div className="flex min-h-[36vh] items-center justify-start overflow-visible">
            <div className="mega" data-scroll="fly-l">{c.megaWords[0]}</div>
          </div>
          <div className="flex min-h-[36vh] items-center justify-end overflow-visible">
            <div className="mega stroke" data-scroll="fly-r">{c.megaWords[1]}</div>
          </div>
          <div className="flex min-h-[36vh] items-center justify-start overflow-visible">
            <div className="mega small text-brand" data-scroll="diag-bl">{c.megaWords[2]}</div>
          </div>
          <div className="flex min-h-[36vh] items-center justify-center overflow-visible text-center">
            <div className="mega" data-scroll="pop">
              <span className="nova-grad">JACK.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SPOTLIGHTS: the three services, no images ===== */}
      {services.map((s, i) => (
        <div
          key={s.key}
          className={`mx-auto grid max-w-[1200px] items-center gap-14 overflow-hidden px-6 py-[100px] md:grid-cols-2 ${i % 2 ? "md:[direction:rtl]" : ""}`}
        >
          <div
            data-scroll={i % 2 ? "roll-r" : "fly-l"}
            aria-hidden="true"
            className="flex aspect-[4/3] items-center justify-center rounded-[28px] p-[3px] md:[direction:ltr]"
            style={{ background: grads[i] }}
          >
            <div className="flex h-full w-full items-center justify-center rounded-[25px] bg-black/80 px-6 text-center">
              <span className="text-[clamp(34px,5vw,64px)] font-extrabold tracking-[-0.03em]">{s.word}</span>
            </div>
          </div>
          <div data-scroll={i % 2 ? "fly-l" : "fly-r"} className="md:[direction:ltr]">
            <span className="inline-block rounded-full bg-white px-[14px] py-[7px] text-xs font-bold uppercase tracking-[0.14em] text-black">
              {c.spotlightTag} · {s.title}
            </span>
            <h3 className="mt-[18px] text-[clamp(38px,5.4vw,70px)] font-bold leading-[1.02] tracking-[-0.032em]">
              <span className="nova-grad-warm">{s.title}</span>
            </h3>
            <p className="mt-4 max-w-[480px] text-[clamp(16px,2vw,20px)] leading-[1.55] text-muted">{s.text}</p>
            <Link href={`/${locale}/services/${s.href}`} className="mt-[10px] inline-block text-[17px] text-brand hover:underline">
              {d.servicesPage.learnMore} &gt;
            </Link>
          </div>
        </div>
      ))}

      {/* ===== BENEFITS (trio cards) ===== */}
      <section className="px-6 py-[60px]">
        <div className="mx-auto max-w-[1200px]">
          <p className="kicker" data-scroll="fly-down">{d.areas.title}</p>
          <h2 className={h2Cls} data-scroll="fly-l">{d.benefits.title}</h2>
          <div className="mt-14 grid gap-[18px] md:grid-cols-3">
            {d.benefits.items.map((b, i) => (
              <article key={b.title} className="rounded-[22px] border border-line bg-panel p-[30px_26px]" data-scroll={diagCycle[i % 4]}>
                <h3 className="text-[22px] font-bold tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-muted">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SPEC ROWS: the four packages ===== */}
      <section className="mx-auto max-w-[1000px] overflow-hidden px-6 py-[90px]">
        <p className="kicker" data-scroll="fly-up">{c.specsKicker}</p>
        <h2 className={`${h2Cls} mb-[34px]`} data-scroll="fly-l">{c.specsTitle}</h2>
        <div>
          {packages.map((p, i) => (
            <div
              key={p.id}
              data-scroll={diagCycle[i % 4]}
              className="flex items-baseline justify-between gap-5 border-t border-[#26262b] px-[6px] py-7 last:border-b"
            >
              <b className="text-[clamp(26px,3.8vw,44px)] leading-[1.05] tracking-[-0.025em]">{p.name[locale]}</b>
              <span className="max-w-[320px] text-right text-[clamp(14px,1.8vw,17px)] text-muted">
                {formatFcfa(p.oneTime, locale)} {d.common.oneTimeLabel}
                <br />
                {formatFcfa(p.monthly, locale)} {d.common.perMonth}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-muted" data-scroll="fly-up">{c.specsNote}</p>
        <p className="mt-4" data-scroll="fly-up">
          <Link href={`/${locale}/pricing`} className="text-[17px] text-brand hover:underline">
            {d.hero.ctaSecondary} &gt;
          </Link>
        </p>
      </section>

      {/* ===== STATS (count-up, real JACK numbers only) ===== */}
      <section className="bg-bg2 px-6 py-[120px]">
        <div className="mx-auto max-w-[1100px]">
          <p className="kicker" data-scroll="fly-down">{c.statsKicker}</p>
          <h2 className={h2Cls} data-scroll="pop">{c.statsTitle}</h2>
          <div className="mt-[60px] grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
            {c.stats.map((s, i) => (
              <div key={s.label} data-scroll={i % 2 ? "fly-up" : "fly-l"}>
                <div className="text-[clamp(40px,6vw,64px)] font-bold tracking-[-0.03em]">
                  <span data-count={s.value}>{numFmt.format(s.value)}</span>
                </div>
                <div className="mt-[6px] text-[15px] text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MODELS (duo) + COMPARE (spec rows) ===== */}
      <section className="mx-auto max-w-[1100px] overflow-hidden px-6 py-[100px]">
        <p className="kicker" data-scroll="fly-down">{d.models.title}</p>
        <h2 className={h2Cls} data-scroll="fly-l">{d.compare.title}</h2>
        <p className={leadCls} data-scroll="fly-r">{d.models.intro}</p>
        <div className="mt-12 grid gap-[22px] md:grid-cols-2">
          {[d.models.subscription, d.models.oneTime].map((m, i) => (
            <article key={m.title} className="nova-card p-[38px_34px]" data-scroll={i ? "fly-r" : "fly-l"}>
              <h3 className="text-[clamp(28px,3.4vw,40px)] font-bold tracking-[-0.025em]">{m.title}</h3>
              <p className="mt-[10px] leading-[1.55] text-muted">{m.text}</p>
              <ul className="mt-5 space-y-2 text-[15px]">
                {m.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden="true" className="text-brand">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-14">
          {d.compare.rows.map((r, i) => (
            <div
              key={r.label}
              data-scroll={diagCycle[i % 4]}
              className="flex items-baseline justify-between gap-5 border-t border-[#26262b] px-[6px] py-6 last:border-b"
            >
              <b className="text-[clamp(20px,2.6vw,30px)] tracking-[-0.02em]">{r.label}</b>
              <span className="text-right text-muted">
                {d.compare.headSub}: {r.sub} · {d.compare.headOnce}: {r.once}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="px-6 py-[60px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={h2Cls} data-scroll="fly-l">{d.process.title}</h2>
          <div className="mt-12 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {d.process.steps.map((s, i) => (
              <article key={s.title} className="rounded-[22px] border border-line bg-panel p-[30px_26px]" data-scroll={diagCycle[(i + 1) % 4]}>
                <span className="nova-grad text-[clamp(34px,4vw,52px)] font-extrabold">{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-muted">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ (short) ===== */}
      <section className="mx-auto max-w-3xl px-6 py-[100px]">
        <h2 className={h2Cls} data-scroll="fly-up">{d.faq.title}</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {d.faq.items.map((f) => (
            <details key={f.q} className="py-5">
              <summary className="cursor-pointer list-none text-lg font-medium">{f.q}</summary>
              <p className="mt-2 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ===== STATEMENT ===== */}
      <div className="mx-auto max-w-[1200px] overflow-hidden px-6 py-[110px] text-center">
        <h2 data-scroll="pop" className="text-[clamp(48px,8.5vw,118px)] font-bold leading-[0.96] tracking-[-0.04em]">
          {c.statement.line1}
          <br />
          <span className="nova-grad-cool">{c.statement.grad}</span>
        </h2>
        <p data-scroll="fly-up" className="mx-auto mt-[22px] max-w-[620px] text-[clamp(17px,2.2vw,22px)] text-muted">
          {c.statement.text}
        </p>
      </div>

      {/* ===== FINALE ===== */}
      <div className="overflow-hidden px-6 pb-[170px] pt-[150px] text-center">
        <h2 data-scroll="fly-up" className="text-[clamp(60px,11vw,140px)] font-bold leading-[0.93] tracking-[-0.045em]">
          JACK.
          <br />
          <span className="nova-grad">{d.hero.lines[3]}</span>
        </h2>
        <p data-scroll="fly-up" className="mt-5 text-[clamp(20px,3vw,32px)] font-semibold">
          {d.cta.title}
        </p>
        <p data-scroll="fly-up" className="mx-auto mt-3 max-w-xl text-[clamp(17px,2.2vw,22px)] text-muted">
          {d.cta.text}
        </p>
        <div data-scroll="pop" className="mt-[34px] flex flex-wrap items-center justify-center gap-3">
          <Link href={`/${locale}/quote`} className="btn-nova !px-9 !py-[15px] !text-lg">
            {d.common.requestQuote}
          </Link>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {d.common.whatsapp}
            </a>
          ) : null}
          {siteConfig.contactEmail ? (
            <a href={`mailto:${siteConfig.contactEmail}`} className="btn-ghost">
              {siteConfig.contactEmail}
            </a>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}
