import Link from "next/link";
import { getDict, otherLocale, type Locale } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/config/site";

export function PageShell({
  locale,
  path,
  children,
}: {
  locale: Locale;
  /** Path after the locale, e.g. "" or "/pricing". Used by the language switcher. */
  path: string;
  children: React.ReactNode;
}) {
  const d = getDict(locale);
  const other = otherLocale(locale);
  const wa = whatsappLink(d.common.whatsappMessage);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        {d.common.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b-2 border-ink bg-[#fffaf2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href={`/${locale}`} className="text-2xl font-black uppercase tracking-tight text-ink">
            JACK<span className="text-brand"> Digital</span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-3 text-sm font-medium sm:gap-5">
            <Link href={`/${locale}/services`} className="hidden text-muted hover:text-ink sm:inline">
              {d.nav.services}
            </Link>
            <Link href={`/${locale}/pricing`} className="text-muted hover:text-ink">
              {d.nav.pricing}
            </Link>
            <Link href={`/${locale}/about`} className="hidden text-muted hover:text-ink md:inline">
              {d.nav.about}
            </Link>
            <Link href={`/${locale}/contact`} className="hidden text-muted hover:text-ink sm:inline">
              {d.nav.contact}
            </Link>
            <Link
              href={`/${locale}/quote`}
              className="btn-push rounded-full border-2 border-ink bg-brand px-4 py-2 font-bold text-white shadow-hard-sm"
            >
              {d.common.requestQuote}
            </Link>
            <Link
              href={`/${other}${path}`}
              hrefLang={other}
              lang={other}
              aria-label={d.common.switchLabel}
              className="rounded-full border border-line px-3 py-1 text-ink hover:border-brand hover:text-brand"
            >
              {d.common.switchTo}
            </Link>
          </nav>
        </div>
      </header>

      <main id="content">{children}</main>

      <footer className="border-t-2 border-ink bg-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
            <Link href={`/${locale}/services`} className="hover:text-ink">{d.nav.services}</Link>
            <Link href={`/${locale}/pricing`} className="hover:text-ink">{d.nav.pricing}</Link>
            <Link href={`/${locale}/about`} className="hover:text-ink">{d.nav.about}</Link>
            <Link href={`/${locale}/faq`} className="hover:text-ink">{d.nav.faq}</Link>
            <Link href={`/${locale}/contact`} className="hover:text-ink">{d.nav.contact}</Link>
            <Link href={`/${locale}/privacy`} className="hover:text-ink">{d.footer.privacy}</Link>
            <Link href={`/${locale}/terms`} className="hover:text-ink">{d.footer.terms}</Link>
          </nav>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>{d.footer.tagline}</p>
            <p>
              {siteConfig.contactEmail ? (
                <a href={`mailto:${siteConfig.contactEmail}`} className="mr-4 text-brand hover:underline">
                  {siteConfig.contactEmail}
                </a>
              ) : null}
              © {new Date().getFullYear()} {siteConfig.name}. {d.footer.rights}
            </p>
          </div>
        </div>
      </footer>

      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-40 btn-push rounded-full border-2 border-ink bg-[#128c4a] px-5 py-3 text-sm font-bold text-white shadow-hard-sm hover:bg-[#0f7a40]"
        >
          {d.common.whatsapp}
        </a>
      ) : null}
    </>
  );
}
