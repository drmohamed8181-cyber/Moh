// Customer testimonials shown on the homepage and on matching product pages.
//
// Rules for adding one (see AGENTS.md, compliance):
//   - Only real customers, quoted word for word, with their written consent on
//     file. Never edit a quote beyond what the customer approved.
//   - No health or performance claims beyond the manufacturer's labeling.
//   - If the customer has any material connection to the business (relative,
//     employee, free or discounted unit), the testimonial must say so.
//   - Do NOT add Review or AggregateRating structured data for these: Google
//     treats reviews a business publishes about itself as self-serving and
//     ignores or penalises that markup.
//
// `productMatch` uses the same keyword matching as src/content/productContent.ts:
// every keyword must appear in the product name after both are reduced to
// lowercase letters and digits. Leave it out for a testimonial that is only
// shown on the homepage.

export type Testimonial = {
  quote: string;
  name: string;
  practice?: string;
  location: string;
  /** What the customer bought, shown under their name. */
  purchase?: string;
  productMatch?: string[];
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We bought the R5 dental chair from MP MedPharma for our practice, and we're very happy with it. I'd recommend them to other clinics.",
    name: "Dr. Amr A.",
    practice: "Stockton Dental",
    location: "California",
    purchase: "R5 Dental Chair Unit",
    productMatch: ["dentalchair", "r5"],
  },
  {
    // The exact Moria model was not given, so this one is homepage only.
    quote:
      "We purchased a Moria device from MP MedPharma for our surgery center, and we're very satisfied with it.",
    name: "Dr. Magdy Bedda",
    location: "Gleem, Alexandria, Egypt",
  },
];

const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Testimonials whose productMatch keywords all appear in the product name. */
export function testimonialsForProduct(productName: string): Testimonial[] {
  const key = normalise(productName);
  return TESTIMONIALS.filter(
    (t) => t.productMatch && t.productMatch.every((keyword) => key.includes(normalise(keyword)))
  );
}
