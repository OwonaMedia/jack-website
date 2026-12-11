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
    <ul className="mt-4 space-y-2 text-sm">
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
      <section className="hero-glow bg-soft">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h1 className="animate-rise max-w-3xl text-5xl font-black tracking-tight sm:text-6xl">{content.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{content.intro}</p>
          <div className="mt-8">
            <Link
              href={`/${locale}/quote`}
              className="inline-flex rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-7 py-3.5 font-semibold text-white shadow-[0_12px_38px_-10px_rgba(99,102,241,0.9)] transition hover:opacity-90"
            >
              {d.common.requestQuote}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
            <h2 className="text-xl font-semibold">{s.whatTitle}</h2>
            <CheckList items={content.what} />
          </article>
          <article className="glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
            <h2 className="text-xl font-semibold">{s.benefitsTitle}</h2>
            <CheckList items={content.benefits} />
          </article>
        </div>

        <h2 className="mt-14 text-2xl font-bold">{s.examplesTitle}</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {content.examples.map((ex) => (
            <li key={ex} className="glass rounded-2xl p-6 text-sm text-muted">{ex}</li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-bold">{s.processTitle}</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {d.process.steps.map((step, i) => (
            <li key={step.title} className="glass rounded-2xl p-6 transition duration-300 hover:border-brand/50">
              <span className="text-sm font-bold text-brand">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-2xl text-muted">{s.pricingNote}</p>
        <p className="mt-4">
          <Link href={`/${locale}/pricing`} className="font-semibold text-brand hover:underline">
            {d.hero.ctaSecondary} →
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
