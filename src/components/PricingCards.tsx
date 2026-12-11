import Link from "next/link";
import { formatFcfa, packages } from "@/config/pricing";
import { getDict, type Locale } from "@/lib/i18n";

export function PricingCards({ locale, mode }: { locale: Locale; mode: "monthly" | "oneTime" }) {
  const d = getDict(locale);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map((p) => (
        <li key={p.id} className="nova-card flex flex-col p-6">
          <h3 className="text-lg font-semibold">{p.name[locale]}</h3>
          <p className="nova-grad mt-3 text-[26px] font-bold tracking-tight">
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
          <Link href={`/${locale}/quote`} className="btn-nova mt-6 !px-4 !py-2 text-center text-sm font-semibold">
            {d.common.requestQuote}
          </Link>
        </li>
      ))}
    </ul>
  );
}
