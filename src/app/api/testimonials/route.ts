import { NextRequest, NextResponse } from "next/server";
import { safeDb } from "@/lib/prisma";
import { sendMail } from "@/lib/mail";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { escapeHtml } from "@/lib/utils";
import { LIMITS } from "@/lib/testimonials";

const NOTIFY_EMAIL = process.env.CONTACT_NOTIFY_EMAIL || process.env.PRODUCT_SUBMISSION_NOTIFY_EMAIL || "dr.mohamed8181@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const field = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

// A customer's testimonial. It is saved as PENDING and appears nowhere on the
// site until the owner approves it in Admin → Testimonials.
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`testimonial:${ip}`, 3, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  // Honeypot: a field people never see. Bots that fill it get a normal-looking
  // success so they don't retry, and nothing is saved.
  if (field(body.website, 200)) return NextResponse.json({ success: true });

  const quote = field(body.quote, LIMITS.quote);
  const name = field(body.name, LIMITS.name);
  const email = field(body.email, LIMITS.email);
  const practice = field(body.practice, LIMITS.practice);
  const location = field(body.location, LIMITS.location);
  const purchase = field(body.purchase, LIMITS.purchase);

  if (quote.length < 10 || !name || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please add your name, a valid email and your testimonial." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Please confirm we may publish your testimonial and name." }, { status: 400 });
  }
  // Links are the usual spam payload and have no place in a testimonial.
  if (/https?:\/\/|www\./i.test(`${quote} ${name} ${practice} ${location} ${purchase}`)) {
    return NextResponse.json({ error: "Please remove links from your testimonial." }, { status: 400 });
  }

  const saved = await safeDb((db) => db.testimonial.create({
    data: {
      quote, name, email,
      practice: practice || null,
      location: location || null,
      purchase: purchase || null,
      consent: true,
      status: "PENDING",
      source: "CUSTOMER",
    },
  }));
  if (!saved) return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });

  try {
    await sendMail({
      to: NOTIFY_EMAIL,
      internal: true,
      replyTo: email,
      subject: `New testimonial to review: ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;">
          <h2 style="color:#0a2540;">New testimonial waiting for your approval</h2>
          <p style="color:#555;">It is not on the website. Approve, edit or delete it in Admin → Testimonials.</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:4px 12px 4px 0;color:#667;">Name</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#667;">Email</td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#667;">Practice</td><td>${escapeHtml(practice || "—")}</td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#667;">Location</td><td>${escapeHtml(location || "—")}</td></tr>
            <tr><td style="padding:4px 12px 4px 0;color:#667;">Purchased</td><td>${escapeHtml(purchase || "—")}</td></tr>
          </table>
          <p style="white-space:pre-line;color:#333;line-height:1.6;border-left:3px solid #2563eb;padding-left:12px;">${escapeHtml(quote)}</p>
          <p><a href="https://www.mpmedpharma.com/admin/testimonials">Review in Admin → Testimonials</a></p>
        </div>`,
      text: `New testimonial waiting for your approval (not on the website yet).\n\nName: ${name}\nEmail: ${email}\nPractice: ${practice || "—"}\nLocation: ${location || "—"}\nPurchased: ${purchase || "—"}\n\n${quote}\n\nReview: https://www.mpmedpharma.com/admin/testimonials`,
    });
  } catch (error) {
    // The testimonial is saved; a failed notification must not lose it.
    console.error("Failed to send testimonial notification", error);
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
