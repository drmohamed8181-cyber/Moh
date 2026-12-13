import { Metadata } from "next";
import TestimonialForm from "@/components/shop/TestimonialForm";

export const metadata: Metadata = {
  title: "Share Your Experience",
  description: "Bought equipment from MP MedPharma? Tell other clinics about your experience.",
  alternates: { canonical: "/share-your-experience" },
  // A form page with no content of its own: keep it out of search results.
  robots: { index: false, follow: true },
};

export default function ShareYourExperiencePage() {
  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Share your experience</h1>
        <p className="mt-3 text-slate-600">
          Bought equipment from us? A few words about your experience help other clinics choose with confidence.
          We review every testimonial before it appears on our website.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <TestimonialForm />
        </div>
      </div>
    </div>
  );
}
