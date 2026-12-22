// Everything the laser line page (/lasers) says.
//
// This is an MP MedPharma page. By the owner's decision (Dec 22, 2026) it does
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
  image: { src: string; alt: string; width: number; height: number; note?: string } | null;
  figures: { value: string; label: string }[];
  /** Cleared indications, shortened but never widened. */
  uses: string[];
  models: { model: string; detail: string }[];
};

export const LASERS: LaserProduct[] = [
  {
    id: "cheese-ii",
    name: "CHEESE II",
    kind: "Dental diode laser",
    slug: "cheese-ii-dental-diode-laser",
    k510: "K230047",
    summary: "A compact chairside laser for soft-tissue dentistry, with a large touch screen.",
    image: {
      src: "/devices/CHEESE-II-Dental-Laser-Official.webp",
      alt: "CHEESE II dental diode laser with touch screen and fiber holder",
      width: 1015,
      height: 1320,
    },
    figures: [
      { value: "810 or 980", label: "nm wavelength" },
      { value: "Up to 10", label: "watts" },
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
  {
    id: "theia808",
    name: "THEIA808",
    kind: "Diode hair removal laser",
    slug: "theia808-diode-hair-removal-laser",
    k510: "K250018",
    summary: "A tabletop 808 nm laser for hair removal on every skin type.",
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
  {
    id: "velas",
    name: "VELAS",
    kind: "1470 nm surgical diode laser",
    slug: "velas-1470nm-surgical-diode-laser",
    k510: "K241791",
    summary: "1470 nm systems for laser-assisted lipolysis and endovenous procedures.",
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
];

/** Shown word for word on every entry in COMING_SOON (owner's instruction). */
export const PENDING_NOTICE = "Pending FDA 510(k) clearance. Not available for sale in the United States.";

/** Name only: no claims, price, quote button or structured data until cleared. */
export const COMING_SOON = ["New multi-wavelength CHEESE II", "Firelas"];

/**
 * `confirmed: false` means we hold no document that proves it yet: it shows
 * with a tag on previews and is left out of the live site. Set it to true once
 * there is proof.
 */
export type Claim = { title: string; body: string; confirmed: boolean };

// The 2009 date belongs to the eye care line: the dental range is new, so this
// must not read as fifteen years of dental supply (same rule as AboutSection).
export const WHY_MP: Claim[] = [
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
  { title: "3-year warranty", body: "Covered for three years, with requests handled through us.", confirmed: false },
  { title: "Service in the United States", body: "Service and repair through a center in Florida.", confirmed: false },
  { title: "Training and demos", body: "See the laser working before you decide, then train your team on it.", confirmed: false },
];
