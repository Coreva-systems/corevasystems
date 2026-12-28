import "server-only";

// Reads the project files of the GitHub organization. Everything is cached
// under one tag, which /api/github clears when something is pushed.

export const PROJECTS_TAG = "projects";
export const PROJECT_FILE = "coreva.json";
export const DEFAULT_ORG = "Coreva-systems";

const HOUR = 3600;
const API = process.env.GITHUB_API_URL || "https://api.github.com";

const token = () => process.env.GITHUB_PROJECTS_TOKEN;
export const org = () => process.env.GITHUB_PROJECTS_ORG || DEFAULT_ORG;

function request(path, accept = "application/vnd.github+json") {
  return fetch(`${API}${path}`, {
    headers: {
      Accept: accept,
      Authorization: `Bearer ${token()}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(8000),
    next: { tags: [PROJECTS_TAG], revalidate: HOUR },
  });
}

const contentsPath = (repo, path) =>
  `/repos/${encodeURIComponent(org())}/${encodeURIComponent(repo)}/contents/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;

// The organization's repos, or null when it isn't connected or doesn't answer.
export async function listRepos() {
  if (!token()) return null;

  try {
    const response = await request(
      `/orgs/${encodeURIComponent(org())}/repos?per_page=100&sort=pushed`
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const repos = await response.json();
    return repos.filter((repo) => !repo.archived && !repo.disabled);
  } catch (error) {
    console.error("[projects] could not list the organization:", error.message);
    return null;
  }
}

export async function readProjectFile(repo) {
  const response = await request(
    contentsPath(repo, PROJECT_FILE),
    "application/vnd.github.raw+json"
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return JSON.parse(await response.text());
}

// Not cached here: files can be larger than the data cache allows. The route
// that serves them sets its own cache headers.
export function readMedia(repo, path) {
  return fetch(`${API}${contentsPath(repo, path)}`, {
    headers: {
      Accept: "application/vnd.github.raw+json",
      Authorization: `Bearer ${token()}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
}
