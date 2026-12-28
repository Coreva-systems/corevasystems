/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages of the previous site, so old links and search results still land
  // somewhere useful.
  async redirects() {
    const moved = {
      pricing: "services",
      "services/:page": "services",
      "industries/:page": "industries",
      blog: "",
      support: "contact",
    };

    return [
      ...Object.entries(moved).map(([from, to]) => ({
        source: `/:lang(en|es)/${from}`,
        destination: `/:lang/${to}`.replace(/\/$/, ""),
        permanent: true,
      })),
      { source: "/support", destination: "/es/contact", permanent: false },
    ];
  },
  images: {
    // AVIF first: smaller files for slow connections.
    formats: ["image/avif", "image/webp"],
    // Project pictures from other repos carry a version in the address.
    localPatterns: [
      { pathname: "/images/**" },
      { pathname: "/videos/**" },
      { pathname: "/project-media/**" },
    ],
    // Cap the optimizer's output sizes instead of the 3840px default tier.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
