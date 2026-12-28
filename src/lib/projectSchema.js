// Checks a project file and returns a clean copy. Files come from other repos,
// so nothing is trusted: unknown fields are dropped, links must be https and a
// file with a mistake is reported instead of breaking the site.

export const STATUSES = ["live", "soon", "building", "prototype", "concept"];

const MAX_TEXT = 600;
const isObject = (v) => v && typeof v === "object" && !Array.isArray(v);

export function parseProject(input, { mediaUrl } = {}) {
  const errors = [];
  const fail = (field, why) => errors.push(`${field}: ${why}`);

  if (!isObject(input)) return { errors: ["the file must be an object"] };

  const string = (field, value, { required, max = 80 } = {}) => {
    if (typeof value === "string" && value.trim()) {
      return value.trim().slice(0, max);
    }
    if (required) fail(field, "missing");
    return undefined;
  };

  const text = (field, value, required) => {
    if (typeof value === "string") value = { es: value, en: value };
    if (
      isObject(value) &&
      typeof value.es === "string" &&
      typeof value.en === "string"
    ) {
      return {
        es: value.es.slice(0, MAX_TEXT),
        en: value.en.slice(0, MAX_TEXT),
      };
    }
    if (required || value !== undefined) fail(field, "needs es and en");
    return undefined;
  };

  const list = (value, max) =>
    Array.isArray(value) ? value.slice(0, max) : [];

  const file = (field, value, extensions) => {
    const src = string(field, value, { required: true, max: 200 });
    if (!src) return undefined;
    if (!extensions.test(src) || /\.\.|\\|^\/\/|:/.test(src)) {
      fail(field, "not a valid file");
      return undefined;
    }
    return mediaUrl ? mediaUrl(src.replace(/^\/+/, "")) : src;
  };

  const size = (field, { width, height }) => {
    const ok = [width, height].every(
      (n) => Number.isInteger(n) && n > 0 && n <= 6000
    );
    if (!ok) fail(field, "needs width and height in pixels");
    return ok ? { width, height } : {};
  };

  const picture = (field, value) => {
    if (value === undefined) return undefined;
    if (!isObject(value)) return void fail(field, "not valid");
    return {
      src: file(`${field}.src`, value.src, /\.(webp|png|jpe?g|avif)$/i),
      ...size(field, value),
      alt: text(`${field}.alt`, value.alt, true),
      caption: text(`${field}.caption`, value.caption),
    };
  };

  const video = (value) => {
    if (value === undefined) return undefined;
    if (!isObject(value)) return void fail("video", "not valid");
    return {
      src: file("video.src", value.src, /\.mp4$/i),
      poster: file("video.poster", value.poster, /\.(webp|png|jpe?g|avif)$/i),
      ...size("video", value),
    };
  };

  const slug = string("slug", input.slug, { required: true, max: 60 });
  if (slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail("slug", "use lowercase letters, numbers and dashes");
  }
  if (!STATUSES.includes(input.status)) {
    fail("status", `use one of ${STATUSES.join(", ")}`);
  }

  const project = {
    slug,
    order: Number.isFinite(input.order) ? input.order : 100,
    featured: input.featured === true,
    hidden: input.hidden === true,
    repo: string("repo", input.repo, { max: 100 }),
    status: input.status,
    color: /^#[0-9a-f]{6}$/i.test(input.color) ? input.color : "#ECE8FB",
    name: string("name", input.name, { required: true }),
    kind: text("kind", input.kind, true),
    client: text("client", input.client),
    year: string("year", String(input.year ?? ""), { max: 20 }),
    headline: text("headline", input.headline, true),
    summary: text("summary", input.summary, true),
    problem: text("problem", input.problem, true),
    solution: text("solution", input.solution, true),
    features: list(input.features, 12).map((f, i) =>
      text(`features[${i}]`, f, true)
    ),
    screen: picture("screen", input.screen),
    phone: picture("phone", input.phone),
    video: video(input.video),
    gallery: list(input.gallery, 12).map((g, i) => picture(`gallery[${i}]`, g)),
    stack: list(input.stack, 20)
      .map((s) => string("stack", s, { max: 40 }))
      .filter(Boolean),
    links: list(input.links, 4).map((link, i) => {
      const href = string(`links[${i}].href`, link?.href, {
        required: true,
        max: 300,
      });
      if (href && !/^https:\/\//.test(href)) {
        fail(`links[${i}].href`, "must start with https://");
      }
      return { href, label: text(`links[${i}].label`, link?.label, true) };
    }),
    note: text("note", input.note),
  };

  return errors.length ? { errors } : { project, errors };
}
