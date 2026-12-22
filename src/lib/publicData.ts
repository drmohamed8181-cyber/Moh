// Cached readers for the public shop pages.
//
// Why this exists: the shop layout and the product detail page used to be
// `force-dynamic`, so every visit — including every Googlebot crawl — ran the
// underlying queries again. Google throttles how much it crawls a site partly
// on how fast the server answers, which left most product pages sitting in
// "Discovered - currently not indexed". Caching these reads lets the pages be
// served from the ISR cache instead of the database.
//
// Freshness is handled by on-demand invalidation rather than a short TTL: the
// product write routes call revalidateTag(PRODUCTS_TAG, { expire: 0 }) and the
// settings route calls revalidateTag(SITE_SETTINGS_TAG, { expire: 0 }), so admin
// edits still show up right away. The one-hour revalidate below is only a
// backstop for changes that bypass those routes (a direct DB edit, say).
//
// The `{ expire: 0 }` argument matters and must not be changed to "max".
// Per node_modules/next/dist/docs/01-app/03-api-reference/04-functions/revalidateTag.md,
// profile="max" only marks the tag STALE, so the next visitor is served the old
// page while a fresh one renders in the background. For an admin un-publishing a
// retail price that is a leak: the stale page still shows the price, and still
// carries it in the Product JSON-LD, to whoever arrives next — possibly Googlebot.
// { expire: 0 } expires the entry outright, making the next request a blocking
// revalidate. (updateTag would be the other option but throws outside a Server
// Action, and these are Route Handlers.)
//
// NOTE: `unstable_cache` is superseded by the `use cache` directive in Next 16,
// but that requires enabling `cacheComponents` project-wide. Until that
// migration happens this is the documented approach — see
// node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { LISTING_PRODUCT_SELECT, withPublicPrice } from "@/lib/productSelect";
import { HIDDEN_CATEGORY_SLUGS, NON_OPHTHALMOLOGY_CATEGORY_SLUGS, PUBLIC_DENTAL_CATEGORY_SLUGS } from "@/lib/specialties";
import { catalogLasers } from "@/content/lasers";
import { isSold } from "@/lib/partnerStock";
import { isWithheldFromCatalog } from "@/lib/catalogs";
import { productBrand } from "@/lib/brands";
import { withEditorialContent } from "@/content/productContent";
import { HERO_PRODUCTS_KEY, parseHeroProductIds } from "@/lib/heroProducts";
import { WATERMARK_PRODUCTS_KEY, parseWatermarkProductIds } from "@/lib/watermark";

export const PRODUCTS_TAG = "products";
export const CATEGORIES_TAG = "categories";
export const SITE_SETTINGS_TAG = "site-settings";

const ONE_HOUR = 3600;

// Thrown when the database can't be reached. Deliberately NOT swallowed into a
// null on the product path: a null there means "no such product", which renders
// a 404, and a 404 cached by ISR for an hour would tell Google to drop a page
// that actually exists. Letting this propagate produces a 500 instead, which
// Google treats as "try again later" — and an errored render is not cached.
class DatabaseUnavailableError extends Error {
  constructor() {
    super("Database unavailable");
    this.name = "DatabaseUnavailableError";
  }
}

const getCachedSiteSettings = unstable_cache(
  async (): Promise<Record<string, string>> => {
    if (!prisma) throw new DatabaseUnavailableError();
    const rows = await prisma.siteSetting.findMany();
    return Object.fromEntries(rows.map((row) => [row.key, row.value]));
  },
  ["site-settings"],
  { tags: [SITE_SETTINGS_TAG], revalidate: ONE_HOUR }
);

/**
 * Site-wide settings for the header/footer. Falls back to an empty object when
 * the database is unreachable — the chrome has its own defaults, and a missing
 * phone number is not worth failing the whole page over.
 */
export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    return await getCachedSiteSettings();
  } catch {
    return {};
  }
}

