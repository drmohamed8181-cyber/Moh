// Works out which public pages changed, so IndexNow hears about those pages
// when they change. Two routes in:
//
// - Admin saves: the product and category write routes call
//   notifyProductChange / notifyCategoryChange, which submit right after the
//   response is sent.
// - Everything else (guides and catalogue copy, which live in the code and
//   change with a deploy, the partner stock list, direct database edits): the
//   daily cron compares a fingerprint of each page with the one it stored last
//   time. It also picks up any admin submission that failed.

import { createHash } from "crypto";
import { after } from "next/server";
import { getCategoryContent } from "@/content/categoryContent";
import { GUIDES } from "@/content/guides";
import { findProductContent } from "@/content/productContent";
import { productBrand } from "@/lib/brands";
import { submitToIndexNow } from "@/lib/indexnow";
import { isSold } from "@/lib/partnerStock";
import { safeDb } from "@/lib/prisma";
import { getPublicBrands, getSitemapEntries } from "@/lib/publicData";
import { SITE_URL } from "@/lib/seo";
import { HIDDEN_CATEGORY_SLUGS } from "@/lib/specialties";

export const SITE_HOST = new URL(SITE_URL).host;

// ---------------------------------------------------------------------------
// Admin saves
// ---------------------------------------------------------------------------

type IndexedProduct = { slug: string; name: string; manufacturer: string | null; category: { slug: string } };

/** The fields that decide a product's public URLs. Read before an edit or delete. */
export function readIndexedProduct(id: string): Promise<IndexedProduct | null> {
  return safeDb((db) =>
    db.product.findUnique({
      where: { id },
      select: { slug: true, name: true, manufacturer: true, category: { select: { slug: true } } },
    })
  );
}

/** The product's page and the category and brand pages listing it. Nothing for a hidden category. */
export function productUrls(product: IndexedProduct | null | undefined): string[] {
  if (!product || HIDDEN_CATEGORY_SLUGS.includes(product.category.slug)) return [];
  const brand = productBrand(product);
  return [
    `${SITE_URL}/products/${product.slug}`,
    `${SITE_URL}/categories/${product.category.slug}`,
    ...(brand ? [`${SITE_URL}/brands/${brand.slug}`] : []),
  ];
}

/**
 * Submits after the response has gone out, so saving in the admin never waits
 * on a search engine. Production only: a local or preview edit is not a change
 * to the live site.
 */
function submitAfterResponse(getUrls: () => Promise<string[]> | string[]) {
  if (process.env.VERCEL_ENV !== "production") return;
  after(async () => {
    const result = await submitToIndexNow(await getUrls(), SITE_HOST);
    if (!result.ok) console.error("IndexNow submission failed:", result.status, result.body);
  });
}

/**
 * Call after creating, editing or deleting a product. `before` is the product
 * as it was: a renamed, moved or deleted product also has old URLs, and
 * IndexNow wants to hear about those so they are recrawled and dropped.
 */
export function notifyProductChange(id: string, before?: IndexedProduct | null) {
  submitAfterResponse(async () => [...productUrls(before), ...productUrls(await readIndexedProduct(id))]);
}

/** Call after creating, editing or deleting a category, with its old and new slugs. */
export function notifyCategoryChange(...slugs: (string | null | undefined)[]) {
  submitAfterResponse(() =>
    slugs
      .filter((slug): slug is string => !!slug && !HIDDEN_CATEGORY_SLUGS.includes(slug))
      .map((slug) => `${SITE_URL}/categories/${slug}`)
  );
}

// ---------------------------------------------------------------------------
// Daily comparison
// ---------------------------------------------------------------------------

/** URL → short hash of what its page is built from. */
export type PageFingerprints = Record<string, string>;

const SNAPSHOT_KEY = "indexNowSnapshot";

const fingerprint = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value) ?? "").digest("base64url").slice(0, 12);

/** Fingerprints of every product, category, brand and guide page. Throws if the database is unreachable. */
export async function getPageFingerprints(): Promise<PageFingerprints> {
  const [{ categories, products }, brands] = await Promise.all([getSitemapEntries(), getPublicBrands()]);
  const pages: PageFingerprints = {};
  for (const product of products) {
    // isSold and the editorial copy come from code, so updatedAt misses them.
    pages[`${SITE_URL}/products/${product.slug}`] = fingerprint([
      product.updatedAt, isSold(product), findProductContent(product.name),
    ]);
  }
  for (const category of categories) {
    pages[`${SITE_URL}/categories/${category.slug}`] = fingerprint([category.updatedAt, getCategoryContent(category.slug)]);
  }
  for (const brand of brands) {
    pages[`${SITE_URL}/brands/${brand.slug}`] = fingerprint([brand.updatedAt, brand.productCount]);
  }
  for (const guide of GUIDES) pages[`${SITE_URL}/guides/${guide.slug}`] = fingerprint(guide);
  pages[`${SITE_URL}/guides`] = fingerprint(GUIDES.map((guide) => [guide.slug, guide.title, guide.description]));
  return pages;
}

/** URLs that are new, different or gone. */
export function changedUrls(previous: PageFingerprints, current: PageFingerprints): string[] {
  return [...new Set([...Object.keys(current), ...Object.keys(previous)])].filter((url) => previous[url] !== current[url]);
}

/** The fingerprints stored by the last successful run, or null if there are none. */
export async function readSnapshot(): Promise<PageFingerprints | null> {
  const row = await safeDb((db) => db.siteSetting.findUnique({ where: { key: SNAPSHOT_KEY } }));
  try {
    return row ? (JSON.parse(row.value) as PageFingerprints) : null;
  } catch {
    return null;
  }
}

export async function saveSnapshot(pages: PageFingerprints) {
  const value = JSON.stringify(pages);
  await safeDb((db) =>
    db.siteSetting.upsert({ where: { key: SNAPSHOT_KEY }, update: { value }, create: { key: SNAPSHOT_KEY, value } })
  );
}
