import { readMedia } from "@/lib/github";
import { getProjects } from "@/lib/projects";

// Serves the pictures and videos that a project file names. Any other file of
// the repo answers 404, so a private repo stays private.

const TYPES = {
  webp: "image/webp",
  avif: "image/avif",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  mp4: "video/mp4",
};

const pathOf = (src) => src?.split("?")[0];

export async function GET(request, { params }) {
  const { repo, path } = await params;
  const wanted = `/project-media/${[repo, ...path].map((p) => encodeURIComponent(decodeURIComponent(p))).join("/")}`;

  const project = (await getProjects()).find((p) =>
    [
      p.screen?.src,
      p.phone?.src,
      p.video?.src,
      p.video?.poster,
      ...p.gallery.map((g) => g.src),
    ].some((src) => pathOf(src) === wanted)
  );
  const type = TYPES[wanted.split(".").pop().toLowerCase()];
  if (!project || !type) return new Response("Not found", { status: 404 });

  const file = await readMedia(
    decodeURIComponent(repo),
    path.map(decodeURIComponent).join("/")
  );
  if (!file.ok) return new Response("Not found", { status: 404 });

  return new Response(file.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
