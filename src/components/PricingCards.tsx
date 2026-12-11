import Link from "next/link";
import { formatFcfa, packages } from "@/config/pricing";
import { getDict, type Locale } from "@/lib/i18n";

export function PricingCards({ locale, mode }: { locale: Locale; mode: "monthly" | "oneTime" }) {
  const d = getDict(locale);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map((p) => (
        <li key={p.id} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">{p.name[locale]}</h3>
          <p className="mt-3 text-2xl font-bold text-brand">
            {formatFcfa(mode === "monthly" ? p.monthly : p.oneTime, locale)}
          </p>
          <p className="text-sm text-muted">
            {mode === "monthly" ? d.common.perMonth : d.common.oneTimeLabel}
          </p>
          <ul className="mt-4 flex-1 space-y-2 text-sm text-muted">
            {p.features[locale].map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="text-brand">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/${locale}/quote`}
            className="mt-6 inline-flex justify-center rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-white"
          >
            {d.common.requestQuote}
          </Link>
        </li>
      ))}
    </ul>
  );
}
