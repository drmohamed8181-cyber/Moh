// Products whose photos get the MP MedPharma logo stamped on them, stored as a
// JSON array of product ids under one SiteSetting key — like heroProductIds, a
// setting rather than a new column so no database migration is needed.
//
// Off unless an admin turns it on per product: only photos we own or have
// permission to modify should carry our logo. Structured data, the sitemap and
// other feeds keep the original image URLs, so Google (whose Merchant Center
// rejects watermarked product images) always gets the clean photo.
export const WATERMARK_PRODUCTS_KEY = "watermarkProductIds";

export function parseWatermarkProductIds(value: string | null | undefined): Set<string> {
  if (!value) return new Set();
  try {
    const parsed = JSON.parse(value);
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

// Only our own files and Cloudinary uploads can be stamped (the route in
// src/app/api/watermark/[src]/route.ts fetches the original); anything else is
// shown as is.
export function canWatermark(src: string): boolean {
  return (
    (src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/api/") && !src.startsWith("/_next/")) ||
    src.startsWith("https://res.cloudinary.com/")
  );
}

// The original image's URL goes in the path, base64url-encoded, rather than in
// a query string: Next 16's <Image> refuses local sources with a query string
// unless images.localPatterns lists them.
export function watermarkedSrc(src: string): string {
  if (!canWatermark(src)) return src;
  const bytes = new TextEncoder().encode(src);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  const encoded = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `/api/watermark/${encoded}`;
}

// Widths the stamped-photo route will produce: Next's default deviceSizes and
// imageSizes, the only widths <Image> asks a loader for. Fixing the list keeps
// the route from resizing to any width someone puts in a URL.
export const WATERMARK_WIDTHS = [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];

// <Image> loader for stamped photos. The watermark route already resizes and
// compresses with sharp, so it serves each width itself and Vercel's Image
// Optimization isn't involved: stamped photos use none of the Hobby plan's
// 5,000 monthly image transformations, and the CDN keeps every width for a
// year. Unstamped photos keep the default loader.
export function watermarkLoader({ src, width }: { src: string; width: number }): string {
  return `${src}?w=${width}`;
}

// Photos named as a manufacturer's official images (e.g.
// "Zeiss-Cirrus-OCT-5000-Official-HD.jpg") aren't ours to brand, so the admin
// warns before stamping them and "stamp all" leaves them out.
export function looksLikeOfficialPhoto(src: string): boolean {
  return /official/i.test(src.split("/").pop() ?? "");
}