// The settings the header, footer and contact section display. Those are
// client components, so whatever object they receive is serialized into every
// page's HTML. The settings table also holds private values (partner price
// lists with cost prices, the logo-stamp product list), and passing the whole
// map exposed them in the page source of every shop page. Only these keys
// may leave the server through the site chrome.
const PUBLIC_CONTACT_SETTING_KEYS = [
  "phone",
  "email",
  "address",
  "facebook",
  "twitter",
  "instagram",
  "linkedin",
  "youtube",
  "footerText",
  "hoursWeekday",
  "hoursSaturday",
  "hoursSunday",
] as const;

/** Only the public contact and social settings, safe to pass to client components. */
export function publicContactSettings(settings: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    PUBLIC_CONTACT_SETTING_KEYS.filter((key) => key in settings).map((key) => [key, settings[key]])
  );
}

/**
 * Ids of products whose photos get the logo stamp. Read inside each product
 * reader's cache boundary; the toggle's write route expires PRODUCTS_TAG, so a
 * change shows at once. An unreadable setting means no stamps, never an error.
 */
export async function readWatermarkIds(): Promise<Set<string>> {
  if (!prisma) return new Set();
  try {
    const setting = await prisma.siteSetting.findUnique({ where: { key: WATERMARK_PRODUCTS_KEY } });
    return parseWatermarkProductIds(setting?.value);
  } catch {
    return new Set();
  }
}

/**
 * A single public product by slug, or null if no such product exists.
 * Throws if the database is unreachable — see DatabaseUnavailableError.
 *
 * withPublicPrice() is applied INSIDE the cache boundary on purpose. The query
 * uses LISTING_PRODUCT_SELECT, which includes the confidential retailPrice so
 * the helper can decide whether it may be shown. Stripping it after the cache
 * read would mean the raw price is what gets JSON-persisted into the Data Cache
 * on disk, for every product including unpublished ones. Stripping it here means
 * the confidential value never enters the cache at all.
 *
 * withEditorialContent() fills description/features/indications/specifications
 * from src/content/productContent.ts when the database leaves them empty, so a
 * product page always has text of its own. Admin-entered copy always wins; see
 * that file. It runs inside the cache boundary too, so the merge happens once
 * per cache entry rather than on every request.
 *
 * Tagged with CATEGORIES_TAG as well as PRODUCTS_TAG because the payload embeds
 * the whole category row — renaming a category must invalidate these entries.
 */
