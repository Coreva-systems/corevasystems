import localFont from "next/font/local";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import LiveChat from "@/components/LiveChat";
import "./globals.css";

const familjen = localFont({
  src: "./fonts/familjen-grotesk.woff2",
  weight: "400 700",
  display: "swap",
});

const SITE_TITLE = "Coreva Systems, websites and software in Los Angeles";
const SITE_DESCRIPTION =
  "Coreva Systems is a software agency in Los Angeles that builds websites, apps and software for small businesses in Southern California, across the United States and in El Salvador.";

// Runs before the first paint. The loading screen is skipped for people who
// already saw it in this visit, and on slow or data-saving connections.
const VISITED_SCRIPT = `try{var c=navigator.connection||{};if(c.saveData||/2g/.test(c.effectiveType)||sessionStorage.getItem("coreva-visited"))document.documentElement.dataset.visited=""}catch(e){}`;

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GADS_LABEL_PAGE_VIEW = process.env.NEXT_PUBLIC_GADS_LABEL_PAGE_VIEW;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const TAWK_PROPERTY_ID = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
const TAWK_WIDGET_ID = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.corevasystems.com/#organization",
  name: "Coreva Systems",
  url: "https://www.corevasystems.com",
  logo: "https://www.corevasystems.com/images/og.png",
  image: "https://www.corevasystems.com/images/og.png",
  description: SITE_DESCRIPTION,
  email: "hello@corevasystems.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Los Angeles" },
    { "@type": "Place", name: "Inland Empire, California" },
    { "@type": "Place", name: "Southern California" },
    { "@type": "Country", name: "United States" },
    { "@type": "City", name: "San Salvador" },
    { "@type": "Country", name: "El Salvador" },
  ],
  knowsAbout: [
    "Web design",
    "Online stores",
    "Mobile apps",
    "Custom software",
    "AI automation",
  ],
  knowsLanguage: ["en", "es"],
  sameAs: [
    "https://www.instagram.com/coreva.systems",
    "https://www.instagram.com/coreva.systems.sv",
  ],
  founder: {
    "@type": "Person",
    name: "Carlos Cordova",
    jobTitle: "Founder & Systems Architect",
    url: "https://www.carloscordova.dev",
    sameAs: [
      "https://www.linkedin.com/in/carloscordovadev/",
      "https://github.com/cordovacarlos22",
    ],
  },
};

export const metadata = {
  metadataBase: new URL("https://www.corevasystems.com"),

  title: {
    default: SITE_TITLE,
    template: "%s | Coreva Systems",
  },

  description: SITE_DESCRIPTION,

  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "https://www.corevasystems.com",
    siteName: "Coreva Systems",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={familjen.className}>
        <script dangerouslySetInnerHTML={{ __html: VISITED_SCRIPT }} />
        <JsonLd data={organizationJsonLd} />
        {children}

        {(GA_ID || GOOGLE_ADS_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID || GOOGLE_ADS_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-tags" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${GA_ID ? `gtag('config', '${GA_ID}');` : ""}
                ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
                ${GOOGLE_ADS_ID && GADS_LABEL_PAGE_VIEW ? `gtag('event', 'conversion', {'send_to': '${GOOGLE_ADS_ID}/${GADS_LABEL_PAGE_VIEW}'});` : ""}
              `}
            </Script>
          </>
        )}

        {META_PIXEL_ID && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}

        {TAWK_PROPERTY_ID && TAWK_WIDGET_ID && (
          <LiveChat propertyId={TAWK_PROPERTY_ID} widgetId={TAWK_WIDGET_ID} />
        )}
      </body>
    </html>
  );
}