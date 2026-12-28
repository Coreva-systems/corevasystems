// Set NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, digits only) to send
// the contact message by WhatsApp. Without it, the site falls back to email.
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""
).replace(/\D/g, "");

export const CONTACT_EMAIL = "hello@corevasystems.com";

export function messageUrl(text, subject) {
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}
