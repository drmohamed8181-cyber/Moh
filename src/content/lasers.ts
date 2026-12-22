// Everything the laser pages (/lasers/dental and /lasers/aesthetic) say. Dental
// and aesthetic lasers have separate pages because the buyers are different
// (owner's decision, Dec 22, 2026).
//
// These are MP MedPharma pages. By the owner's decision (Dec 22, 2026) they do
// not promote the manufacturer: no logo, company story, address or link, so
// buyers come to us. The maker is still named once in the fine print, because
// hiding who makes a medical device would mislead buyers.
//
// Models, wavelengths, power and uses come from the FDA 510(k) summaries
// K230047, K250018 and K241791 (checked Dec 22, 2026), NOT from the maker's
// website, which lists wavelengths that are not in the clearances.
//
// Never list here: the thulium laser (K263301), 532 nm, 1550 nm, LASEOVA,
// LUVIASILK, LUVIALUX or Beauty Scan.

import type { CatalogProduct } from "@/lib/publicData";
import { SPECIALTIES } from "@/lib/specialties";

/**
 * Our relationship with the maker. The distribution agreement is NOT signed:
 * do not write "authorized", "official" or "exclusive" until the owner
 * confirms it is, then change this one line.
 */
export const RELATIONSHIP_NOTE =
  "These lasers are manufactured by Gigaalaser Company Ltd. and available through MP MedPharma.";

export type LaserProduct = {
  id: string;
  name: string;
  kind: string;
  /** Slug of the product page. The page links to it only once it is live. */
  slug: string;
  k510: string;
  summary: string;
  /** One line of specifications for the PDF catalog, with no clinical claims. */
  catalogSpecs: string;
  image: { src: string; alt: string; width: number; height: number; note?: string } | null;
  figures: { value: string; label: string }[];
  /** Cleared indications, shortened but never widened. */
  uses: string[];
  /** Selling points, each taken from the 510(k) summary. No comparisons or superlatives. */
  highlights?: { title: string; body: string }[];
  /** Side-by-side table against unnamed lasers. Every cell needs a published source. */
  comparison?: { others: string; rows: { feature: string; ours: string; others: string }[]; note: string };
  /** The cleared indications in full, grouped. Replaces the short `uses` list on the page. */
  procedures?: { group: string; items: string[] }[];
  models: { model: string; detail: string }[];
};

