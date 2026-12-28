import Link from "next/link";
import { translator } from "@/lib/translator";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import LinkPending from "@/components/site/LinkPending";

// Variants: "solid" (violet), "line" (outlined) and "light" (for dark bands).
export function Button({ href, variant = "solid", children, ...props }) {
  const className = `button button-${variant}`;

  return href.startsWith("/") ? (
    <Link href={href} className={className} {...props}>
      {children}
      <LinkPending />
    </Link>
  ) : (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
}

export function MessageButton({ lang, variant }) {
  const L = translator(lang);

  return (
    <Button href={`/${lang}/contact`} variant={variant}>
      {WHATSAPP_NUMBER
        ? L("Escríbanos por WhatsApp", "Message us on WhatsApp")
        : L("Cuéntenos su proyecto", "Tell us about your project")}
    </Button>
  );
}
