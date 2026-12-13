export const dynamic = "force-dynamic";
import { Metadata } from "next";
import { safeDb } from "@/lib/prisma";
import TestimonialsManager from "@/components/admin/TestimonialsManager";

export const metadata: Metadata = { title: "Testimonials – Admin" };

export default async function TestimonialsAdminPage() {
  const items = await safeDb((db) => db.testimonial.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }));
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Testimonials</h1>
      <p className="text-sm text-gray-500 mb-8 max-w-3xl">
        Only <span className="font-medium text-green-700">Approved</span> testimonials appear on the website (homepage, and
        product pages that match). Testimonials customers send from the website arrive as{" "}
        <span className="font-medium text-amber-700">Waiting for approval</span> and stay off the site until you approve them.
      </p>
      {items === null ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Testimonials could not be loaded. If this is the first time, the database table may not have been created yet.
        </p>
      ) : (
        <TestimonialsManager
          initial={items.map((t) => ({ ...t, createdAt: t.createdAt.toISOString(), updatedAt: t.updatedAt.toISOString() }))}
        />
      )}
    </div>
  );
}
