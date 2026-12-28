"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { translator } from "@/lib/translator";
import { HEADER_PAGES, PAGES } from "@/content/navigation";
import LinkPending from "@/components/site/LinkPending";
import Logo from "@/components/site/Logo";
import { color } from "@/components/site/styles";

export default function Header({ lang }) {
  const L = translator(lang);
  const pathname = usePathname();
  const other = lang === "es" ? "en" : "es";
  const isActive = (path) =>
    pathname === `/${lang}${path}` || pathname.startsWith(`/${lang}${path}/`);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href={`/${lang}`} className="site-brand">
          <Logo />
          Coreva Systems
          <LinkPending />
        </Link>
        <nav className="site-nav" aria-label={L("Principal", "Main")}>
          {HEADER_PAGES.map((key) => {
            const { path, name } = PAGES[key];
            const active = isActive(path);
            return (
              <Link
                key={key}
                href={`/${lang}${path}`}
                aria-current={active ? "page" : undefined}
                style={{
                  borderBottomColor: active ? color.violet : "transparent",
                }}
              >
                {L(...name)}
                <LinkPending />
              </Link>
            );
          })}
        </nav>
        <Link
          className="site-language"
          href={pathname.replace(/^\/(en|es)(?=\/|$)/, `/${other}`)}
          lang={other}
        >
          {L("English", "Español")}
          <LinkPending />
        </Link>
        <Link className="site-contact" href={`/${lang}/contact`}>
          {L(...PAGES.contact.name)}
          <LinkPending />
        </Link>
      </div>
    </header>
  );
}
