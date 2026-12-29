import { NextRequest, NextResponse } from "next/server";
import { getAllPublicUrls } from "@/lib/siteUrls";
import { submitToIndexNow } from "@/lib/indexnow";
import { changedUrls, getPageFingerprints, readSnapshot, saveSnapshot, SITE_HOST } from "@/lib/indexnowUpdates";

// Tells Bing (and so DuckDuckGo, Yahoo, Ecosia and Copilot search) what this
// site publishes, without anyone needing a webmaster account. Scheduled in
// vercel.json; see src/lib/indexnow.ts for why this is worth having.
//
// Runs daily and submits only the pages that changed since the last successful
// run. On Mondays, and when there is no earlier run to compare with, it submits
// every public URL, which also covers fixed pages such as /about that have no
// change tracking. Admin saves don't wait for this: see
// src/lib/indexnowUpdates.ts.

export const dynamic = "force-dynamic";

function isAuthorized(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  return req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let urls: string[];
  let pages: Awaited<ReturnType<typeof getPageFingerprints>>;
  try {
    pages = await getPageFingerprints();
    const previous = await readSnapshot();
    const changed = changedUrls(previous ?? {}, pages);
    const fullSweep = !previous || new Date().getUTCDay() === 1;
    urls = fullSweep ? [...(await getAllPublicUrls()), ...changed] : changed;
  } catch {
    // The catalogue reads throw when the database is unreachable. Report it
    // rather than submitting a truncated list that says the site shrank.
    return NextResponse.json({ error: "Catalogue unavailable" }, { status: 503 });
  }

  const result = await submitToIndexNow(urls, SITE_HOST);
  // Kept only on success, so a failed submission is retried the next day.
  if (result.ok) await saveSnapshot(pages);
  return NextResponse.json(result, { status: result.ok ? 200 : 502 });
}
