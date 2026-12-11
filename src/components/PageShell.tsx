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

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href={`/${locale}`} className="text-lg font-bold tracking-tight text-ink">
            JACK<span className="text-brand"> Digital</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-4 text-sm font-medium sm:gap-6">
            <Link href={`/${locale}`} className="text-muted hover:text-ink">
              {d.nav.home}
            </Link>
            <Link href={`/${locale}/pricing`} className="text-muted hover:text-ink">
              {d.nav.pricing}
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

      <footer className="border-t border-line bg-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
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
      </footer>

      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-40 rounded-full bg-[#128c4a] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#0f7a40]"
        >
          {d.common.whatsapp}
        </a>
      ) : null}
    </>
  );
}