const PRODUCTS = {
  cheese: {
    id: "cheese-ii",
    name: "CHEESE II",
    kind: "Dental diode laser",
    slug: "cheese-ii-dental-diode-laser",
    k510: "K230047",
    summary: "Soft-tissue surgery, periodontal treatment and whitening from one compact, battery-equipped unit with a color touch screen.",
    catalogSpecs: "810 or 980 nm, up to 10 W, continuous or pulsed. Built-in battery, color touch screen.",
    image: {
      src: "/devices/CHEESE-II-Dental-Laser-Official.webp",
      alt: "CHEESE II dental diode laser with touch screen and fiber holder",
      width: 1015,
      height: 1320,
    },
    figures: [
      { value: "810 or 980", label: "nm wavelength" },
      { value: "Up to 10", label: "watts" },
      { value: "1 hour", label: "on battery*" },
    ],
    // From the K230047 summary, sections IV and VI. The battery and fiber lines
    // there describe the whole model family: get the maker to confirm both for
    // the CHEESE II, and what ships in the box, before publishing.
    highlights: [
      {
        title: "Move it between operatories",
        body: "The built-in lithium battery runs for up to an hour of intermittent use* without external power, so one laser can serve more than one room.",
      },
      {
        title: "Fine control over every pulse",
        body: "Work in continuous or pulsed mode, with pulse widths from 25 microseconds to 10 seconds and repetition rates up to 20 kHz.",
      },
      {
        title: "Four fiber sizes",
        body: "The system is cleared with 200, 400, 600 and 800 micron fibers and uses an SMA fiber connector.",
      },
      {
        title: "Choose the wavelength you prefer",
        body: "Order it as 810 nm or 980 nm. The 980 nm version comes with up to 7 or up to 10 watts of output.",
      },
      {
        title: "Simple to run",
        body: "A color touch screen sets the treatment and a foot switch fires it. Fan cooling means there is no water system to maintain.",
      },
      {
        title: "One unit, several services",
        body: "The same clearance covers soft-tissue surgery, periodontal procedures, laser-assisted whitening and temporary relief of minor muscle and joint pain.",
      },
    ],
    // Source: the side-by-side table in the K230047 summary (section VI), which
    // sets the CHEESE II against three cleared dental lasers from two makers;
    // cross-checked with their own summaries, K210367 and K192617. They are not
    // named here at the owner's request. Keep the note: they beat this laser on
    // peak pulse power, and leaving that out would make the table misleading.
    // All of them have batteries, so the battery is shown as equal.
    comparison: {
      others: "Three comparable dental lasers",
      rows: [
        { feature: "Average power", ours: "Up to 10 W", others: "Up to 2, 4 or 7 W" },
        { feature: "Working modes", ours: "Continuous and pulsed", others: "One is pulsed only" },
        { feature: "Fiber sizes", ours: "Four, 200 to 800 micron", others: "One to three, up to 400 micron" },
        { feature: "Cleared for whitening", ours: "Yes", others: "Two of the three" },
        { feature: "Built-in battery", ours: "Yes", others: "Yes" },
      ],
      note: "Source: the comparison of cleared dental diode lasers in FDA 510(k) summary K230047 (2024) and those lasers' own 510(k) summaries. Average power is for the CHEESEII-10B; the 7A and 7B deliver up to 7 W. Two of the other lasers list higher peak power in short pulses (16 W and 20 W). Newer versions may differ.",
    },
    procedures: [
      {
        group: "Soft-tissue surgery",
        items: [
          "Frenectomy and frenotomy",
          "Gingivectomy and gingivoplasty",
          "Operculectomy",
          "Biopsy and excision of lesions",
          "Fibroma removal",
          "Implant recovery",
          "Exposure of unerupted or partially erupted teeth",
          "Vestibuloplasty and papillectomy",
          "Incision and drainage of abscesses",
          "Hemostasis of donor site",
        ],
      },
      {
        group: "Periodontal",
        items: [
          "Sulcular debridement",
          "Laser soft-tissue curettage",
          "Laser-assisted flap surgery",
          "Removal of diseased, infected, inflamed and necrosed soft tissue within the periodontal pocket",
          "Removal of granulation and hyperplastic tissue",
          "Reduction of gingival hypertrophy",
        ],
      },
      {
        group: "Restorative and endodontic",
        items: [
          "Gingival troughing",
          "Crown lengthening",
          "Tissue retraction for impressions",
          "Pulpotomy, and pulpotomy as an adjunct to root canal therapy",
        ],
      },
      {
        group: "Oral lesions",
        items: ["Aphthous ulcers and canker sores", "Herpetic ulcers of the oral mucosa", "Leukoplakia"],
      },
      {
        group: "Whitening",
        items: ["Light activation of bleaching materials", "Laser-assisted whitening of teeth"],
      },
      {
        group: "Pain relief",
        items: ["Topical heating for temporary relief of minor muscle and joint pain and stiffness, minor arthritis pain or muscle spasm"],
      },
    ],
    uses: [
      "Intra- and extra-oral soft-tissue surgery, including frenectomy, gingivectomy, gingival troughing and crown lengthening",
      "Sulcular debridement and laser soft-tissue curettage",
      "Laser-assisted teeth whitening",
    ],
    models: [
      { model: "CHEESEII-7A", detail: "810 nm, up to 7 W" },
      { model: "CHEESEII-7B", detail: "980 nm, up to 7 W" },
      { model: "CHEESEII-10B", detail: "980 nm, up to 10 W" },
    ],
  },
  theia: {
    id: "theia808",
    name: "THEIA808",
    kind: "Diode hair removal laser",
    slug: "theia808-diode-hair-removal-laser",
    k510: "K250018",
    summary: "A tabletop 808 nm laser for hair removal on every skin type.",
    catalogSpecs: "808 nm, 1.44 cm² spot, 1-10 Hz, tabletop.",
    // The maker's website photo is a floor-standing three-wavelength tower; the
    // cleared THEIA808 is a 30 kg tabletop unit. Wait for the right photo.
    image: null,
    figures: [
      { value: "1.44", label: "cm² spot size" },
      { value: "1–10", label: "Hz" },
    ],
    uses: ["Hair removal and permanent hair reduction* on all skin types (Fitzpatrick I–VI), including tanned skin"],
    models: [{ model: "THEIA808", detail: "808 nm, 1.44 cm² spot, 1–10 Hz" }],
  },
  velas: {
    id: "velas",
    name: "VELAS",
    kind: "1470 nm surgical diode laser",
    slug: "velas-1470nm-surgical-diode-laser",
    k510: "K241791",
    summary: "1470 nm systems for laser-assisted lipolysis and endovenous procedures.",
    catalogSpecs: "1470 nm up to 15 W; Pro model adds 980 nm up to 30 W.",
    image: {
      src: "/devices/VELAS-II-Laser-Official.webp",
      alt: "VELAS II tabletop surgical diode laser with touch screen",
      width: 1390,
      height: 857,
      note: "VELAS II shown",
    },
    figures: [
      { value: "1470", label: "nm wavelength" },
      { value: "Up to 15", label: "watts at 1470 nm" },
    ],
    uses: [
      "Laser-assisted lipolysis",
      "Endovenous occlusion of the greater saphenous vein in patients with superficial vein reflux",
    ],
    models: [
      { model: "VELAS II-15D", detail: "1470 nm, up to 15 W" },
      { model: "VELAS Pro-30B15D", detail: "980 nm up to 30 W, 1470 nm up to 15 W" },
    ],
  },
} satisfies Record<string, LaserProduct>;

