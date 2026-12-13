import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { safeDb } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { TESTIMONIALS_TAG, adminTestimonialData } from "@/lib/testimonials";

async function checkAdmin() {
  try {
    const session = await auth();
    return !!session?.user && ["ADMIN", "SUPER_ADMIN", "CONTENT_MANAGER"].includes(session.user.role);
  } catch {
    return false;
  }
}

export async function GET() {
  if (!await checkAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const items = await safeDb((db) => db.testimonial.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] })) ?? [];
  return NextResponse.json(items);
}

// A testimonial the owner adds by hand: he has the customer's consent, so it
// goes live straight away unless he chooses otherwise.
export async function POST(req: NextRequest) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  let data;
  try {
    data = adminTestimonialData({ status: "APPROVED", consent: true, ...body });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
  if (!data.quote || !data.name) return NextResponse.json({ error: "Text and name are required" }, { status: 400 });
  const created = await safeDb((db) => db.testimonial.create({
    data: { ...(data as { quote: string; name: string }), source: "ADMIN" },
  }));
  if (!created) return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  revalidateTag(TESTIMONIALS_TAG, { expire: 0 });
  return NextResponse.json(created, { status: 201 });
}
