// One-off inventory newsletter to every customer record (including the
// business contacts imported in bulk, by the owner's decision of Nov 17, 2026),
// anyone who sent an inquiry (website form or logged email) and newsletter
// subscribers. It is sent from info@ so replies land in the main inbox.
// Content is in src/content/newsletterCampaign.ts.
//
// Compliance: every email carries a working unsubscribe link (recorded in
// EmailOptOut, which every marketing send checks), the business postal
// address (in the template footer) and no prices. Opted-out and internal
// addresses are never mailed, and CampaignSend makes sure each address gets a
// campaign once.
import { safeDb } from "@/lib/prisma";
import { sendMail } from "@/lib/mail";
import { containsPrice, redactPrices } from "@/lib/priceGuard";
import { INFO_EMAIL } from "@/lib/emailSignature";
import { buildProductDigestEmail, type DigestProduct } from "@/lib/productDigest";
import { createUnsubscribeToken } from "@/lib/unsubscribe";
import { isSold } from "@/lib/partnerStock";
import { SITE_URL } from "@/lib/seo";
import { NEWSLETTER_CAMPAIGN } from "@/content/newsletterCampaign";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FROM = `MP MedPharma <${INFO_EMAIL}>`;

/** Our own and our partner's addresses: never part of a customer campaign. */
function isInternal(email: string) {
  return (
    email.endsWith("@mpmedpharma.com") ||
    email.endsWith("@laserlocators.com") ||
    email === "dr.mohamed8181@gmail.com" ||
    email === "mpmedpharma@gmail.com"
  );
}

export function unsubscribeUrl(email: string) {
  return `${SITE_URL}/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}&token=${createUnsubscribeToken(email)}`;
}

export async function getCampaignAudience() {
  const [users, messages, subscribers, optOuts, sent] = await Promise.all([
    safeDb((db) => db.user.findMany({ where: { role: "CUSTOMER" }, select: { email: true } })),
    safeDb((db) => db.contactMessage.findMany({ select: { email: true } })),
    safeDb((db) => db.newsletter.findMany({ select: { email: true } })),
    safeDb((db) => db.emailOptOut.findMany({ select: { email: true } })),
    safeDb((db) => db.campaignSend.findMany({ where: { campaign: NEWSLETTER_CAMPAIGN.id }, select: { email: true } })),
  ]);
  if (!users || !messages || !subscribers || !optOuts || !sent) return null;

  const all = new Set<string>();
  for (const row of [...users, ...messages, ...subscribers]) {
    const email = row.email?.trim().toLowerCase();
    if (email && EMAIL_RE.test(email) && !isInternal(email)) all.add(email);
  }
  const optedOut = new Set(optOuts.map((o) => o.email.trim().toLowerCase()));
  const alreadySent = new Set(sent.map((s) => s.email));
  const eligible = [...all].filter((e) => !optedOut.has(e));
  const pending = eligible.filter((e) => !alreadySent.has(e)).sort();

  return { eligible: eligible.length, optedOut: [...all].filter((e) => optedOut.has(e)).length, sent: alreadySent.size, pending };
}

const PRODUCT_SELECT = {
  name: true,
  slug: true,
  sku: true,
  manufacturer: true,
  shortDesc: true,
  features: true,
  images: true,
  isAvailable: true,
  stockQty: true,
  specifications: true,
  category: { select: { name: true, slug: true } },
} as const;

async function loadProducts(slugs: string[]) {
  const rows = await safeDb((db) => db.product.findMany({ where: { slug: { in: slugs } }, select: PRODUCT_SELECT }));
  const bySlug = new Map((rows ?? []).filter((p) => p.isAvailable && !isSold(p)).map((p) => [p.slug, p]));
  return slugs.flatMap((slug) => {
    const p = bySlug.get(slug);
    if (!p) return [];
    const specs = (p.specifications as Record<string, string> | null) ?? null;
    const product: DigestProduct = {
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      category: p.category?.name ?? null,
      manufacturer: p.manufacturer,
      shortDescription: p.shortDesc ? redactPrices(p.shortDesc) : p.shortDesc,
      features: p.features.filter((f) => !containsPrice(f)),
      images: NEWSLETTER_CAMPAIGN.hideImageSlugs.includes(p.slug) ? [] : p.images,
      isAvailable: p.isAvailable,
      stock: p.stockQty,
      isFeatured: p.slug === NEWSLETTER_CAMPAIGN.featuredSlug,
      specifications: specs
        ? Object.fromEntries(Object.entries(specs).filter(([k, v]) => !containsPrice(k) && !containsPrice(String(v)) && !/price|cost/i.test(k)))
        : null,
    };
    return [product];
  });
}

export async function buildCampaignEmail(email: string) {
  const [newProducts, updatedProducts] = await Promise.all([
    loadProducts([NEWSLETTER_CAMPAIGN.featuredSlug, ...NEWSLETTER_CAMPAIGN.newSlugs]),
    loadProducts(NEWSLETTER_CAMPAIGN.updatedSlugs),
  ]);
  return buildProductDigestEmail({
    newProducts,
    updatedProducts,
    baseUrl: SITE_URL,
    unsubscribeUrl: unsubscribeUrl(email),
    issueDate: new Date(),
    mode: "announcement",
  });
}

async function sendOne(email: string) {
  const { subject, html, text } = await buildCampaignEmail(email);
  const unsub = unsubscribeUrl(email);
  return sendMail({
    to: email,
    from: FROM,
    replyTo: INFO_EMAIL,
    subject,
    html,
    text,
    headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Most newsletter emails sent in any 24 hours. The email provider's free plan
 * allows 100 emails a day in total, shared with contact-form and inquiry
 * emails; on Nov 17, 2026 a 236-email campaign used it all up. Keeping
 * campaigns to 60 a day leaves room for customer emails.
 */
export const DAILY_CAMPAIGN_CAP = 60;

/** Campaign emails (any campaign) sent in the last 24 hours. */
async function campaignSendsLast24h() {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  return safeDb((db) => db.campaignSend.count({ where: { sentAt: { gte: since } } }));
}

/** Sends the campaign to up to `limit` people who haven't had it yet, never
 * going over DAILY_CAMPAIGN_CAP in 24 hours. */
export async function sendCampaignBatch(limit: number) {
  const [audience, sentToday] = await Promise.all([getCampaignAudience(), campaignSendsLast24h()]);
  if (!audience || sentToday === null) return null;
  const allowance = Math.max(DAILY_CAMPAIGN_CAP - sentToday, 0);
  if (allowance === 0) {
    return { sent: 0, failed: 0, remaining: audience.pending.length, capReached: true };
  }
  let sent = 0;
  let failed = 0;
  for (const email of audience.pending.slice(0, Math.min(limit, allowance))) {
    const ok = await sendOne(email);
    if (ok) {
      sent += 1;
      await safeDb((db) => db.campaignSend.create({ data: { campaign: NEWSLETTER_CAMPAIGN.id, email } }));
    } else {
      failed += 1;
    }
    await sleep(550); // stay under the email provider's rate limit
  }
  const remaining = Math.max(audience.pending.length - sent, 0);
  return { sent, failed, remaining, capReached: remaining > 0 && sentToday + sent >= DAILY_CAMPAIGN_CAP };
}

/** A copy to the business inbox, so the owner sees exactly what customers will get. */
export async function sendCampaignTest() {
  return sendOne(INFO_EMAIL);
}
