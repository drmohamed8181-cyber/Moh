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

// Edit, approve (status APPROVED), hide (status HIDDEN) or reorder.
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  let data;
  try {
    data = adminTestimonialData(body);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
  const updated = await safeDb((db) => db.testimonial.update({ where: { id }, data }));
  if (!updated) return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  revalidateTag(TESTIMONIALS_TAG, { expire: 0 });
  return NextResponse.json(updated);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!await checkAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const deleted = await safeDb((db) => db.testimonial.delete({ where: { id } }));
  if (!deleted) return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  revalidateTag(TESTIMONIALS_TAG, { expire: 0 });
  return NextResponse.json({ success: true });
}
