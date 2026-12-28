import Link from "next/link";
import { translator } from "@/lib/translator";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import LinkPending from "@/components/site/LinkPending";
import { color as palette } from "@/components/site/styles";

export function Button({
  href,
  background = palette.violet,
  color = "#FFFFFF",
  style,
  children,
}) {
  const props = {
    href,
    style: {
      display: "inline-flex",
      alignItems: "center",
      minHeight: "56px",
      padding: "0 26px",
      borderRadius: "12px",
      background,
      color,
      fontSize: "19px",
      fontWeight: 700,
      textDecoration: "none",
      ...style,
    },
  };

  return href.startsWith("/") ? (
    <Link {...props}>
      {children}
      <LinkPending />
    </Link>
  ) : (
    <a {...props}>{children}</a>
  );
}

export function MessageButton({ lang }) {
  const L = translator(lang);

  return (
    <Button href={`/${lang}/contact`}>
      {WHATSAPP_NUMBER
        ? L("Escríbame por WhatsApp", "Message me on WhatsApp")
        : L("Escríbame", "Message me")}
    </Button>
  );
}
