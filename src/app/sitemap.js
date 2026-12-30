import { getProjects } from "@/lib/projects";

const BASE_URL = "https://www.corevasystems.com";

const LOCALES = ["en", "es"];

// Paths relative to /{locale}, "" = the locale root itself
const ROUTES = [
  "",
  "/services",
  "/solutions",
  "/industries",
  "/projects",
  "/los-angeles",
  "/el-salvador",
  "/us-companies",
  "/academy",
  "/company",
  "/contact",
  "/book",
  "/terms",
  "/privacy",
];

function languageAlternates(path) {
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, `${BASE_URL}/${locale}${path}`])
  );
}

export default async function sitemap() {
  const now = new Date();
  const projects = (await getProjects()).map(({ slug }) => `/projects/${slug}`);

  return [...ROUTES, ...projects].flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.6,
      alternates: {
        languages: {
          ...languageAlternates(path),
          "x-default": `${BASE_URL}/en${path}`,
        },
      },
    }))
  );
}
