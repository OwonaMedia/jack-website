import Link from "next/link";
import { Cinema } from "@/components/Cinema";
import { getDict, otherLocale, type Locale } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/config/site";

const NOSCRIPT_CSS = `
[data-scroll]{opacity:1!important;transform:none!important}
.swap-line,.zoom-title,.zoom-sub{opacity:1!important;transform:none!important;position:static!important}
.words-p .w{opacity:1!important}
.cinema-sticky{position:static!important;height:auto!important;padding-top:96px;padding-bottom:96px}
[data-hero],[data-swap],[data-zoom],[data-words]{height:auto!important}
`;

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
      <noscript>
        <style>{NOSCRIPT_CSS}</style>
      </noscript>
      <Cinema />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-[110] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow"
      >
        {d.common.skipToContent}
      </a>

      <header id="nova-nav" className="nova-nav">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-center gap-5 px-4 text-xs text-[#e8e8ed] sm:gap-[34px]">
          <Link href={`/${locale}`} className="text-base font-semibold text-white">
            JACK<span className="text-muted"> Digital</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-5 sm:gap-[34px]">
            <Link href={`/${locale}/services`} className="hidden opacity-85 transition-opacity hover:opacity-100 sm:inline">
              {d.nav.services}
            </Link>
            <Link href={`/${locale}/pricing`} className="opacity-85 transition-opacity hover:opacity-100">
              {d.nav.pricing}
            </Link>
            <Link href={`/${locale}/about`} className="hidden opacity-85 transition-opacity hover:opacity-100 md:inline">
              {d.nav.about}
            </Link>
            <Link href={`/${locale}/contact`} className="hidden opacity-85 transition-opacity hover:opacity-100 sm:inline">
              {d.nav.contact}
            </Link>
            <Link href={`/${locale}/quote`} className="font-medium text-brand opacity-100 hover:underline">
              {d.common.requestQuote}
            </Link>
            <Link
              href={`/${other}${path}`}
              hrefLang={other}
              lang={other}
              aria-label={d.common.switchLabel}
              className="opacity-85 transition-opacity hover:opacity-100"
            >
              {d.common.switchTo}
            </Link>
          </nav>
        </div>
      </header>

      <main id="content" className="pt-12">
        {children}
      </main>

      <footer className="border-t border-[#2a2a2e] px-6 pb-[60px] pt-11 text-[13px] text-muted">
        <div className="mx-auto flex max-w-[1100px] flex-wrap justify-between gap-x-10 gap-y-3">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {d.footer.tagline}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={`/${locale}/services`} className="hover:text-white">{d.nav.services}</Link>
            <Link href={`/${locale}/pricing`} className="hover:text-white">{d.nav.pricing}</Link>
            <Link href={`/${locale}/about`} className="hover:text-white">{d.nav.about}</Link>
            <Link href={`/${locale}/faq`} className="hover:text-white">{d.nav.faq}</Link>
            <Link href={`/${locale}/contact`} className="hover:text-white">{d.nav.contact}</Link>
            <Link href={`/${locale}/privacy`} className="hover:text-white">{d.footer.privacy}</Link>
            <Link href={`/${locale}/terms`} className="hover:text-white">{d.footer.terms}</Link>
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-white">
                {siteConfig.contactEmail}
              </a>
            ) : null}
          </nav>
        </div>
        <p className="mx-auto mt-4 max-w-[1100px]">
          {d.footer.builtBy}{" "}
          <a href="https://owona.de" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Owona Media
          </a>
        </p>
      </footer>

      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-[90] rounded-full bg-[#128c4a] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
        >
          {d.common.whatsapp}
        </a>
      ) : null}
    </>
  );
}
