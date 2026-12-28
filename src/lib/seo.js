const BASE_URL = "https://www.corevasystems.com";
const OG_IMAGE = [{ url: "/images/og.png", width: 1200, height: 630 }];

// Builds a consistent metadata object (title, description, canonical,
// hreflang alternates, OG/Twitter) for a localized page at `path`
// (e.g. "/services/ai-solutions", or "" for a locale root).
export function buildLocalizedMetadata({ lang, path = "", seo }) {
  const canonical = `${BASE_URL}/${lang}${path}`;

  return {
    // The homepage title already carries the company name.
    title: path ? seo.title : { absolute: seo.title },
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        en: `${BASE_URL}/en${path}`,
        es: `${BASE_URL}/es${path}`,
        "x-default": `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: "Coreva Systems",
      images: OG_IMAGE,
      locale: lang === "es" ? "es_SV" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_IMAGE[0].url],
      title: seo.title,
      description: seo.description,
    },
  };
}

export { BASE_URL };
