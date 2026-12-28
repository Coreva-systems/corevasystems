import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/locales";
import PurchaseConversionTracker from "@/components/PurchaseConversionTracker";
import { Button } from "@/components/site/Button";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const title =
    lang === "es" ? "Gracias" : "Thank You | Coreva Systems";

  return { title, robots: { index: false, follow: false } };
}

export default async function ThankYouPage({ params }) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  return (
    <Shell lang={lang}>
      <Suspense fallback={null}>
        <PurchaseConversionTracker />
      </Suspense>
      <PageHead
        title={lang === "es" ? "¡Gracias por su compra!" : "Thanks for your order!"}
        intro={
          lang === "es"
            ? "Recibimos su pago. Le escribimos en las próximas 24 horas para arrancar su proyecto."
            : "We've received your payment. We'll reach out within 24 hours to kick off your project."
        }
      >
        <Button href={`/${lang}`} style={{ marginTop: "32px" }}>
          {lang === "es" ? "Volver al inicio" : "Back to home"}
        </Button>
      </PageHead>
    </Shell>
  );
}
