import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { getDict, type Locale } from "@/lib/i18n";

export type ServiceDetailContent = {
  title: string;
  intro: string;
  what: string[];
  benefits: string[];
  examples: string[];
};

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-[15px]">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-brand">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServicePage({ locale, path, content }: { locale: Locale; path: string; content: ServiceDetailContent }) {
  const d = getDict(locale);
  const s = d.serviceDetail;
  return (
    <PageShell locale={locale} path={path}>
      <section className="overflow-hidden px-6 pb-10 pt-[72px]">
        <div className="mx-auto max-w-[1100px]" data-scroll="fly-up">
          <h1 className="max-w-3xl text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.03em]">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[clamp(17px,2.2vw,22px)] leading-relaxed text-muted">{content.intro}</p>
          <div className="mt-9">
            <Link href={`/${locale}/quote`} className="btn-nova">
              {d.common.requestQuote}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14">
        <div className="grid gap-[22px] md:grid-cols-2">
          <article className="nova-card p-[34px]" data-scroll="fly-l">
            <h2 className="text-[22px] font-bold tracking-[-0.02em]">{s.whatTitle}</h2>
            <CheckList items={content.what} />
          </article>
          <article className="nova-card p-[34px]" data-scroll="fly-r">
            <h2 className="text-[22px] font-bold tracking-[-0.02em]">{s.benefitsTitle}</h2>
            <CheckList items={content.benefits} />
          </article>
        </div>

        <h2 className="mt-16 text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em]" data-scroll="fly-l">
          {s.examplesTitle}
        </h2>
        <ul className="mt-7 grid gap-[18px] md:grid-cols-3">
          {content.examples.map((ex, i) => (
            <li key={ex} className="rounded-[22px] border border-line bg-panel p-[26px] text-[15px] leading-[1.55] text-muted" data-scroll={i === 0 ? "fly-l" : i === 1 ? "fly-up" : "fly-r"}>
              {ex}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em]" data-scroll="fly-l">
          {s.processTitle}
        </h2>
        <ol className="mt-7 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {d.process.steps.map((step, i) => (
            <li key={step.title} className="rounded-[22px] border border-line bg-panel p-[26px]" data-scroll="fly-up">
              <span className="nova-grad text-3xl font-extrabold">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.55] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-12 max-w-2xl text-muted" data-scroll="fly-up">{s.pricingNote}</p>
        <p className="mt-4" data-scroll="fly-up">
          <Link href={`/${locale}/pricing`} className="text-[17px] text-brand hover:underline">
            {d.hero.ctaSecondary} &gt;
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
