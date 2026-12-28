"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { translator } from "@/lib/translator";
import { OFFER_PAGES, PAGES } from "@/content/navigation";
import LinkPending from "@/components/site/LinkPending";
import { color } from "@/components/site/styles";

const TABS = [
  { page: "home", icon: "M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6" },
  { page: "services", icon: "M4 5h16M4 12h16M4 19h16", also: OFFER_PAGES },
  {
    page: "projects",
    icon: "M3 9l2-5h14l2 5M4 9v11h16V9M4 9h16M9 20v-6h6v6",
  },
  {
    page: "academy",
    icon: "M2 9l10-5 10 5-10 5zM6 11.500V17c4 3 8 3 12 0v-5.500",
  },
  {
    page: "company",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 4-7 8-7s8 2 8 7",
  },
];

// The phone menu: fixed at the bottom, like in an app. Hidden on wide screens.
export default function TabBar({ lang }) {
  const L = translator(lang);
  const pathname = usePathname();
  const section = pathname.split("/")[2] || "";

  return (
    <nav className="tab-bar" aria-label={L("Menú de la app", "App menu")}>
      {TABS.map(({ page, icon, also = [page] }) => {
        const { path, name } = PAGES[page];
        const active = also.some(
          (key) => PAGES[key].path === (section && `/${section}`)
        );
        return (
          <Link
            key={page}
            href={`/${lang}${path}`}
            aria-current={active ? "page" : undefined}
            style={{ color: active ? color.violet : "#55526B" }}
          >
            <svg
              aria-hidden="true"
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon} />
            </svg>
            {L(...name)}
            <LinkPending />
          </Link>
        );
      })}
    </nav>
  );
}