/** Shown word for word on every entry in comingSoon (owner's instruction). */
export const PENDING_NOTICE = "Pending FDA 510(k) clearance. Not available for sale in the United States.";

export type LaserPage = {
  /** The site section it belongs to; it goes live when that specialty does. */
  specialty: "dental" | "dermatology";
  /** Last part of the address: /lasers/<slug>. */
  slug: string;
  /** Short name used in links, breadcrumbs and quote requests. */
  name: string;
  heading: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  hero: { src: string; alt: string; width: number; height: number };
  products: LaserProduct[];
  /** Name only: no claims, price, quote button or structured data until cleared. */
  comingSoon: string[];
  ctaHeading: string;
};

export const LASER_PAGES: LaserPage[] = [
  {
    specialty: "dental",
    slug: "dental",
    name: "Dental lasers",
    heading: "Surgery, perio and whitening in one compact laser",
    intro: "The CHEESE II is FDA 510(k) cleared for more than 25 soft-tissue procedures and runs on wall power or its own battery. Quoted and supported by MP MedPharma in New Jersey.",
    seoTitle: "CHEESE II Dental Diode Laser for Sale",
    seoDescription:
      "CHEESE II dental diode laser: soft-tissue surgery, perio and whitening, 810 or 980 nm, up to 10 W, with battery. FDA 510(k) K230047. Request a quote.",
    hero: PRODUCTS.cheese.image,
    // The hero already shows the cut-out, so the section uses the studio photo.
    products: [
      {
        ...PRODUCTS.cheese,
        image: {
          src: "/devices/CHEESE-II-Studio-Official.webp",
          alt: "Two CHEESE II dental lasers side by side in a studio",
          width: 844,
          height: 514,
        },
      },
    ],
    comingSoon: ["New multi-wavelength CHEESE II"],
    ctaHeading: "Bring a laser to your dental practice",
  },
  {
    specialty: "dermatology",
    slug: "aesthetic",
    name: "Aesthetic and vein lasers",
    heading: "Aesthetic and vein lasers",
    intro:
      "FDA 510(k) cleared diode lasers for dermatology, aesthetic and vein practices, quoted and supported by MP MedPharma in New Jersey.",
    seoTitle: "Hair Removal, Lipolysis & Vein Lasers for Sale",
    seoDescription:
      "THEIA808 hair removal laser and VELAS 1470 nm lasers for lipolysis and vein procedures. FDA 510(k) cleared, with U.S. sales support from MP MedPharma. Request a quote.",
    hero: PRODUCTS.velas.image,
    products: [PRODUCTS.theia, PRODUCTS.velas],
    // Firelas is sold elsewhere as a therapy laser. It sits here only because
    // it is not dental; decide its page once its cleared uses are known.
    comingSoon: ["Firelas"],
    ctaHeading: "Find the right laser for your practice",
  },
];

