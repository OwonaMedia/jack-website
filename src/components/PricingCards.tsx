import Link from "next/link";
import { formatFcfa, packages } from "@/config/pricing";
import { getDict, type Locale } from "@/lib/i18n";

export function PricingCards({ locale, mode }: { locale: Locale; mode: "monthly" | "oneTime" }) {
  const d = getDict(locale);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map((p) => {
        const featured = p.id === "business";
        return (
        <li
          key={p.id}
          className={`relative flex flex-col rounded-2xl p-6 transition duration-300 ${
            featured
              ? "bg-surface shadow-[0_0_0_1.5px_rgba(167,139,250,0.75),0_28px_70px_-24px_rgba(124,58,237,0.65)] lg:-translate-y-2"
              : "glass hover:border-brand/50 hover:shadow-[0_0_44px_-10px_rgba(99,102,241,0.45)]"
          }`}
        >
          {featured ? (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#a855f7]"
            />
          ) : null}
          <h3 className="text-lg font-semibold">{p.name[locale]}</h3>
          <p className={`mt-3 text-3xl font-extrabold ${featured ? "grad-text" : "text-brand"}`}>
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
            className={`mt-6 inline-flex justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              featured
                ? "bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] text-white shadow-[0_10px_30px_-8px_rgba(99,102,241,0.9)] hover:opacity-90"
                : "border border-brand text-brand hover:bg-brand hover:text-white"
            }`}
          >
            {d.common.requestQuote}
          </Link>
        </li>
        );
      })}
    </ul>
  );
}
