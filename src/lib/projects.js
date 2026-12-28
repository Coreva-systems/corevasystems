import "server-only";
import { cache } from "react";
import { LOCAL_PROJECTS } from "@/content/projects";
import { PROJECT_FILE, listRepos, readProjectFile } from "@/lib/github";
import { parseProject } from "@/lib/projectSchema";

// Pictures of a private repo go through our own route. The version changes with
// every push, so a new picture is never hidden by an old copy.
const mediaUrl = (repo) => (path) =>
  `/project-media/${encodeURIComponent(repo.name)}/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}?v=${Date.parse(repo.pushed_at) || 0}`;

async function fromRepo(repo) {
  try {
    const file = await readProjectFile(repo.name);
    if (!file) return null;

    const { project, errors } = parseProject(file, {
      mediaUrl: mediaUrl(repo),
    });
    if (!project) {
      console.error(
        `[projects] ${repo.name}/${PROJECT_FILE} was skipped:`,
        errors.join("; ")
      );
      return null;
    }
    return { ...project, repo: repo.name };
  } catch (error) {
    console.error(`[projects] ${repo.name}:`, error.message);
    return null;
  }
}

// Projects from this repo plus the ones in the organization. When both have the
// same slug, the organization's wins. If GitHub fails, the local ones remain.
export const getProjects = cache(async () => {
  const repos = (await listRepos()) || [];
  const remote = (await Promise.all(repos.map(fromRepo))).filter(Boolean);
  const pushedAt = new Map(repos.map((r) => [r.name, r.pushed_at]));

  const bySlug = new Map();
  for (const file of LOCAL_PROJECTS) {
    const { project, errors } = parseProject(file);
    if (!project) throw new Error(`${file.slug}.json: ${errors.join("; ")}`);
    bySlug.set(project.slug, project);
  }
  for (const project of remote) bySlug.set(project.slug, project);

  return [...bySlug.values()]
    .filter((project) => !project.hidden)
    .map((project) => ({
      ...project,
      updatedAt: pushedAt.get(project.repo) || null,
    }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
});

export async function getProject(slug) {
  return (await getProjects()).find((project) => project.slug === slug);
}