/**
 * Pages of specialties that have launched. The aesthetic page waits for the
 * Dermatology section: drop its `comingSoon` flag in src/lib/specialties.ts and
 * the page goes live and joins the sitemap.
 */
export const LIVE_LASER_PAGES = LASER_PAGES.filter(
  (page) => !SPECIALTIES.some((specialty) => specialty.slug === page.specialty && specialty.comingSoon)
);

// The catalogs set every item name and category in title case.
const titleCase = (text: string) => text.replace(/\b[a-z](?=[a-z]{3})/g, (letter) => letter.toUpperCase());

/**
 * The lasers as items for a specialty's PDF catalog. Specifications and the
 * clearance number only: the catalogs carry no indications or clinical claims.
 */
export function catalogLasers(specialty: string): CatalogProduct[] {
  return LIVE_LASER_PAGES.filter((page) => page.specialty === specialty).flatMap((page) =>
    page.products.map((laser) => ({
      name: titleCase(`${laser.name} ${laser.kind}`),
      slug: laser.slug,
      path: `/lasers/${page.slug}`,
      brand: null,
      category: titleCase(page.name),
      summary: `${laser.catalogSpecs} FDA 510(k) ${laser.k510}.`,
      // A one-laser page's hero is the clean cut-out of that laser.
      image: page.products.length === 1 ? page.hero.src : (laser.image?.src ?? null),
    }))
  );
}

/**
 * `confirmed: false` means we hold no document that proves it yet: it shows
 * with a tag on previews and is left out of the live site. Set it to true once
 * there is proof.
 */
export type Claim = { title: string; body: string; confirmed: boolean };

/**
 * Shown beside every laser's key figures and first under "Why buy from us".
 * Set `confirmed` once the maker's terms are in writing, or the owner decides
 * MP MedPharma will honor the three years itself.
 */
export const WARRANTY: Claim = {
  title: "3-year warranty",
  body: "Your laser is covered for three years, and you deal with us, not an overseas factory, if it needs attention.",
  confirmed: false,
};

// The 2009 date belongs to the eye care line: the dental range is new, so this
// must not read as fifteen years of dental supply (same rule as AboutSection).
export const WHY_MP: Claim[] = [
  WARRANTY,
  {
    title: "A U.S. team you can call",
    body: "Our New Jersey team helps you choose, quotes you directly and stays your contact after the sale.",
    confirmed: true,
  },
  {
    title: "Medical equipment since 2009",
    body: "We have supplied ophthalmic equipment to hospitals and eye clinics since 2009, and now serve dental practices too.",
    confirmed: true,
  },
  {
    title: "FDA 510(k) cleared models only",
    body: "Every laser we offer here carries its clearance number, so you can check it before you buy.",
    confirmed: true,
  },
  { title: "Service in the United States", body: "Service and repair through a center in Florida.", confirmed: false },
  { title: "Training and demos", body: "See the laser working before you decide, then train your team on it.", confirmed: false },
];
