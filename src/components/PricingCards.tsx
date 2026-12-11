import Link from "next/link";
import { formatFcfa, packages } from "@/config/pricing";
import { getDict, type Locale } from "@/lib/i18n";

export function PricingCards({ locale, mode }: { locale: Locale; mode: "monthly" | "oneTime" }) {
  const d = getDict(locale);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map((p) => {
        const featured = p.id === "business";
        return (
          <li
            key={p.id}
            className={`flex flex-col rounded-3xl border-2 border-ink p-6 shadow-hard transition duration-300 hover:-translate-y-1 ${
              featured ? "bg-brand text-white lg:-translate-y-2 lg:hover:-translate-y-3" : "bg-white"
            }`}
          >
            <h3 className="text-lg font-black uppercase">{p.name[locale]}</h3>
            <p className={`mt-3 text-3xl font-black ${featured ? "text-white" : "text-brand"}`}>
              {formatFcfa(mode === "monthly" ? p.monthly : p.oneTime, locale)}
            </p>
            <p className={`text-sm font-medium ${featured ? "text-white/85" : "text-muted"}`}>
              {mode === "monthly" ? d.common.perMonth : d.common.oneTimeLabel}
            </p>
            <ul className={`mt-4 flex-1 space-y-2 text-sm font-medium ${featured ? "text-white/90" : "text-muted"}`}>
              {p.features[locale].map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true" className={featured ? "text-white" : "text-brand"}>✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/${locale}/quote`}
              className={`btn-push mt-6 inline-flex justify-center rounded-full border-2 border-ink px-4 py-2.5 text-sm font-bold shadow-hard-sm ${
                featured ? "bg-white text-ink" : "bg-white text-ink hover:bg-ink hover:text-white"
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