export const getProductBySlug = unstable_cache(
  async (slug: string) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const product = await prisma.product.findUnique({
      where: { slug },
      select: { ...LISTING_PRODUCT_SELECT, category: true },
    });
    return product ? withEditorialContent(withPublicPrice(product, await readWatermarkIds())) : null;
  },
  ["public-product-by-slug"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** Up to four other products in the same category, for the "Related" rail. */
export const getRelatedProducts = unstable_cache(
  async (categoryId: string, excludeProductId: string) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const watermarkIds = await readWatermarkIds();
    const products = await prisma.product.findMany({
      where: { categoryId, id: { not: excludeProductId }, isAvailable: true },
      orderBy: { name: "asc" },
      take: 4,
      select: { ...LISTING_PRODUCT_SELECT, category: true },
    });
    return products.map((p) => withPublicPrice(p, watermarkIds));
  },
  ["public-related-products"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** Active, non-hidden categories for the /categories index. */
export const getPublicCategories = unstable_cache(
  async () => {
    if (!prisma) throw new DatabaseUnavailableError();
    return prisma.category.findMany({
      where: { isActive: true, slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
      orderBy: { name: "asc" },
    });
  },
  ["public-categories"],
  { tags: [CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** Name + slug of each public category for the header search's quick links; [] without a database. */
export async function getSearchCategoryLinks(): Promise<{ name: string; slug: string }[]> {
  try {
    const categories = await getPublicCategories();
    return categories.map((c) => ({ name: c.name, slug: c.slug }));
  } catch {
    return [];
  }
}

/** A single category by slug, or null if there is no such category. */
export const getCategoryBySlug = unstable_cache(
  async (slug: string) => {
    if (!prisma) throw new DatabaseUnavailableError();
    return prisma.category.findUnique({ where: { slug } });
  },
  ["public-category-by-slug"],
  { tags: [CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/**
 * In-stock products belonging to one category, for the category page grid.
 * withPublicPrice() is applied inside the cache boundary — see getProductBySlug.
 */
export const getProductsInCategory = unstable_cache(
  async (slug: string) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const watermarkIds = await readWatermarkIds();
    const products = await prisma.product.findMany({
      where: { category: { slug }, isAvailable: true },
      orderBy: { name: "asc" },
      select: { ...LISTING_PRODUCT_SELECT, category: true },
    });
    return products.map((p) => withPublicPrice(p, watermarkIds));
  },
  ["public-products-in-category"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/**
 * Everything the XML sitemap lists, in one cached read.
 *
 * Tagged so the product/category write routes expire it the moment the admin
 * adds something. Before this existed the sitemap was a static route with no
 * revalidate, regenerated only by a deploy — so a product added through the
 * admin stayed absent from the sitemap until the next unrelated push. Eight
 * products were invisible to Google that way.
 *
 * Throws rather than degrading if the database is unreachable. A sitemap that
 * silently lists only the static routes is worse than no response at all: it
 * would be cached, and it tells Google the catalogue no longer exists.
 */
export const getSitemapEntries = unstable_cache(
  async () => {
    if (!prisma) throw new DatabaseUnavailableError();
    const [categories, products] = await Promise.all([
      prisma.category.findMany({
        where: { isActive: true, slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
        select: { slug: true, updatedAt: true },
      }),
      prisma.product.findMany({
        where: { isAvailable: true, category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } } },
        select: { slug: true, name: true, updatedAt: true, images: true },
        orderBy: { name: "asc" },
      }),
    ]);
    return { categories, products };
  },
  // Key bumped when `name` was added, so a cached entry without it is never served.
  ["sitemap-entries-v2"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** Slugs of every publicly visible category, for generateStaticParams. */
export async function getPublicCategorySlugs(): Promise<string[]> {
  try {
    if (!prisma) return [];
    const categories = await prisma.category.findMany({
      where: { isActive: true, slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
      select: { slug: true },
    });
    return categories.map((category) => category.slug);
  } catch {
    return [];
  }
}

/**
 * Slugs of every publicly visible product, for generateStaticParams.
 *
 * Returns [] rather than throwing when the database is unreachable: this runs
 * during `next build`, and a build that fails because the database happened to
 * be asleep is worse than a build that prerenders nothing. With dynamicParams
 * left at its default of true, any slug not listed here is still rendered on
 * first request and cached from then on.
 */
export async function getPublicProductSlugs(): Promise<string[]> {
  try {
    if (!prisma) return [];
    const products = await prisma.product.findMany({
      where: { category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } } },
      select: { slug: true },
    });
    return products.map((product) => product.slug);
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Homepage and product listing
//
// These pages were `force-dynamic`, so every visit re-ran their queries —
// every Googlebot crawl included. Search Console shows this site being
// crawled roughly monthly, and how fast a server answers is part of what
// Google spends crawl budget on, so the homepage and the main listing were
// the two worst places to be paying a database round trip.
//
// Same shape as the readers above: cached, tagged so admin writes invalidate
// them immediately, and throwing rather than degrading when the database is
// unreachable. An empty homepage or an empty catalogue baked into the cache
// for an hour is worse than a 500 that Google retries.
// ---------------------------------------------------------------------------

export const HERO_SLIDES_TAG = "hero-slides";

export type HeroProductSlide = {
  id: string;
  title: string;
  description: string;
  image: string;
  images: string[];
  features: string[];
  buttonText: string;
  buttonLink: string;
};

/**
 * Products the admin put on the homepage hero (Admin → Products → Homepage),
 * as ready-to-render slides in the chosen order. Built from the live product,
 * so editing a product updates its slide. Only public, available products with
 * a photo are used, and only the fields the slide shows leave this function —
 * never prices.
 */
export const getHeroProducts = unstable_cache(
  async (): Promise<HeroProductSlide[]> => {
    if (!prisma) throw new DatabaseUnavailableError();
    const setting = await prisma.siteSetting.findUnique({ where: { key: HERO_PRODUCTS_KEY } });
    const ids = parseHeroProductIds(setting?.value);
    if (ids.length === 0) return [];
    const products = await prisma.product.findMany({
      where: { id: { in: ids }, isAvailable: true, category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } } },
      select: { ...LISTING_PRODUCT_SELECT, category: true },
    });
    const watermarkIds = await readWatermarkIds();
    const byId = new Map(products.map((p) => [p.id, withEditorialContent(withPublicPrice(p, watermarkIds))]));
    return ids.flatMap((id) => {
      const p = byId.get(id);
      if (!p || p.images.length === 0) return [];
      const summary = p.shortDesc?.trim() || p.description?.split(/(?<=\.)\s/)[0]?.trim() || "";
      return [{
        id: p.id,
        title: p.name,
        description: summary,
        image: p.images[0],
        images: p.images.slice(0, 5),
        features: p.features.filter((f) => f.trim()).slice(0, 4),
        buttonText: "View Product",
        buttonLink: `/products/${p.slug}`,
      }];
    });
  },
  ["home-hero-products"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG, SITE_SETTINGS_TAG], revalidate: ONE_HOUR }
);

/** Active hero slides, in display order. */
export const getHeroSlides = unstable_cache(
  async () => {
    if (!prisma) throw new DatabaseUnavailableError();
    return prisma.heroSlide.findMany({ where: { isActive: true }, orderBy: { order: "asc" } });
  },
  ["hero-slides"],
  { tags: [HERO_SLIDES_TAG], revalidate: ONE_HOUR }
);

/**
 * Up to six categories for the homepage grid, with product counts.
 * Tagged on products as well as categories because the count moves when the
 * catalogue does.
 */
export const getHomeCategories = unstable_cache(
  async () => {
    if (!prisma) throw new DatabaseUnavailableError();
    return prisma.category.findMany({
      where: { isActive: true, slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
      orderBy: { name: "asc" },
      take: 6,
      include: { _count: { select: { products: true } } },
    });
  },
  ["home-categories"],
  { tags: [CATEGORIES_TAG, PRODUCTS_TAG], revalidate: ONE_HOUR }
);

/**
 * Featured, available products for the homepage rail, alphabetically.
 *
 * Dental products are always included, featured flag or not, so the rail
 * shows both live specialties. They get their own share of the eight slots
 * (up to DENTAL_FEATURED_SLOTS) rather than competing with the ophthalmic
 * picks, which would otherwise crowd them out.
 */
const FEATURED_LIMIT = 8;
const DENTAL_FEATURED_SLOTS = 2;

export const getFeaturedProducts = unstable_cache(
  async () => {
    if (!prisma) throw new DatabaseUnavailableError();
    const watermarkIds = await readWatermarkIds();
    const select = { ...LISTING_PRODUCT_SELECT, category: { select: { name: true, slug: true } } };
    const dental = await prisma.product.findMany({
      where: { isAvailable: true, category: { slug: { in: PUBLIC_DENTAL_CATEGORY_SLUGS } } },
      orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
      take: DENTAL_FEATURED_SLOTS,
      select,
    });
    const others = await prisma.product.findMany({
      where: {
        isFeatured: true,
        isAvailable: true,
        id: { notIn: dental.map((p) => p.id) },
        category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
      },
      orderBy: { createdAt: "desc" },
      take: FEATURED_LIMIT - dental.length,
      select,
    });
    return [...dental, ...others]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((p) => withPublicPrice(p, watermarkIds));
  },
  ["home-featured-products"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/**
 * One page of the unfiltered product listing — the only variant a crawler
 * ever requests, and the one worth caching. Filtered and sorted views stay
 * live: caching them would key on an unbounded set of query strings.
 */
export const getDefaultProductListing = unstable_cache(
  async (page: number, pageSize: number) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const watermarkIds = await readWatermarkIds();
    const where = { category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } } };
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: { name: "asc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: { ...LISTING_PRODUCT_SELECT, category: true },
      }),
      prisma.product.count({ where }),
    ]);
    return { products: products.map((p) => withPublicPrice(p, watermarkIds)), total };
  },
  ["default-product-listing"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

// ---------------------------------------------------------------------------
// Brands
//
// There is no Brand table: the manufacturer is a free-text field on Product.
// The brand pages are derived from it so that "Alcon", "Zeiss", "Ellex" each
// get one crawlable, intent-matching landing page without a schema change.
//
// Every spelling of a company folds onto one page, and which page that is comes
// from canonicalBrand() in src/lib/brands.ts rather than from the spelling that
// happens to be read first.
// ---------------------------------------------------------------------------

// updatedAt is the newest updatedAt among the brand's visible products, as an ISO
// string so it survives the JSON round-trip of the cache unchanged.
export type PublicBrand = { name: string; slug: string; productCount: number; updatedAt: string };

const publicProductWhere = {
  isAvailable: true,
  category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } },
} as const;

/**
 * Brands with at least one visible product, alphabetically.
 *
 * Reads name alongside manufacturer, rather than grouping on manufacturer in
 * the database, because productBrand() needs the name to place a product whose
 * manufacturer field is blank. The visible catalogue is well under a hundred
 * rows, so counting them here costs nothing.
 */
export const getPublicBrands = unstable_cache(
  async (): Promise<PublicBrand[]> => {
    if (!prisma) throw new DatabaseUnavailableError();
    const rows = await prisma.product.findMany({
      where: publicProductWhere,
      select: { name: true, manufacturer: true, updatedAt: true },
    });
    const bySlug = new Map<string, PublicBrand>();
    for (const row of rows) {
      const brand = productBrand(row);
      if (!brand) continue;
      const updatedAt = new Date(row.updatedAt).toISOString();
      const existing = bySlug.get(brand.slug);
      if (existing) {
        existing.productCount += 1;
        if (updatedAt > existing.updatedAt) existing.updatedAt = updatedAt;
      } else bySlug.set(brand.slug, { ...brand, productCount: 1, updatedAt });
    }
    return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
  },
  ["public-brands"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** One brand by slug, or null if no visible product carries that manufacturer. */
export async function getBrandBySlug(slug: string): Promise<PublicBrand | null> {
  const brands = await getPublicBrands();
  return brands.find((brand) => brand.slug === slug) ?? null;
}

/**
 * A brand whose products are all unavailable right now, or null. Its page
 * used to 404 the moment the last unit went unavailable, so a URL Google had
 * already crawled (e.g. /brands/quantel-medical) turned into a "Not found
 * (404)" error. The page now stays up, empty and noindexed, and becomes
 * indexable again by itself when a unit is back.
 */
export const getDormantBrandBySlug = unstable_cache(
  async (slug: string): Promise<{ name: string; slug: string } | null> => {
    if (!prisma) throw new DatabaseUnavailableError();
    const rows = await prisma.product.findMany({
      where: { isAvailable: false, category: { slug: { notIn: HIDDEN_CATEGORY_SLUGS } } },
      select: { name: true, manufacturer: true },
    });
    for (const row of rows) {
      const brand = productBrand(row);
      if (brand?.slug === slug) return brand;
    }
    return null;
  },
  ["public-dormant-brand-by-slug"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/**
 * Visible products belonging to the brand `slug`, alphabetically. Filtered in
 * memory rather than by `manufacturer = name` because one brand covers several
 * spellings; the visible catalogue is small enough for that.
 * withPublicPrice() is applied inside the cache boundary — see getProductBySlug.
 */
export const getProductsByBrand = unstable_cache(
  async (slug: string) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const watermarkIds = await readWatermarkIds();
    const products = await prisma.product.findMany({
      where: publicProductWhere,
      orderBy: { name: "asc" },
      select: { ...LISTING_PRODUCT_SELECT, category: { select: { name: true, slug: true } } },
    });
    return products
      .filter((product) => productBrand(product)?.slug === slug)
      .map((p) => withPublicPrice(p, watermarkIds));
  },
  ["public-products-by-brand"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/**
 * Up to `limit` in-stock products for a guide's "Equipment in stock" block,
 * spread across the guide's categories in the order given (one from each
 * category in turn), so a guide covering two device classes shows both.
 *
 * Guides used to link only to category and brand pages; Search Console shows
 * guides are what Google ranks for the business name, so linking them straight
 * to units passes that visit (and the link value) to product pages. Reading
 * live stock rather than hard-coding product URLs means a sold unit drops out
 * by itself instead of leaving a dead link in the article. Withheld brands
 * (see isWithheldFromCatalog) never appear. withPublicPrice() is applied
 * inside the cache boundary — see getProductBySlug.
 */
export const getGuideProducts = unstable_cache(
  async (categorySlugs: string[], limit = 4) => {
    if (!prisma) throw new DatabaseUnavailableError();
    const slugs = categorySlugs.filter((slug) => !HIDDEN_CATEGORY_SLUGS.includes(slug));
    if (slugs.length === 0) return [];
    const watermarkIds = await readWatermarkIds();
    const products = await prisma.product.findMany({
      where: { isAvailable: true, category: { slug: { in: slugs } } },
      orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
      select: { ...LISTING_PRODUCT_SELECT, category: { select: { name: true, slug: true } } },
    });
    const queues = slugs.map((slug) =>
      products.filter((product) => product.category.slug === slug && !isSold(product) && !isWithheldFromCatalog(product))
    );
    const picked: typeof products = [];
    while (picked.length < limit && queues.some((queue) => queue.length > 0)) {
      for (const queue of queues) {
        const next = queue.shift();
        if (next && picked.length < limit) picked.push(next);
      }
    }
    return picked.map((p) => withPublicPrice(p, watermarkIds));
  },
  ["public-guide-products"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** Slugs of every brand page, for generateStaticParams. Returns [] if the database is down (see getPublicProductSlugs). */
export async function getPublicBrandSlugs(): Promise<string[]> {
  try {
    const brands = await getPublicBrands();
    return brands.map((brand) => brand.slug);
  } catch {
    return [];
  }
}

export type CatalogSpecialty = "ophthalmology" | "dental" | "dermatology";

export type CatalogProduct = {
  name: string;
  slug: string;
  /** Set when the item is described somewhere other than /products/<slug>. */
  path?: string;
  brand: string | null;
  category: string;
  summary: string | null;
  image: string | null;
};

/**
 * The equipment listed in a specialty's downloadable PDF catalog
 * (src/app/catalog/[file]/route.ts): what a visitor can buy today, so
 * unavailable and sold units are left out, as are hidden categories and
 * withheld brands (see isWithheldFromCatalog in src/lib/catalogs.ts).
 *
 * Only the fields the catalog prints are returned. Prices are deliberately not
 * among them: a printed or forwarded PDF can't be taken back when a price
 * changes, so the catalog always says "pricing on request".
 */
const getListedCatalogProducts = unstable_cache(
  async (specialty: CatalogSpecialty): Promise<CatalogProduct[]> => {
    if (!prisma) throw new DatabaseUnavailableError();
    const categorySlugs =
      specialty === "dental"
        ? { in: PUBLIC_DENTAL_CATEGORY_SLUGS }
        : { notIn: NON_OPHTHALMOLOGY_CATEGORY_SLUGS };
    const products = await prisma.product.findMany({
      where: { isAvailable: true, category: { isActive: true, slug: categorySlugs } },
      orderBy: [{ category: { name: "asc" } }, { name: "asc" }],
      select: {
        name: true,
        slug: true,
        manufacturer: true,
        images: true,
        shortDesc: true,
        seoDesc: true,
        category: { select: { name: true, slug: true } },
      },
    });
    return products
      .filter((product) => !isSold(product) && !isWithheldFromCatalog(product))
      .map((product) => ({
        name: product.name,
        slug: product.slug,
        brand: productBrand(product)?.name ?? null,
        category: product.category.name,
        summary: product.shortDesc?.trim() || product.seoDesc?.trim() || null,
        image: product.images[0] ?? null,
      }));
  },
  ["public-catalog-products"],
  { tags: [PRODUCTS_TAG, CATEGORIES_TAG], revalidate: ONE_HOUR }
);

/** The listings plus the laser line, which lives in src/content/lasers.ts and not in the database. */
export async function getCatalogProducts(specialty: CatalogSpecialty): Promise<CatalogProduct[]> {
  // Dermatology has no database categories: its catalog is the laser line alone.
  const listed = specialty === "dermatology" ? [] : await getListedCatalogProducts(specialty);
  return [...listed, ...catalogLasers(specialty)];
}
