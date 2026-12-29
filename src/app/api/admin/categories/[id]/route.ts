import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { auth } from "@/lib/auth";
import { safeDb } from "@/lib/prisma";
import { CATEGORIES_TAG } from "@/lib/publicData";
import { notifyCategoryChange } from "@/lib/indexnowUpdates";

async function checkAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string })?.role;
  return ["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER"].includes(role ?? "");
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await checkAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();

  const before = await safeDb((db) => db.category.findUnique({ where: { id }, select: { slug: true } }));
  const category = await safeDb((db) => db.category.update({
    where: { id },
    data: {
      name: body.name,
      slug: body.slug,
      description: body.description || null,
      image: body.image || null,
      order: body.order ?? 0,
      isActive: body.isActive ?? true,
    },
  }));

  if (!category) return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  revalidateTag(CATEGORIES_TAG, { expire: 0 });
  notifyCategoryChange(before?.slug, category.slug);
  return NextResponse.json(category);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await checkAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;

  const result = await safeDb((db) => db.category.delete({ where: { id } }));
  if (!result) return NextResponse.json({ error: "Failed to delete category. It may still have products assigned to it." }, { status: 409 });
  revalidateTag(CATEGORIES_TAG, { expire: 0 });
  notifyCategoryChange(result.slug);
  return NextResponse.json({ success: true });
}
