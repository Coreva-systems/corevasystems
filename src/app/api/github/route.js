import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PROJECTS_TAG, org } from "@/lib/github";

// GitHub calls this address when something is pushed to a repo of the
// organization. It only refreshes the project pages, and only if the call is
// signed with our secret.

const EVENTS = ["push", "repository"];
const MAX_BYTES = 1_000_000;

function isSigned(body, signature, secret) {
  const expected = Buffer.from(
    `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`
  );
  const received = Buffer.from(signature || "");
  return (
    received.length === expected.length && timingSafeEqual(received, expected)
  );
}

export async function POST(request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const body = Buffer.from(await request.arrayBuffer());
  if (body.length > MAX_BYTES) {
    return NextResponse.json({ error: "Too large" }, { status: 413 });
  }
  if (!isSigned(body, request.headers.get("x-hub-signature-256"), secret)) {
    return NextResponse.json({ error: "Bad signature" }, { status: 401 });
  }

  const event = request.headers.get("x-github-event");
  if (!EVENTS.includes(event)) return NextResponse.json({ refreshed: false });

  let payload;
  try {
    payload = JSON.parse(body.toString("utf8"));
  } catch {
    return NextResponse.json({ error: "Not JSON" }, { status: 400 });
  }

  const owner = payload.repository?.owner?.login || "";
  const branch = `refs/heads/${payload.repository?.default_branch}`;
  const matters =
    owner.toLowerCase() === org().toLowerCase() &&
    (event !== "push" || payload.ref === branch);

  if (matters) revalidateTag(PROJECTS_TAG, { expire: 0 });
  return NextResponse.json({ refreshed: matters });
}
