// Everything the Gigaa Laser profile page (/brands/gigaa-laser) says.
//
// Sources, checked December 22, 2026:
// - FDA 510(k) summaries K230047, K242755, K250018 and K241791. Models,
//   wavelengths, power and indications are taken from these, NOT from Gigaa's
//   website, which describes some products with wavelengths that are not in the
//   clearance (e.g. CHEESE II at 450/650/810/1064 nm, Theia at 755/808/1064 nm).
// - FDA registration and listing database, FEI 3017181358.
// - gigaamedical.com for the 2005 founding date and ISO 13485.
//
// Never list here: the thulium laser (K263301), 532 nm, 1550 nm, LASEOVA,
// LUVIASILK, LUVIALUX or Beauty Scan.

/**
 * How the page describes our relationship with Gigaa. The distribution
 * agreement is NOT signed: do not use "authorized", "official" or "exclusive"
 * until the owner confirms it is, then change this one line.
 */
export const GIGAA_RELATIONSHIP = "Available through MP MedPharma";

export const GIGAA_SLUG = "gigaa-laser";

/**
 * A statement on the page. `confirmed: false` means we hold no document that
 * proves it yet: it shows with a "Confirm before publishing" tag on previews
 * and is left out of the production site. Set it to true once there is proof.
 */
export type Claim = { title: string; body: string; confirmed: boolean };

export const WHY_GIGAA: Claim[] = [
  {
    title: "Medical lasers since 2005",
    body: "Gigaa has designed and manufactured medical diode lasers in Wuhan, China since 2005.",
    confirmed: true,
  },
  {
    title: "FDA 510(k) cleared models",
    body: "Every available model on this page is covered by an FDA 510(k) clearance, with its number shown so you can look it up.",
    confirmed: true,
  },
  {
    title: "ISO 13485 quality system",
    body: "Gigaa states that its quality management system is certified to ISO 13485:2016, the medical device standard.",
    confirmed: true,
  },
  {
    title: "CE marked (CE 0197)",
    body: "CE certification for the European market under notified body number 0197.",
    confirmed: false,
  },
  {
    title: "3-year warranty",
    body: "Gigaa lasers are covered by a 3-year manufacturer warranty.",
    confirmed: false,
  },
  {
    title: "U.S. service center",
    body: "Service and repair through a U.S. service center in Florida.",
    confirmed: false,
  },
];

// The 2009 date belongs to the eye care line: the dental range is new, so this
// must not read as fifteen years of dental supply (same rule as AboutSection).
export const WHY_MP: Claim[] = [
  {
    title: "U.S.-based sales and support",
    body: "Talk to our New Jersey team before and after you buy, in your own time zone.",
    confirmed: true,
  },
  {
    title: "Medical equipment since 2009",
    body: "We have supplied ophthalmic equipment to hospitals and eye clinics since 2009, and now serve dental practices too.",
    confirmed: true,
  },
  { title: "Training", body: "Training for your clinical team on the laser you buy.", confirmed: false },
  { title: "Warranty handling", body: "We handle warranty requests with the manufacturer for you.", confirmed: false },
  { title: "Demos", body: "See the laser working before you decide.", confirmed: false },
];

export type GigaaProduct = {
  id: string;
  name: string;
  /** Slug of the product page. The card links to it only once that page is live. */
  slug: string;
  kind: string;
  k510: string[];
  image: {
    src: string;
    alt: string;
    note?: string;
    /** Panel colour behind a photo with its own studio backdrop, so no box shows. */
    backdrop?: string;
  } | null;
  /** Cleared indications, shortened but never widened. */
  indications: string[];
  models: { model: string; detail: string }[];
};

export const GIGAA_LINES: { id: string; heading: string; intro: string; products: GigaaProduct[] }[] = [
  {
    id: "dental",
    heading: "Dental",
    intro: "A compact diode laser for soft-tissue dentistry.",
    products: [
      {
        id: "cheese-ii",
        name: "CHEESE II Dental Diode Laser",
        slug: "gigaa-cheese-ii-dental-diode-laser",
        kind: "Dental diode laser",
        k510: ["K230047"],
        image: {
          src: "/devices/Gigaa-CHEESE-II-Official.jpg",
          alt: "Gigaa CHEESE II dental diode laser with touch screen and fiber holder",
          backdrop: "linear-gradient(#d6d4d9, #dcdadd 40%, #cbc9cc)",
        },
        indications: [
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
    ],
  },
  {
    id: "dermatology",
    heading: "Dermatology, aesthetics and vein",
    intro: "Diode lasers for hair removal, laser-assisted lipolysis and endovenous procedures.",
    products: [
      {
        id: "theia808",
        name: "THEIA808 Diode Hair Removal Laser",
        slug: "gigaa-theia808-diode-hair-removal-laser",
        kind: "Hair removal laser",
        k510: ["K250018"],
        // Gigaa's website photo is a floor-standing three-wavelength tower; the
        // cleared THEIA808 is a 30 kg tabletop 808 nm unit. Wait for its photo.
        image: null,
        indications: [
          "Hair removal and permanent hair reduction* on all skin types (Fitzpatrick I–VI), including tanned skin",
        ],
        models: [{ model: "THEIA808", detail: "808 nm, 1.44 cm² spot, 1–10 Hz" }],
      },
      {
        id: "velas",
        name: "VELAS 1470 nm Surgical Diode Laser",
        slug: "gigaa-velas-1470nm-surgical-diode-laser",
        kind: "Surgical diode laser",
        k510: ["K241791"],
        image: {
          src: "/devices/Gigaa-VELAS-II-Official.jpg",
          alt: "Gigaa VELAS II tabletop diode laser with touch screen",
          note: "VELAS II shown",
        },
        indications: [
          "Laser-assisted lipolysis",
          "Endovenous occlusion of the greater saphenous vein in patients with superficial vein reflux",
        ],
        models: [
          { model: "VELAS II-15D", detail: "1470 nm, up to 15 W" },
          { model: "VELAS Pro-30B15D", detail: "980 nm up to 30 W, 1470 nm up to 15 W" },
        ],
      },
    ],
  },
];

/** Shown word for word on every product in GIGAA_COMING_SOON (owner's instruction). */
export const PENDING_NOTICE = "Pending FDA 510(k) clearance. Not available for sale in the United States.";

/** Name only: no claims, price, quote button or structured data until cleared. */
export const GIGAA_COMING_SOON = ["New multi-wavelength CHEESE II", "Firelas"];

export const GIGAA_FACTS: { label: string; value: string }[] = [
  { label: "Manufacturer", value: "Gigaalaser Company Ltd." },
  { label: "Location", value: "B15-8F, Wuhan Hi-Tech Medical Device Park, #818 Gaoxin Road, Wuhan, Hubei, China" },
  { label: "Medical lasers since", value: "2005" },
  { label: "FDA establishment registration", value: "FEI 3017181358" },
];

export const fdaClearanceUrl = (k510: string) =>
  `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=${k510}`;
