// The current one-off inventory newsletter, sent from Admin → Newsletter.
// Change `id` for each new campaign: recipients already sent a campaign id
// never get that id again. Products are listed by slug and read live at send
// time; any that are no longer available (or sold) are left out automatically.
// Prices are never included (site rule: no prices in customer email).

export const NEWSLETTER_CAMPAIGN = {
  id: "2026-12-inventory",
  title: "December 2026 inventory update",
  featuredSlug: "alcon-centurion-vision-system",
  newSlugs: [
    "zeiss-cirrus-oct-6000-angioplex",
    "sonomed-vupad-a-scan",
    "moria-epi-k-handpiece-metal-ring",
    "lumenis-selecta-smart-duet-slt-yag",
    "lumenis-selecta-duet-slt-yag-laser-gen-1",
  ],
  updatedSlugs: [
    "nidek-opd-scan-iii-ark-topographer",
    "zeiss-visulas-combi-yag-iii-532s-laser",
    "zeiss-clarus-500-fundus-camera",
    "iridex-cyclo-g6-laser",
    "moria-evolution-3-microkeratome-console",
  ],
  // The Cirrus 6000 listing shows a Cirrus 5000 photo; leave it out of the
  // email until a verified 6000 photo is on the listing.
  hideImageSlugs: ["zeiss-cirrus-oct-6000-angioplex"],
};
