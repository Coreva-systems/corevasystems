"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { translator } from "@/lib/translator";
import { HEADER_PAGES, PAGES } from "@/content/navigation";
import LinkPending from "@/components/site/LinkPending";
import Logo from "@/components/site/Logo";
import { color } from "@/components/site/styles";

const CLOSE_MS = 160;

// On the same page a plain link is enough, and it tells the page to switch.
function MenuLink({ samePage, ...props }) {
  return samePage ? <a {...props} /> : <Link prefetch={false} {...props} />;
}

// `menus` holds what each page with a menu lists: { services: [{ id, title,
// text }], ... }. A menu opens with the mouse, or with the small button.
export default function Header({ lang, menus }) {
  const L = translator(lang);
  const pathname = usePathname();
  const [open, setOpen] = useState(null);
  const closing = useRef(null);
  const root = useRef(null);
  const other = lang === "es" ? "en" : "es";
  const isActive = (path) =>
    pathname === `/${lang}${path}` || pathname.startsWith(`/${lang}${path}/`);

  const show = (key) => {
    clearTimeout(closing.current);
    setOpen(menus[key] ? key : null);
  };
  const close = () => {
    clearTimeout(closing.current);
    setOpen(null);
  };
  // A short wait, so the mouse can cross from the name to its menu.
  const closeSoon = ({ pointerType }) => {
    if (pointerType !== "mouse") return;
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setOpen(null), CLOSE_MS);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = ({ key }) => {
      if (key !== "Escape") return;
      setOpen(null);
      root.current.querySelector(`[aria-controls="menu-${open}"]`)?.focus();
    };
    const onOutside = ({ target }) => {
      if (!root.current.contains(target)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closing.current), []);

  return (
    <header
      ref={root}
      className="site-header"
      onPointerLeave={closeSoon}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !root.current.contains(relatedTarget)) close();
      }}
    >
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
            const isOpen = open === key;
            return (
              <div
                key={key}
                className="site-nav-item"
                onPointerEnter={({ pointerType }) => {
                  if (pointerType === "mouse") show(key);
                }}
              >
                <Link
                  href={`/${lang}${path}`}
                  aria-current={active ? "page" : undefined}
                  onClick={close}
                  style={{
                    borderBottomColor:
                      active || isOpen ? color.violet : "transparent",
                  }}
                >
                  {L(...name)}
                  <LinkPending />
                </Link>
                {menus[key] && (
                  <>
                    <button
                      type="button"
                      className="menu-toggle"
                      aria-expanded={isOpen}
                      aria-controls={`menu-${key}`}
                      aria-label={L(
                        `Ver el menú de ${name[0]}`,
                        `Show the ${name[1]} menu`
                      )}
                      onClick={() => (isOpen ? close() : show(key))}
                    >
                      <svg
                        aria-hidden="true"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M2 4l4 4 4-4" />
                      </svg>
                    </button>
                    <div id={`menu-${key}`} hidden={!isOpen} className="menu">
                      <ul>
                        {menus[key].map(({ id, title, text }) => (
                          <li key={id}>
                            <MenuLink
                              href={`/${lang}${path}#${id}`}
                              samePage={active}
                              onClick={close}
                            >
                              <strong>{title}</strong>
                              <span>{text}</span>
                            </MenuLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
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
