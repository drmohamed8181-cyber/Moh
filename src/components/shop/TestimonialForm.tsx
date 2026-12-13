"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";

const INPUT =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-200";

const EMPTY = { name: "", email: "", practice: "", location: "", purchase: "", quote: "", website: "" };

// Public "share your experience" form. Submissions are saved as pending and
// shown on the site only after the owner approves them.
export default function TestimonialForm() {
  const [form, setForm] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!consent) { setError("Please confirm we may publish your testimonial and name."); return; }
    setStatus("loading");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("success");
      setForm(EMPTY);
      setConsent(false);
    } catch (err) {
      setError((err as Error).message);
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" aria-hidden="true" />
        <p className="mt-3 text-lg font-semibold text-gray-900">Thank you for sharing your experience</p>
        <p className="mt-1 text-sm text-gray-600">We review every testimonial before it appears on our website.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="t-name" className="mb-1.5 block text-sm font-medium text-gray-700">Your name, as it should appear *</label>
          <input id="t-name" required maxLength={100} value={form.name} onChange={set("name")} className={INPUT} placeholder="e.g. Dr. Jane S." autoComplete="name" />
        </div>
        <div>
          <label htmlFor="t-email" className="mb-1.5 block text-sm font-medium text-gray-700">Email (never published) *</label>
          <input id="t-email" type="email" required maxLength={200} value={form.email} onChange={set("email")} className={INPUT} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="t-practice" className="mb-1.5 block text-sm font-medium text-gray-700">Practice or clinic</label>
          <input id="t-practice" maxLength={120} value={form.practice} onChange={set("practice")} className={INPUT} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="t-location" className="mb-1.5 block text-sm font-medium text-gray-700">City and country or state</label>
          <input id="t-location" maxLength={120} value={form.location} onChange={set("location")} className={INPUT} />
        </div>
      </div>
      <div>
        <label htmlFor="t-purchase" className="mb-1.5 block text-sm font-medium text-gray-700">Equipment you bought from us</label>
        <input id="t-purchase" maxLength={120} value={form.purchase} onChange={set("purchase")} className={INPUT} />
      </div>
      <div>
        <label htmlFor="t-quote" className="mb-1.5 block text-sm font-medium text-gray-700">Your experience *</label>
        <textarea id="t-quote" required rows={5} maxLength={1000} value={form.quote} onChange={set("quote")} className={`${INPUT} resize-y`} />
      </div>
      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="t-website">Website</label>
        <input id="t-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>
      <label className="flex items-start gap-3 text-sm text-gray-700">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300" />
        <span>
          I am a customer of MP MedPharma, this is my own honest experience, and I agree that MP MedPharma may publish it on its
          website with my name, practice and location as entered above. My email stays private (see our{" "}
          <Link href="/privacy" className="text-primary-600 underline">privacy policy</Link>).
        </span>
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={status === "loading"} className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60">
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Send my testimonial
      </button>
      <p className="text-xs text-gray-500">Every testimonial is reviewed before it appears on the website.</p>
    </form>
  );
}
