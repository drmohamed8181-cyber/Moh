import Link from "next/link";
import { Quote } from "lucide-react";
import type { PublicTestimonial } from "@/lib/testimonials";

// Approved customer quotes. Renders nothing when there are none, so it can be
// placed on any page. Deliberately no Review/AggregateRating JSON-LD: see
// src/lib/testimonials.ts.
export default function Testimonials({
  testimonials,
  heading = "What our customers say",
  className,
}: {
  testimonials: PublicTestimonial[];
  heading?: string;
  className?: string;
}) {
  if (testimonials.length === 0) return null;

  const single = testimonials.length === 1;
  // Two quotes sit centred side by side; three or more fill a three-column grid.
  const layout = single
    ? "max-w-3xl mx-auto"
    : testimonials.length === 2
      ? "max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section className={className} aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-2xl font-bold text-slate-900 text-center mb-8">
        {heading}
      </h2>
      <div className={layout}>
        {testimonials.map((t) => (
          <figure
            key={t.id}
            className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            <Quote className="h-8 w-8 text-blue-600 mb-4" aria-hidden="true" />
            <blockquote className={single ? "text-lg sm:text-xl text-slate-700 leading-relaxed" : "text-slate-700 leading-relaxed"}>
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="block font-semibold text-slate-900">{t.name}</span>
              <span className="block text-slate-500">
                {[t.practice, t.location].filter(Boolean).join(", ")}
              </span>
              {t.purchase && <span className="block text-slate-400 mt-1">Purchased: {t.purchase}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Bought equipment from us?{" "}
        <Link href="/share-your-experience" className="font-medium text-blue-600 hover:underline">
          Share your experience
        </Link>
      </p>
    </section>
  );
}
