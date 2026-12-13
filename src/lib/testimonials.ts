import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

// Customer testimonials, managed in Admin → Testimonials.
//
// Rules (see AGENTS.md, compliance):
//   - Only real customers, in their own words, with consent to show their name.
//     Customer submissions arrive as PENDING and are never shown until the
//     owner approves them.
//   - No health or performance claims beyond the manufacturer's labeling.
//   - If the customer has a material connection to the business (relative,
//     employee, free or discounted unit), the testimonial must say so.
//   - No Review or AggregateRating structured data: Google treats reviews a
//     business publishes about itself as self-serving.
//   - The submitter's email is private and never leaves the admin.

export const TESTIMONIALS_TAG = "testimonials";
export const TESTIMONIAL_STATUSES = ["PENDING", "APPROVED", "HIDDEN"] as const;
export type TestimonialStatus = (typeof TESTIMONIAL_STATUSES)[number];

/** The only fields that reach public pages. */
export type PublicTestimonial = {
  id: string;
  quote: string;
  name: string;
  practice: string | null;
  location: string | null;
  purchase: string | null;
  productMatch: string | null;
};

export const LIMITS = { quote: 1000, name: 100, practice: 120, location: 120, purchase: 120, productMatch: 120, email: 200 };

const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Whether a testimonial belongs on a product page: every word of its
 * productMatch ("R5 dental chair") appears in the product name, ignoring case,
 * spaces and punctuation. Empty productMatch means homepage only.
 */
export function matchesProduct(productMatch: string | null | undefined, productName: string): boolean {
  const words = (productMatch ?? "").split(/\s+/).map(normalise).filter(Boolean);
  if (words.length === 0) return false;
  const key = normalise(productName);
  return words.every((word) => key.includes(word));
}

/**
 * Approved testimonials in display order. A testimonial section is
 * decoration, so a database error (or the table not existing yet) gives an
 * empty list rather than breaking the page.
 */
export const getApprovedTestimonials = unstable_cache(
  async (): Promise<PublicTestimonial[]> => {
    if (!prisma) return [];
    try {
      return await prisma.testimonial.findMany({
        where: { status: "APPROVED" },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
        select: { id: true, quote: true, name: true, practice: true, location: true, purchase: true, productMatch: true },
      });
    } catch (error) {
      console.error("Failed to load testimonials", error);
      return [];
    }
  },
  ["approved-testimonials"],
  { tags: [TESTIMONIALS_TAG], revalidate: 3600 }
);

const clean = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, max);
  return trimmed || null;
};

/**
 * Whitelists and trims the fields an admin form may set. Only keys present in
 * `body` are returned, so a partial update (e.g. just { status }) works.
 */
export function adminTestimonialData(body: Record<string, unknown>) {
  const data: Record<string, unknown> = {};
  for (const key of ["quote", "name", "practice", "location", "purchase", "productMatch", "email"] as const) {
    if (key in body) data[key] = clean(body[key], LIMITS[key]);
  }
  if ("status" in body) {
    if (!TESTIMONIAL_STATUSES.includes(body.status as TestimonialStatus)) throw new Error("Invalid status");
    data.status = body.status;
  }
  if ("consent" in body) data.consent = body.consent === true;
  if ("order" in body && Number.isInteger(body.order)) data.order = body.order;
  if ("quote" in data && !data.quote) throw new Error("The testimonial text is required");
  if ("name" in data && !data.name) throw new Error("The customer's name is required");
  return data;
}
