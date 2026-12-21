// Buying and selling guides: the content-marketing half of getting found.
//
// Each guide targets a question buyers actually type into a search engine and
// links back into the catalogue (brand and category pages, the sell-your-
// product form). They are plain data rendered by src/app/(shop)/guides so a
// new guide is a new entry here, nothing more. Keep every claim general and
// true of the device class; specific specifications belong on product pages.

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  /** Meta description and card blurb; keep under ~160 characters. */
  description: string;
  /** ISO date, shown on the page and used in Article markup. */
  publishedAt: string;
  intro: string;
  sections: GuideSection[];
  /** Internal links shown at the end of the guide. */
  related: { label: string; href: string }[];
  /**
   * Show the "Get an offer" sell form at the end of the guide. Search Console
   * (Nov 2026) shows Google ranks the selling guides, not /sell-your-product,
   * for "sell ophthalmic equipment" searches, so sellers can ask for an offer
   * right where they land.
   */
  sellForm?: boolean;
  /**
   * Category slugs whose in-stock units are shown at the end of the guide,
   * with links to those categories and to the brands of the units shown.
   * Read live from the catalogue, so sold units drop out by themselves.
   */
  inStock?: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "refurbished-vs-new-ophthalmic-equipment",
    inStock: ["phaco-vitrectomy", "yag-lasers", "diagnostic-equipment"],
    title: "Refurbished vs New Ophthalmic Equipment: What Actually Differs",
    description:
      "What certified refurbished really means for phaco systems, lasers and OCT, where the savings come from, and when buying new is still the right call.",
    publishedAt: "2026-09-12",
    intro:
      "Most practices buying a phaco system, a laser or an OCT weigh the same question: is a certified refurbished unit a smart saving or a false economy? The honest answer depends on the device class, the age of the platform and who did the refurbishment. This guide lays out the differences that matter.",
    sections: [
      {
        heading: "What \"certified refurbished\" should mean",
        paragraphs: [
          "A refurbished unit is a pre-owned device that has been inspected, serviced, had worn or consumable parts replaced, been recalibrated and been tested against the manufacturer's performance specifications before resale. \"Certified\" adds a documented record of that work, a warranty and a stated service history.",
          "The word alone guarantees nothing. Ask for the checklist that was followed, the parts that were replaced, the calibration report and the name of the engineer or service organisation. A supplier who cannot produce those documents is selling a used device, not a refurbished one.",
        ],
      },
      {
        heading: "Where the savings come from",
        paragraphs: [
          "Ophthalmic capital equipment loses a large share of its list price in the first years of ownership while its clinical performance barely changes. A phaco platform or a YAG laser from a well-supported product line does the same job in year six as in year one, provided it has been maintained. Refurbished pricing captures that gap.",
          "The saving is largest on mature platforms with wide installed bases, because parts, consumables and trained engineers are plentiful. It is smallest on newly released systems, where the used market is thin and the manufacturer still controls most of the service.",
        ],
      },
      {
        heading: "When new is still the right call",
        paragraphs: [
          "Buy new when the procedure you want to offer depends on a capability that only the current generation provides, when the manufacturer has ended parts support for the prior generation, or when your payer or hospital contracts require a current-model device with a full manufacturer warranty.",
          "Buy refurbished when the platform is mature, the consumables are the same as for the new model, and the difference in price funds something else your practice needs, whether that is a second operating room, a diagnostic device or staff training.",
        ],
      },
      {
        heading: "Questions to ask any supplier",
        paragraphs: ["Before you sign, get written answers to the following. The answers separate a serious refurbisher from a broker."],
        bullets: [
          "What is the manufacturing date and the hours or shot count on the unit?",
          "Which parts were replaced during refurbishment, and are they OEM?",
          "Who performed the calibration, and can I see the report?",
          "What does the warranty cover, for how long, and who services the unit locally?",
          "Are consumables, handpieces, footswitches and software licences included?",
        ],
      },
      {
        heading: "How MP MedPharma handles it",
        paragraphs: [
          "Every unit we list ships with its documented service history and warranty coverage. Pricing is quoted per unit because condition, configuration and included accessories differ. If you are replacing equipment, we also make offers on the device you are retiring.",
        ],
      },
    ],
    related: [
      { label: "Browse all equipment", href: "/products" },
      { label: "Shop by brand", href: "/brands" },
      { label: "Sell your used equipment", href: "/sell-your-product" },
    ],
  },
  {
    slug: "buying-a-used-excimer-laser-checklist",
    inStock: ["excimer-lasers"],
    title: "What to Check Before Buying a Used Excimer Laser",
    description:
      "A practical checklist for pre-owned excimer and femtosecond refractive lasers: shot counts, gas and optics, software licences, room requirements and service support.",
    publishedAt: "2026-09-12",
    intro:
      "A refractive laser is the most demanding pre-owned purchase in ophthalmology. It is expensive to move, sensitive to its environment, and its value depends on parts that wear invisibly. This checklist covers what to verify before committing to a used excimer or femtosecond system.",
    sections: [
      {
        heading: "Usage history and consumable status",
        paragraphs: [
          "Excimer lasers age by use, not by calendar. Ask for the total pulse or procedure count and for the dates and counts at which the optics, the gas fill and the laser head or cavity were last serviced. Those components have finite lives, and a unit close to a major service interval is worth considerably less than one just past it.",
          "For femtosecond systems, ask the same about the laser source and the patient-interface consumables the platform requires, and confirm that those consumables are still manufactured and available to you.",
        ],
      },
      {
        heading: "Software, licences and treatment profiles",
        paragraphs: [
          "Many refractive platforms license treatment types separately: wavefront-guided, topography-guided, custom or cross-linking profiles may each require an activation that is tied to the unit or to the original owner. Confirm which licences transfer with the sale and which the manufacturer will require you to buy again.",
          "Check the software version against the current release and ask whether the unit is still eligible for updates. A platform frozen on old software may work perfectly and still block you from the treatments you plan to advertise.",
        ],
      },
      {
        heading: "Room, power and environment",
        paragraphs: [
          "Refractive lasers specify temperature and humidity ranges, air handling, floor loading and electrical supply. The unit you buy will only perform as tested if your room meets them. Get the site-preparation guide for the exact model and have your facility engineer sign it off before delivery, not after.",
        ],
      },
      {
        heading: "Diagnostics that must travel with the laser",
        paragraphs: [
          "A refractive workflow is a system: a topographer or aberrometer, a planning station and the laser itself. Confirm that the diagnostic device included, or the one you already own, is supported by the laser's software version. Buying a laser without its planning chain leaves you with an expensive light source.",
        ],
      },
      {
        heading: "Installation, calibration and support",
        paragraphs: ["Agree the following in writing before payment:"],
        bullets: [
          "Who de-installs, crates, ships and re-installs the unit, and who insures it in transit.",
          "Who performs the post-installation calibration and acceptance test, and against which specification.",
          "What the warranty covers and the response time for a service call at your location.",
          "Where spare parts come from and how long the manufacturer will continue supplying them.",
          "Whether clinical or application training for your surgeons and technicians is included.",
        ],
      },
      {
        heading: "Seeing it work",
        paragraphs: [
          "Ask to see the fluence and beam-profile checks the platform performs at start-up. MP MedPharma provides the service documentation for every unit we sell, so those checks can be reviewed before the purchase, not after delivery.",
        ],
      },
    ],
    related: [
      { label: "Alcon equipment", href: "/brands/alcon" },
      { label: "Browse all equipment", href: "/products" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "alcon-centurion-vs-infiniti",
    inStock: ["phaco-vitrectomy"],
    title: "Alcon Centurion vs Infiniti: What Changed and Which to Buy",
    description:
      "How the Alcon Centurion Vision System differs from the Infiniti it replaced, what the changes mean in surgery, and why the Infiniti still makes sense for some practices.",
    publishedAt: "2026-09-12",
    intro:
      "The Infiniti Vision System was the workhorse phaco platform of its generation, and the Centurion Vision System is its successor. Practices weighing a certified refurbished unit of either regularly ask us what the real differences are. Here is a plain summary.",
    sections: [
      {
        heading: "Fluidics: the central change",
        paragraphs: [
          "The Infiniti uses gravity-fed irrigation: the bottle height sets the pressure, and the surgeon manages chamber stability by adjusting it. The Centurion introduced Active Fluidics, which regulates intraocular pressure to a target the surgeon sets rather than relying on bottle height. In practice that means a more stable anterior chamber, especially at higher vacuum settings, and less surge after occlusion breaks.",
          "For high-volume cataract surgeons this is the reason to move to the Centurion. For surgeons comfortable with gravity fluidics and lower vacuum settings, the Infiniti still delivers excellent results.",
        ],
      },
      {
        heading: "Handpieces and ultrasound",
        paragraphs: [
          "Both platforms use torsional ultrasound through the OZil handpiece, which is one reason Infiniti units remained in service so long. The Centurion pairs it with its fluidics system and with a balanced tip design intended to make torsional motion more efficient. The handpiece ecosystem overlaps, but confirm which handpieces and tips are included with any unit you consider, because they represent a meaningful share of the value.",
        ],
      },
      {
        heading: "Interface, cassettes and consumables",
        paragraphs: [
          "The Centurion's console, footpedal and wireless remote were redesigned, and its fluidic management system uses its own cassette. Consumable costs and availability differ between the two platforms and should be part of the comparison: a lower purchase price on one unit can be offset by higher per-case consumable spend on the other.",
        ],
      },
      {
        heading: "Which to buy",
        paragraphs: [
          "Choose the Centurion if chamber stability at high vacuum, dense-nucleus efficiency and a current consumable ecosystem matter more than purchase price. Choose the Infiniti if you want a proven torsional platform at a lower entry cost, your case mix is routine, and you have reliable access to service and consumables for it.",
          "Either way, insist on the documented service history and the included handpieces before you buy. Both are available from MP MedPharma as certified refurbished units when in stock, with warranty coverage.",
        ],
      },
    ],
    related: [
      { label: "Alcon equipment", href: "/brands/alcon" },
      { label: "Browse all equipment", href: "/products" },
      { label: "Refurbished vs new equipment", href: "/guides/refurbished-vs-new-ophthalmic-equipment" },
    ],
  },
  {
    slug: "how-to-sell-used-ophthalmic-equipment",
    inStock: ["phaco-vitrectomy", "diagnostic-equipment", "yag-lasers"],
    sellForm: true,
    // Kept distinct from the sell page's title (see sell-your-product/page.tsx):
    // this page answers the valuation question, the sell page takes the offer.
    title: "What Is Used Ophthalmic Equipment Worth? A Valuation Guide",
    description:
      "What sets the value of a used phaco system, laser or OCT, which documents raise a dealer's offer, and how de-installation and shipping work when you sell.",
    publishedAt: "2026-09-12",
    intro:
      "Upgrading a laser or a phaco platform usually leaves a working device in the corner of a room. Sold well, it funds a meaningful part of the replacement. This guide explains how dealers value used ophthalmic equipment and what you can do to get a better offer.",
    sections: [
      {
        heading: "What drives the offer",
        paragraphs: ["Three things set the price of a pre-owned ophthalmic device:"],
        bullets: [
          "Platform and generation: current or last-generation systems with active manufacturer support sell for far more than discontinued ones.",
          "Condition and usage: shot counts, procedure counts, service history and cosmetic condition all count, and a recent preventive-maintenance visit raises the offer.",
          "Completeness: handpieces, footswitches, remotes, tables, software licences and manuals. Missing accessories are deducted at replacement cost.",
        ],
      },
      {
        heading: "Documents that raise the offer",
        paragraphs: [
          "Gather the original purchase invoice, service records and calibration reports, the software version and licence details, and clear photographs of the unit, its screen at start-up and every accessory. A device with a complete file is worth more because the buyer can resell it as certified refurbished rather than as-is.",
        ],
      },
      {
        heading: "Selling to a dealer vs selling privately",
        paragraphs: [
          "A private sale to another practice can bring a higher headline price, but you carry the de-installation, shipping, warranty expectations and the risk that the buyer's room is not ready. A dealer offer is lower but firm: the dealer handles logistics, takes the device as it is and pays on collection. For most practices the dealer route costs less time and risk than the difference in price.",
        ],
      },
      {
        heading: "De-installation and shipping",
        paragraphs: [
          "Lasers and phaco systems should be de-installed by a trained engineer, crated in the manufacturer's recommended way and shipped insured. Agree in writing who arranges and pays for each step, and when ownership and risk transfer. Do not let a device leave the building without a signed collection note.",
        ],
      },
      {
        heading: "How our equipment acquisition program works",
        paragraphs: [
          "Submit the device through our Sell Your Product form with its model, condition and photographs. We reply with a valuation and, if you accept, arrange de-installation and collection. The offer is transparent about what it is based on, and you are free to decline it.",
        ],
      },
    ],
    related: [
      { label: "Sell your equipment", href: "/sell-your-product" },
      { label: "Browse replacement equipment", href: "/products" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "how-to-choose-a-dental-chair-unit",
    inStock: ["dental-chairs"],
    title: "How to Choose a Dental Chair Unit: A Practice Owner's Guide",
    description:
      "Delivery style, ergonomics, plumbing and electrical requirements, what is really included in a quoted price, and the questions to settle before a dental chair unit ships.",
    publishedAt: "2026-09-14",
    intro:
      "A dental chair unit is the one purchase every appointment in the room depends on, and it stays for a decade or more. Most of the regret in this category comes not from picking the wrong brand but from settling the configuration questions too late. This guide covers the decisions in the order you should make them.",
    sections: [
      {
        heading: "Start with delivery style, not with the chair",
        paragraphs: [
          "The patient chairs across this market are more alike than different. What changes how the room works is the delivery system — where the handpieces are presented to the operator — and that is designed into the chassis rather than bolted on afterwards.",
          "Over-the-patient delivery puts instruments directly in reach and suits four-handed dentistry with a nurse. Side or swing-mounted delivery keeps the space in front of the patient open, which matters for anxious adults and for children who dislike equipment moving across their face. Cart-mounted delivery can be wheeled between rooms, which is the right answer for a practice still settling its layout or sharing equipment across surgeries.",
          "Decide this against how your team actually works today. Retrofitting a different delivery style usually means a different unit.",
        ],
      },
      {
        heading: "The two measurements that decide comfort",
        paragraphs: [
          "Lowest seat height governs access. It determines whether an elderly patient, a wheelchair transfer or a small child can get into the chair without help, and it is the specification most often skipped in a brochure comparison.",
          "Backrest thickness governs the operator. A slim backrest lets you bring your knees under the patient's head and work from a neutral seated posture; a thick one pushes you outward and into the reaching and twisting that accumulates into back and shoulder problems over a career. If you can see a unit in person, sit at it in your normal working position before looking at anything else.",
        ],
      },
      {
        heading: "Settle the services before you order",
        paragraphs: [
          "Installation problems are nearly always plumbing and electrical, and nearly always predictable.",
        ],
        bullets: [
          "Confirm the voltage, frequency, plug standard and the safety listing required where you practise. On imported equipment, get this in writing before ordering rather than discovering it at commissioning.",
          "Establish whether you are connecting to a central compressor and suction plant or need a self-contained bottle water supply and suction pump.",
          "Check the floor: box-mounted units need the service outlet positioned before the unit arrives, and moving it later means cutting the floor.",
          "Ask what commissioning includes, who performs it, and whether the price quoted is delivered and installed or delivered only.",
        ],
      },
      {
        heading: "Read what the quoted price actually contains",
        paragraphs: [
          "Two quotes for the same unit routinely differ by a wide margin because of what sits underneath the headline figure. The items most often excluded are the ones you cannot work without.",
        ],
        bullets: [
          "Handpiece tubings, and how many of each type.",
          "Three-way syringes, and whether they are heated.",
          "Scaler, curing light and intraoral camera — frequently listed as options.",
          "The operator's and assistant's stools.",
          "Shipping, customs handling, installation and the first service visit.",
        ],
      },
      {
        heading: "Warranty, parts and the long view",
        paragraphs: [
          "A chair unit is a ten-to-fifteen-year purchase, so the supply of parts matters more than the opening price. Ask how spare parts are ordered, what the typical lead time is, and who attends when the unit stops working. A cheaper unit that takes three weeks to get an upholstery panel or a control board for is not cheaper.",
          "Ask about upholstery separately. It is the first thing to wear, it is replaced at least once in the life of the chair, and whether a replacement set can still be bought in year eight tells you a lot about how long the platform will be supported.",
        ],
      },
      {
        heading: "How MP MedPharma handles it",
        paragraphs: [
          "Our dental chair units are new and are quoted per unit according to configuration, delivery style and the accessories you need, so the quote reflects the room rather than a list price. Tell us how your team works and how the surgery is plumbed and we will specify against that. Warranty coverage applies to every unit we supply.",
        ],
      },
    ],
    related: [
      { label: "Browse dental chair units", href: "/categories/dental-chairs" },
      { label: "All equipment", href: "/products" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "slt-vs-yag-laser-which-to-buy-first",
    inStock: ["slt-lasers", "yag-lasers"],
    title: "SLT vs YAG Laser: Which Should Your Practice Buy First?",
    description:
      "How SLT and Nd:YAG lasers differ, which procedures each is used for, and when a combination SLT/YAG platform is the better buy for a growing ophthalmology practice.",
    publishedAt: "2026-09-25",
    intro:
      "SLT and YAG lasers often sit side by side in the same room, and many practices adding their first anterior-segment laser ask which one to buy first. They are related technologies with different jobs. This guide explains the difference and how to decide.",
    sections: [
      {
        heading: "Two lasers, two jobs",
        paragraphs: [
          "A YAG laser is a Q-switched Nd:YAG laser working at 1064 nm. It is a photodisruptor: it creates a tiny, precisely placed optical breakdown inside the eye. Its everyday uses are posterior capsulotomy after cataract surgery and peripheral iridotomy.",
          "An SLT laser performs selective laser trabeculoplasty, a glaucoma procedure that treats the trabecular meshwork. It uses a frequency-doubled Q-switched Nd:YAG at 532 nm with a large spot and low energy. It is a different instrument with a different delivery system, even though the laser source is related.",
          "Which procedures a particular unit is cleared for is set by its manufacturer's labeling. Check that labeling for the exact model you are considering.",
        ],
      },
      {
        heading: "Start from your case mix",
        paragraphs: [
          "If your practice performs cataract surgery, or refers many post-cataract patients back to you, a YAG laser is usually the first purchase. Capsulotomy volume follows cataract volume, and sending those patients elsewhere costs you the follow-up relationship.",
          "If your practice manages a large glaucoma population, an SLT laser lets you offer trabeculoplasty in-house rather than referring it out. Look at how many trabeculoplasty referrals you made last year before deciding.",
        ],
      },
      {
        heading: "When a combination platform makes sense",
        paragraphs: [
          "Combination SLT/YAG platforms put both lasers in one slit-lamp delivery system. They save a room and a slit lamp, and they are often the better value when you expect to need both within a few years.",
          "The trade-off is that the whole platform is out of service when either laser is. A practice with high volume on both procedures may prefer two dedicated units so a service visit never stops both. Examples in our catalogue include the Ellex Tango and Tango Reflex and the Lumenis Selecta Duet, alongside dedicated units such as the Ellex Ultra Q YAG and the Ellex Solo and Lumenis Selecta II SLT lasers.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["Both types are durable and well suited to the refurbished market, provided you verify the following:"],
        bullets: [
          "Energy output measured against specification at the time of refurbishment, with the report.",
          "The shot count or usage history the unit records, where available.",
          "The condition of the slit lamp optics, the aiming beam and the joystick. These are what the surgeon feels every day.",
          "Which contact lenses, table and footswitch are included.",
          "The electrical requirements, and the laser safety measures the room will need.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "Tell us your procedure volumes and your room layout and we will suggest a dedicated unit or a combination platform to match. Every laser we sell ships with its service documentation and warranty coverage, and pricing is quoted per unit.",
        ],
      },
    ],
    related: [
      { label: "SLT lasers", href: "/categories/slt-lasers" },
      { label: "YAG lasers", href: "/categories/yag-lasers" },
      { label: "Ellex equipment", href: "/brands/ellex" },
      { label: "Lumenis equipment", href: "/brands/lumenis" },
    ],
  },
  {
    slug: "buying-a-used-oct-zeiss-cirrus-guide",
    inStock: ["diagnostic-equipment"],
    title: "Buying a Used OCT: Zeiss Cirrus 4000 vs 5000 vs AngioPlex",
    description:
      "What separates the Zeiss Cirrus OCT generations, what drives the price of a pre-owned OCT, and what to check on software, licences and the review station before you buy.",
    publishedAt: "2026-09-25",
    intro:
      "An OCT is now a routine diagnostic in most ophthalmology and many optometry practices, and the Zeiss Cirrus family is one of the most common platforms on the pre-owned market. The generations look alike but differ in ways that affect both price and what the device can do for you. This guide sets out what to compare.",
    sections: [
      {
        heading: "What drives the price of a used OCT",
        paragraphs: ["Four things account for most of the difference between two pre-owned OCTs:"],
        bullets: [
          "Generation: newer platforms run current software and stay eligible for updates for longer.",
          "Licensed analysis modules: the analyses a unit can run are software licences. Two identical-looking units can differ greatly in what they offer.",
          "Included equipment: the instrument table, the review computer, the printer and any network licences.",
          "Documentation: service history and a recent calibration raise the value.",
        ],
      },
      {
        heading: "Cirrus 4000 vs Cirrus 5000",
        paragraphs: [
          "The Cirrus HD-OCT 4000 is the earlier generation. It remains a capable spectral-domain OCT for retinal and optic-nerve imaging, and it is the lowest-cost way into the Cirrus ecosystem. Before buying, confirm the highest software version the unit can run and whether that version supports the analyses and data export your practice needs.",
          "The Cirrus HD-OCT 5000 is the later generation. It runs newer software and supports a wider range of analysis options. It usually costs more, and for a practice planning to keep the device for many years it is often the better long-term buy.",
        ],
      },
      {
        heading: "What AngioPlex adds",
        paragraphs: [
          "AngioPlex is Zeiss's OCT angiography option on the Cirrus 5000 platform. It builds images of retinal blood flow from repeated OCT scans, without dye injection. For retina-focused practices it is often the deciding feature. For general practices it may be capability they rarely use, so compare the price difference against how often you would order the scan.",
          "AngioPlex is a licensed capability tied to the unit. Confirm in writing that it is active on the device you are buying and that it transfers with the sale.",
        ],
      },
      {
        heading: "Anterior segment imaging",
        paragraphs: [
          "The Cirrus platforms are primarily posterior-segment devices. Practices that mainly need anterior chamber and angle imaging, for example for refractive or glaucoma work, may also consider a dedicated anterior-segment OCT such as the Zeiss Visante.",
        ],
      },
      {
        heading: "Before you buy",
        paragraphs: ["Get written answers to the following:"],
        bullets: [
          "Serial number, manufacturing date and installed software version.",
          "The full list of active licences and analysis modules, and confirmation that each one transfers.",
          "Whether the existing patient database will be wiped. It must be, and you should get it in writing, because patient data cannot travel with the device.",
          "Whether the review station, table and any network licences are included.",
          "Who installs and calibrates the unit, and what the warranty covers.",
        ],
      },
    ],
    related: [
      { label: "Diagnostic equipment", href: "/categories/diagnostic-equipment" },
      { label: "Zeiss equipment", href: "/brands/zeiss" },
      { label: "Refurbished vs new equipment", href: "/guides/refurbished-vs-new-ophthalmic-equipment" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "buying-a-used-ophthalmic-surgical-microscope",
    inStock: ["surgical-microscopes"],
    title: "Buying a Used Ophthalmic Surgical Microscope: What to Check",
    description:
      "How to evaluate a pre-owned ophthalmic surgical microscope: optics, red reflex illumination, stand type, camera integration and what a proper refurbishment covers.",
    publishedAt: "2026-09-25",
    intro:
      "The surgical microscope is the instrument a cataract or retina surgeon looks through for every minute of every case. A good pre-owned microscope can serve for many years, but optics and mechanics wear in ways that are easy to miss in a showroom. This guide covers what to evaluate.",
    sections: [
      {
        heading: "Optics come first",
        paragraphs: [
          "Look through the unit at full and minimum magnification and across the whole field. The image should be sharp to the edges, free of haze, and both eyepieces should merge into one image without strain. Haze usually points to contaminated or degraded internal optics. That can be corrected, but it belongs in the refurbishment, not after delivery.",
          "Check the zoom and focus motors across their full range. They should move smoothly and quietly, without hunting or stalling.",
        ],
      },
      {
        heading: "Illumination and red reflex",
        paragraphs: [
          "For cataract surgery, a stable red reflex is one of the most valued features of an ophthalmic microscope. Different platforms approach it differently: the Alcon LuxOR line, for example, is built around red reflex illumination, and Zeiss ophthalmic microscopes such as the OPMI Visu series have their own coaxial illumination designs.",
          "On a pre-owned unit, check the light source type, the lamp hours where recorded, and whether a spare lamp is included. Also confirm that any illumination modules or filters listed in the specification are actually installed.",
        ],
      },
      {
        heading: "Stand, balance and mobility",
        paragraphs: [
          "Floor stands, ceiling mounts and wall mounts each suit a different room. A floor stand is the easiest to install and to move between rooms. A ceiling mount frees floor space but needs a structural assessment and professional installation.",
          "Whatever the mount, the arm should hold its position when balanced and move without drift. Check the brakes and the footswitch functions, including zoom, focus and XY movement where fitted.",
        ],
      },
      {
        heading: "Accessories and video",
        paragraphs: [
          "Assistant scopes, beam splitters, camera adapters, a video system and a retina viewing system add real value, and they are often the difference between two quotes. List exactly what is included. For teaching or documentation, confirm that the camera output works with your recording system.",
        ],
      },
      {
        heading: "What a proper refurbishment covers",
        paragraphs: ["Ask the supplier to confirm, in writing, that the refurbishment included:"],
        bullets: [
          "Cleaning and inspection of the optics, with any damaged elements replaced.",
          "Testing of the illumination, zoom, focus and XY motors across their full range.",
          "Inspection of the arm, brakes, cables and footswitch.",
          "Electrical safety testing.",
          "A warranty, and a named service contact for your area.",
        ],
      },
      {
        // Search Console (Nov 2026): "what should a service contract for an
        // ophthalmic surgical microscope include?" ranks around position 6.
        heading: "What a microscope service contract should include",
        paragraphs: ["Whether you buy new or pre-owned, compare service contracts on these points rather than on price alone:"],
        bullets: [
          "How many preventive maintenance visits a year, and what each visit checks: optics, illumination, motors, arm balance, brakes and electrical safety.",
          "Whether parts are covered, and which ones are excluded. Lamps, fuses and other consumables are often excluded.",
          "The response time for a breakdown, and whether a loaner microscope is provided if a repair takes longer.",
          "Who performs the service, and whether that engineer is trained on your model.",
          "Coverage for the video system, camera and assistant scope, which are sometimes excluded from the microscope contract.",
          "What happens when the manufacturer ends parts support for the model during the contract term.",
        ],
      },
      {
        // Search Console (Nov 2026): "which surgical microscopes connect to a
        // clinic's diagnostic devices…" ranks around position 7.
        heading: "Connecting the microscope to other devices",
        paragraphs: [
          "Newer microscopes can connect to other systems in the operating room: video recording, intraoperative OCT on some platforms, and image-guidance systems that use data from the clinic's diagnostic devices. Older microscopes usually offer video output only.",
          "Connectivity is model- and software-specific. Before you buy, list the devices the microscope must work with, then ask the supplier to confirm in writing that the exact microscope, software version and adapters support those connections. Do not assume that a feature offered on the current generation is available on an older one.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "Tell us your procedure mix and your room, and we will match a microscope and mounting option to it. Every unit ships with its service documentation and warranty coverage, and pricing is quoted per unit according to configuration.",
        ],
      },
    ],
    related: [
      { label: "Surgical microscopes", href: "/categories/surgical-microscopes" },
      { label: "Zeiss equipment", href: "/brands/zeiss" },
      { label: "Alcon equipment", href: "/brands/alcon" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "532nm-vs-577nm-photocoagulation-laser",
    inStock: ["photocoagulation-lasers"],
    title: "532 nm vs 577 nm Photocoagulation Lasers: How to Choose",
    description:
      "How green 532 nm and yellow 577 nm retinal photocoagulation lasers differ, what delivery options and modes to compare, and what to check on a pre-owned unit.",
    publishedAt: "2026-09-28",
    intro:
      "Retinal photocoagulation lasers are sold mainly in two wavelengths: green at 532 nm and yellow at 577 nm. Practices replacing or adding a laser often ask which one to buy. The answer depends less on the wavelength alone than on the delivery systems, treatment modes and support that come with the platform. This guide sets out what to compare.",
    sections: [
      {
        heading: "What the wavelength changes",
        paragraphs: [
          "Both wavelengths are absorbed by melanin in the retinal pigment epithelium, which is what makes photocoagulation possible. They differ in how other tissues absorb and scatter them.",
          "Green 532 nm light, usually from a frequency-doubled solid-state laser, has been the standard for decades. Most retina specialists trained on it, and a large installed base means parts, service and pre-owned units are easy to find.",
          "Yellow 577 nm light sits close to an absorption peak of oxygenated haemoglobin and is absorbed less by the yellow macular pigment. It also scatters somewhat less through media that are not perfectly clear. Those physical differences are the reasons commonly given for choosing yellow, particularly by practices that do a lot of work close to the macula.",
          "Which conditions a particular laser is cleared to treat is set by its manufacturer's labeling. Check the labeling of the exact model, not the wavelength in general.",
        ],
      },
      {
        heading: "Delivery systems matter as much as wavelength",
        paragraphs: [
          "A photocoagulator is only as useful as the ways it can deliver light. Compare the delivery options each unit includes, because they are often priced separately:",
        ],
        bullets: [
          "Slit-lamp adapter, the everyday office delivery, and whether it fits a slit lamp you already own.",
          "Laser indirect ophthalmoscope (LIO) for peripheral retina and patients who cannot sit at a slit lamp.",
          "Endoprobes for use in the operating room during vitrectomy, and which vitrectomy systems they connect to.",
          "Pattern scanning, if the platform offers it, which places multiple spots per activation.",
        ],
      },
      {
        heading: "Treatment modes",
        paragraphs: [
          "Beyond conventional continuous-wave treatment, some platforms offer a micropulse or subthreshold mode, such as Iridex's MicroPulse. Whether that mode is included, licensed or available at all differs by model and generation, so confirm it for the specific unit rather than the product line.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["Photocoagulators are robust and well suited to the refurbished market. Before buying, confirm the following:"],
        bullets: [
          "Measured output power at the treatment plane against the manufacturer's specification, with the report.",
          "The condition of the fibre and delivery devices, which wear before the laser console does.",
          "Aiming beam brightness and alignment.",
          "Which delivery devices, filters, footswitch and interlocks are included.",
          "Laser safety requirements for the room, including eyewear rated for the wavelength you buy.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "We stock green and yellow photocoagulators from Iridex and Ellex when available. Tell us how and where you treat — office, operating room or both — and we will match a unit and its delivery devices to that. Every laser ships with its service documentation and warranty coverage, and pricing is quoted per unit.",
        ],
      },
    ],
    related: [
      { label: "Photocoagulation lasers", href: "/categories/photocoagulation-lasers" },
      { label: "Iridex equipment", href: "/brands/iridex" },
      { label: "Ellex equipment", href: "/brands/ellex" },
      { label: "SLT vs YAG lasers", href: "/guides/slt-vs-yag-laser-which-to-buy-first" },
    ],
  },
  {
    slug: "phaco-service-contract-what-to-include",
    inStock: ["phaco-vitrectomy"],
    title: "What a Phaco Service Contract Should Include",
    description:
      "What to look for in a phaco or vitrectomy service contract: preventive maintenance, parts, handpieces, response times, loaners and software updates.",
    publishedAt: "2026-09-28",
    intro:
      "A phaco or combined phaco-vitrectomy system is the busiest capital device in most cataract practices, and a day without it is a cancelled list. The service contract decides how long that day lasts. Contracts differ far more than the headline price suggests. This guide covers the terms worth reading closely, whether the system is new or refurbished.",
    sections: [
      {
        heading: "Preventive maintenance",
        paragraphs: [
          "The core of any contract is scheduled preventive maintenance: inspection, calibration and replacement of wear parts at the intervals the manufacturer recommends. Check how many visits a year are included, what each visit covers, and whether you receive a written report and calibration record after every visit. Those records also protect the resale value of the system later.",
        ],
      },
      {
        heading: "Parts, and what counts as a part",
        paragraphs: [
          "Most contracts cover parts and labour for repairs, but the definitions matter. Handpieces, footpedals, remote controls, batteries and cables are often excluded or covered only up to a limit. Consumables such as cassettes, tips and sleeves are almost never included.",
          "Ask for the exclusions list in writing. A contract that looks cheaper may simply exclude the parts that fail most often.",
        ],
      },
      {
        heading: "Response time and loaners",
        paragraphs: [
          "Look for a stated response time — how quickly an engineer attends after you call — and whether it is measured in business hours or calendar hours. Ask what happens if the system cannot be repaired on the first visit: is a loaner console provided, and how quickly can it arrive?",
          "For practices with a single phaco system, loaner availability is often worth more than any other clause.",
        ],
      },
      {
        heading: "Software and upgrades",
        paragraphs: [
          "Confirm whether software updates are included and who installs them. Some updates add features or fix known issues; others require new hardware. Ask whether the system is still eligible for updates at all, which is especially important on older or refurbished platforms.",
        ],
      },
      {
        heading: "Manufacturer or independent service",
        paragraphs: [
          "Manufacturer service offers factory-trained engineers and direct access to parts, usually at a higher price. Independent service organisations can cost less and respond faster in some regions, but check their training on your exact platform, where their parts come from, and whether the manufacturer will still support the unit afterwards.",
          "For refurbished systems, also check whether the manufacturer will accept the unit into a service contract at all. Some require an inspection or recertification fee first.",
        ],
      },
      {
        heading: "Questions to ask before signing",
        paragraphs: ["Get written answers to these:"],
        bullets: [
          "How many preventive maintenance visits are included, and what does each cover?",
          "Which parts and accessories are excluded, and are handpieces covered?",
          "What is the guaranteed response time, and is it business or calendar hours?",
          "Is a loaner provided if the system is down for more than a day?",
          "Are software updates included, and is the system still eligible for them?",
          "Can the contract be transferred if the system is sold?",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "Every phaco and vitrectomy system we sell ships with its service documentation and warranty coverage. Tell us where the system will be installed and we will explain how service works for that platform in your area before you buy.",
        ],
      },
    ],
    related: [
      { label: "Phaco & vitrectomy systems", href: "/categories/phaco-vitrectomy" },
      { label: "Alcon Centurion vs Infiniti", href: "/guides/alcon-centurion-vs-infiniti" },
      { label: "Refurbished vs new equipment", href: "/guides/refurbished-vs-new-ophthalmic-equipment" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "buying-a-used-femtosecond-laser",
    inStock: ["femtosecond-lasers"],
    title: "Buying a Used Femtosecond Laser for LASIK: What to Check",
    description:
      "What to verify on a pre-owned refractive femtosecond laser: licensed applications, patient-interface supply, per-procedure fees, mobility and service history.",
    publishedAt: "2026-09-28",
    intro:
      "A femtosecond laser replaces the mechanical microkeratome for LASIK flaps and adds other corneal cuts. Pre-owned units make that step affordable for many refractive practices, but the value of a used femtosecond laser depends on things you cannot see by looking at it. This guide covers what to check.",
    sections: [
      {
        heading: "Refractive and cataract femtosecond lasers are different",
        paragraphs: [
          "Refractive femtosecond lasers, such as the IntraLase iFS and the Ziemer FEMTO LDV family, are built for corneal work: LASIK flaps and, depending on model and licences, corneal tunnels and lamellar cuts. Femtosecond lasers for cataract surgery are a separate class of device. Make sure the platform you are considering is designed and cleared for the procedures you plan to offer.",
        ],
      },
      {
        heading: "Licensed applications",
        paragraphs: [
          "Many femtosecond platforms enable procedures through software licences. Ask for the list of applications active on the unit and whether each licence transfers with the sale. A laser licensed only for flaps is worth less than one with additional corneal applications, and re-licensing can be expensive.",
        ],
      },
      {
        heading: "Consumables and per-procedure costs",
        paragraphs: [
          "Every procedure uses a sterile patient interface specific to the platform. Before buying, confirm that interfaces are still manufactured, that you can buy them as a new owner, and what they cost. Some platforms have also used per-procedure fees or procedure cards. Build these into your cost per case, because they often matter more than the purchase price over the life of the laser.",
        ],
      },
      {
        heading: "Fixed or mobile",
        paragraphs: [
          "Some femtosecond lasers are fixed installations. Others, such as the Ziemer FEMTO LDV, are designed to move between rooms. A mobile unit can serve more than one operating room, but it still has room requirements and needs careful handling each time it is moved. Check the site-preparation guide for the exact model either way.",
        ],
      },
      {
        heading: "Regional versions",
        paragraphs: [
          "Some platforms are sold in different configurations for different markets. If a unit is described as a US or international version, confirm which configuration it is, and that it may be used for your intended procedures where you practise, before you buy.",
        ],
      },
      {
        heading: "Before you buy",
        paragraphs: ["Get written answers to these:"],
        bullets: [
          "Manufacturing date, software version and procedure count.",
          "Service history of the laser source, with dates of major service.",
          "Active licences, and confirmation that each one transfers.",
          "Patient-interface supply, price, and any per-procedure fees.",
          "Who de-installs, ships, re-installs and calibrates the laser, and what the warranty covers.",
        ],
      },
    ],
    related: [
      { label: "Femtosecond lasers", href: "/categories/femtosecond-lasers" },
      { label: "Ziemer equipment", href: "/brands/ziemer" },
      { label: "J&J Vision equipment", href: "/brands/johnson-johnson-vision" },
      { label: "Used excimer laser checklist", href: "/guides/buying-a-used-excimer-laser-checklist" },
    ],
  },
  {
    slug: "preparing-a-room-for-an-excimer-laser",
    inStock: ["excimer-lasers"],
    title: "How to Prepare a Room for an Excimer Laser",
    description:
      "Temperature, humidity, air quality, power, gas storage, floor, laser safety and delivery access: the site checklist to complete before an excimer laser arrives.",
    publishedAt: "2026-09-28",
    intro:
      "An excimer laser only performs to specification in a room that meets its requirements, and most installation delays come from the room, not the laser. Use this checklist with the site-preparation guide for your exact model, and have your facility engineer sign it off before delivery.",
    sections: [
      {
        heading: "Temperature, humidity and air quality",
        paragraphs: [
          "Excimer lasers specify a range of room temperature and humidity, and many specify how stable those must be during treatment. Plan for dedicated air conditioning that holds the room within range all year, including when the building's main system is off. Dust and fumes affect the optics, so keep the room clean and avoid aerosol sprays and cleaning products the manufacturer prohibits.",
        ],
      },
      {
        heading: "Electrical supply",
        paragraphs: [
          "Most excimer lasers need a dedicated circuit with a specific voltage, phase and current rating. Some manufacturers also recommend power conditioning or an uninterruptible supply for the control electronics. Confirm the exact specification from the site guide and have it installed and tested before delivery.",
        ],
      },
      {
        heading: "Laser gas",
        paragraphs: [
          "Excimer lasers use a premixed gas that contains a small amount of a halogen. Cylinders must be stored, secured and ventilated as the manufacturer specifies and as your local fire and safety rules require. Plan where cylinders will be kept, how they will be changed, and who supplies them.",
        ],
      },
      {
        heading: "Floor, space and delivery path",
        paragraphs: [
          "Check the floor can carry the laser's weight and is level and free from vibration. Allow space for the patient bed to swing, for staff to work around the laser, and for service access. Then walk the delivery route: doorways, corridors, lifts and ramps must fit the crated laser.",
        ],
      },
      {
        heading: "Laser safety",
        paragraphs: ["Excimer lasers are Class 4 medical lasers. Plan for:"],
        bullets: [
          "A laser safety officer and written procedures.",
          "Warning signs and, where required, door interlocks.",
          "Eye protection rated for the laser's wavelength.",
          "Any registration your state requires for Class 4 lasers; check with your state radiation control program.",
        ],
      },
      {
        heading: "Diagnostics and data",
        paragraphs: [
          "The laser works with a topographer or aberrometer and a planning station. Plan network connections, space and power for those devices too, and confirm their software versions are compatible with the laser's.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "We provide the site-preparation requirements for every excimer laser we sell and coordinate delivery, installation and calibration with you. Share your room plan before you order and we will check it against the laser's requirements.",
        ],
      },
    ],
    related: [
      { label: "Excimer lasers", href: "/categories/excimer-lasers" },
      { label: "Used excimer laser checklist", href: "/guides/buying-a-used-excimer-laser-checklist" },
      { label: "J&J Vision equipment", href: "/brands/johnson-johnson-vision" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "slit-lamp-buying-guide",
    inStock: ["slit-lamps"],
    title: "Slit Lamp Buying Guide: What to Compare",
    description:
      "How to compare slit lamps: optics and magnification, illumination, filters, imaging, tonometer mounting and ergonomics, plus what to check on a pre-owned unit.",
    publishedAt: "2026-09-28",
    intro:
      "The slit lamp is the most used instrument in an eye clinic. Nearly every model does the basics well, so the differences that matter are in optics, illumination, imaging and how the instrument feels over a full clinic day. This guide covers what to compare.",
    sections: [
      {
        heading: "Optics and magnification",
        paragraphs: [
          "Most modern slit lamps use a Galilean magnification changer with three or five steps. Five steps give finer control between a wide overview and high magnification for detailed examination. Look through the instrument at every step: the image should be sharp, bright and free of haze, and both eyepieces should merge easily into one image.",
        ],
      },
      {
        heading: "Illumination and filters",
        paragraphs: [
          "LED illumination runs cooler, lasts longer and keeps a stable colour. Halogen illumination is found on older and some current models and needs spare bulbs. Check the slit width and height controls move smoothly, and that the standard filters are present: cobalt blue for fluorescein, red-free, and a yellow barrier filter if you use one.",
        ],
      },
      {
        heading: "Imaging",
        paragraphs: [
          "If you document findings or teach, consider a slit lamp with an integrated camera, or one with a beam splitter that accepts a camera. Confirm the imaging software runs on your computers and can export to your records system.",
        ],
      },
      {
        heading: "Tonometer and accessories",
        paragraphs: [
          "Check whether the slit lamp accepts the applanation tonometer you use, how it mounts, and whether breath shields, a fixation target and chin rest paper are included.",
        ],
      },
      {
        heading: "Ergonomics and table",
        paragraphs: [
          "A clinician uses the slit lamp for hours each day. Check the joystick moves smoothly and precisely, the eyepieces adjust for your posture, and the table height suits both seated and wheelchair patients. A motorised instrument table often matters as much as the slit lamp itself.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["Slit lamps are durable and a good refurbished buy. Confirm the following:"],
        bullets: [
          "Clean, undamaged optics with no haze or fungus.",
          "Smooth joystick, slit and magnification controls.",
          "Working illumination, with spare bulbs if it is halogen.",
          "Filters, chin rest, forehead rest and breath shield present.",
          "Table, tonometer and camera included, if listed.",
        ],
      },
    ],
    related: [
      { label: "Slit lamps", href: "/categories/slit-lamps" },
      { label: "CSO equipment", href: "/brands/cso" },
      { label: "Diagnostic equipment", href: "/categories/diagnostic-equipment" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    slug: "corneal-topographer-buying-guide",
    inStock: ["topographers"],
    title: "Corneal Topographer Buying Guide: What to Compare",
    description:
      "How corneal topographers differ by measurement method, what refractive and contact lens practices need from one, and what to check on a pre-owned unit.",
    publishedAt: "2026-09-30",
    intro:
      "A corneal topographer maps the shape of the cornea. Refractive surgeons use it before and after surgery, and contact lens practices use it to fit specialty lenses. Topographers measure in different ways, and the method decides what the device can tell you. This guide explains the differences and what to check before buying.",
    sections: [
      {
        heading: "How topographers measure",
        paragraphs: [
          "Placido-disc topographers project a pattern of rings onto the tear film and measure how the reflection is distorted. They map the front surface of the cornea in fine detail and are quick and easy to use. The Alcon WaveLight Topolyzer VARIO is an example.",
          "Scanning-slit systems, such as the Bausch + Lomb Orbscan IIz, pass slits of light across the eye to measure the front and back surfaces of the cornea and its thickness. Some combine this with a Placido disc.",
          "Scheimpflug systems use a rotating camera to image the whole anterior segment, including both corneal surfaces and thickness. They are a separate category from the two above.",
        ],
      },
      {
        heading: "Match the device to your work",
        paragraphs: [
          "If you mainly need front-surface curvature for contact lens fitting or routine assessment, a Placido-disc topographer is usually enough. Refractive practices often want back-surface and thickness data too, which points to a slit-scan or Scheimpflug system.",
          "Some topographers export data to a specific laser for topography-guided treatment. If that is why you are buying, confirm the topographer model and software version are compatible with your laser and that the export licence is active.",
        ],
      },
      {
        heading: "Software and data",
        paragraphs: [
          "Check the installed software version, whether it still receives updates, and which analysis modules are licensed. Confirm the topographer can export to your electronic records or imaging system, and that the review software runs on your computers.",
          "Patient data must not travel with the device. Get written confirmation that the existing database has been wiped before delivery.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["Topographers are compact and well suited to the refurbished market. Confirm the following:"],
        bullets: [
          "Calibration against the manufacturer's test object, with the result.",
          "A clean, undamaged Placido cone or optics.",
          "Smooth joystick and chin rest movement.",
          "The computer, software licence keys and instrument table included.",
          "Patient data wiped, confirmed in writing.",
        ],
      },
    ],
    related: [
      { label: "Topographers", href: "/categories/topographers" },
      { label: "Alcon equipment", href: "/brands/alcon" },
      { label: "Bausch + Lomb equipment", href: "/brands/bausch-lomb" },
      { label: "Used excimer laser checklist", href: "/guides/buying-a-used-excimer-laser-checklist" },
    ],
  },
  {
    slug: "microkeratome-vs-femtosecond-laser-flaps",
    inStock: ["microkeratomes", "femtosecond-lasers"],
    title: "Microkeratome vs Femtosecond Laser for LASIK Flaps",
    description:
      "Microkeratomes and femtosecond lasers compared for LASIK flaps: capital cost, consumables, workflow, space, and what to check when buying either one used.",
    publishedAt: "2026-09-30",
    intro:
      "Every LASIK procedure starts with a corneal flap, made either with a mechanical microkeratome or with a femtosecond laser. Practices setting up refractive surgery, or replacing ageing equipment, often weigh the two. This guide compares them from the practice's point of view. Clinical choice between them is for the surgeon.",
    sections: [
      {
        heading: "How each one works",
        paragraphs: [
          "A microkeratome is a precision mechanical device: a suction ring holds the eye, and an oscillating blade passes across the cornea to cut the flap. Examples include the Bausch + Lomb Hansatome and Zyoptix XP.",
          "A femtosecond laser creates the flap with focused laser pulses instead of a blade. The flap dimensions are programmed in software, and many platforms can make other corneal cuts too.",
        ],
      },
      {
        heading: "Capital and running costs",
        paragraphs: [
          "A microkeratome costs far less to buy and takes almost no space. Its running costs are blades and any single-use parts, plus regular servicing of the motor head.",
          "A femtosecond laser is a major capital purchase with room requirements, a service contract and a patient interface for every procedure. Some platforms have also used per-procedure fees. Compare total cost per case over the years you expect to use the equipment, not only the purchase price.",
        ],
      },
      {
        heading: "Workflow and space",
        paragraphs: [
          "A microkeratome fits in the same room as the excimer laser and adds little time to the procedure. A femtosecond laser needs its own footprint, sometimes its own room, and a step in the patient flow to move between devices. Mobile femtosecond lasers reduce this but still need planning.",
        ],
      },
      {
        heading: "Buying either one used",
        paragraphs: [
          "For a pre-owned femtosecond laser, check the licensed applications, the laser source service history and the supply of patient interfaces. Our femtosecond buying guide covers this in detail.",
          "Before buying a pre-owned microkeratome, confirm:",
        ],
        bullets: [
          "The motor head has been serviced, with the record.",
          "Which suction rings, heads and footswitch are included.",
          "Blades and single-use parts are still available to you.",
        ],
      },
    ],
    related: [
      { label: "Microkeratomes", href: "/categories/microkeratomes" },
      { label: "Femtosecond lasers", href: "/categories/femtosecond-lasers" },
      { label: "Bausch + Lomb equipment", href: "/brands/bausch-lomb" },
      { label: "Used femtosecond laser guide", href: "/guides/buying-a-used-femtosecond-laser" },
    ],
  },
  {
    slug: "fundus-camera-buying-guide",
    inStock: ["diagnostic-equipment"],
    title: "How to Choose a Fundus Camera: What to Compare",
    description:
      "How to compare fundus cameras: field of view, mydriatic or non-mydriatic, imaging modes, software and records integration, and what to check on a used unit.",
    publishedAt: "2026-09-30",
    intro:
      "A fundus camera photographs the retina to document findings and track change over time. Cameras differ widely in how much of the retina they capture, which imaging modes they offer and how easily they fit into a clinic's workflow. This guide sets out what to compare.",
    sections: [
      {
        heading: "Field of view",
        paragraphs: [
          "Traditional fundus cameras capture a field of around 45 degrees in one image, and montage several images to cover more. Widefield and ultra-widefield cameras, such as the Zeiss Clarus family, capture much more of the retina in one or two images. Wider fields cost more, so weigh them against how often your clinic needs to see the peripheral retina.",
        ],
      },
      {
        heading: "Mydriatic or non-mydriatic",
        paragraphs: [
          "Non-mydriatic cameras can image through an undilated pupil of sufficient size, which speeds up screening and suits busy clinics. Mydriatic cameras need a dilated pupil but can give better images in some patients. Many modern cameras work either way.",
        ],
      },
      {
        heading: "Imaging modes",
        paragraphs: [
          "Colour imaging is standard. Depending on the model, cameras may also offer red-free imaging, fundus autofluorescence and angiography modes. Higher models in a family often add modes, so confirm exactly which ones the unit you are buying has, and whether any require a licence.",
        ],
      },
      {
        heading: "Software and records",
        paragraphs: [
          "Check that the camera's software runs on your computers and exports to your electronic records or imaging system, for example through DICOM. Ask whether the software is still supported and receives updates.",
          "Patient images must not travel with the device. Get written confirmation that the existing database has been wiped before delivery.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["Confirm the following before you buy:"],
        bullets: [
          "Image quality on a test capture, with no spots or haze from the optics.",
          "Flash and illumination working in every mode listed.",
          "The computer, software licences, table and chin rest included.",
          "Service history and warranty coverage.",
          "Patient data wiped, confirmed in writing.",
        ],
      },
    ],
    related: [
      { label: "Diagnostic equipment", href: "/categories/diagnostic-equipment" },
      { label: "Zeiss equipment", href: "/brands/zeiss" },
      { label: "Buying a used OCT", href: "/guides/buying-a-used-oct-zeiss-cirrus-guide" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    // Search Console (Aug–Nov 2026): "is refurbished medical laser equipment
    // safe", "how do i know if refurbished laser equipment is reliable" and
    // "how do i know a used laser is safe" drew impressions at positions 36–60
    // with no page answering them directly. Keep it to verification steps and
    // the regulatory framework; no clinical or safety-outcome claims.
    slug: "is-refurbished-laser-equipment-safe",
    inStock: ["yag-lasers", "slt-lasers", "photocoagulation-lasers"],
    title: "Is Refurbished Ophthalmic Laser Equipment Safe? How to Verify It",
    description:
      "How to tell whether a refurbished ophthalmic laser is reliable: the documents to ask for, the checks to see, the labeling and laser-safety rules, and red flags.",
    publishedAt: "2026-11-17",
    intro:
      "A refurbished laser is only as dependable as the work done on it and the evidence behind that work. The question to ask is not whether refurbished equipment is safe in general, but whether this particular unit has been restored to its manufacturer's specifications and can prove it. This guide explains how to check.",
    sections: [
      {
        heading: "What refurbishment should restore",
        paragraphs: [
          "A properly refurbished ophthalmic laser has been inspected, had worn or failed parts replaced, been recalibrated, and been tested against the performance specifications its manufacturer published for that model. The goal is to return it to its original specifications, not to change what it does.",
          "That distinction matters in the United States. FDA guidance separates servicing, which restores a device to its original specifications, from remanufacturing, which significantly changes its performance, safety specifications or intended use. A refurbished unit should still match its original labeling. If a supplier describes modifications beyond the manufacturer's design, ask what they are and who is responsible for them.",
        ],
      },
      {
        heading: "Documents to ask for before you buy",
        paragraphs: ["Reliability is something a supplier can show on paper. Ask for:"],
        bullets: [
          "The service or refurbishment report, listing what was inspected and which parts were replaced.",
          "The calibration or energy-output report, with the measured values against the specification and the date of the test.",
          "The usage history the unit records, such as shot or procedure counts, where the platform keeps one.",
          "The manufacturing date, serial number and software version.",
          "The operator's manual for that model and software version, including its labeling and indications.",
          "The written warranty: what it covers, for how long, and who services the unit where you are.",
        ],
      },
      {
        heading: "Checks you can see for yourself",
        paragraphs: [
          "Ask to see the unit start up, by video if you cannot visit. A laser that powers on, passes its self-tests without error codes and shows its energy or power readings is a good sign, and it costs the supplier nothing to show you.",
          "Look closely at the delivery system: slit-lamp optics free of haze and scratches, a crisp aiming beam, smooth joystick and controls, and an intact fibre and connectors on fibre-delivered lasers. These are the parts your surgeons use every day, and wear here is visible.",
        ],
      },
      {
        heading: "Laser safety labeling and the room",
        paragraphs: [
          "Laser products sold in the United States must meet the FDA's laser performance standard, and ophthalmic treatment lasers carry warning labels, a classification and safety features such as key switches and emergency stops. On a refurbished unit those labels should be present and legible and the safety features should work.",
          "Safe use also depends on the room: the protective eyewear specified for the laser's wavelength, warning signs, controlled access and the electrical supply the manual requires. Plan these before installation, following the manufacturer's manual and your facility's laser-safety program.",
        ],
      },
      {
        heading: "Red flags",
        paragraphs: ["Be cautious when you see any of the following:"],
        bullets: [
          "No service or calibration report, or one with no measured values.",
          "Missing, painted-over or illegible warning labels and serial plates.",
          "An unwillingness to show the unit powering on.",
          "Vague answers about included accessories, software licences or who will install it.",
          "No written warranty, or a warranty that does not name who performs service.",
        ],
      },
      {
        heading: "How MP MedPharma handles it",
        paragraphs: [
          "Every unit we list ships with its documented service history and warranty coverage, and we can share the service documentation before you commit. Tell us which model you are considering and we will send what we have for that unit.",
        ],
      },
    ],
    related: [
      { label: "Refurbished vs new equipment", href: "/guides/refurbished-vs-new-ophthalmic-equipment" },
      { label: "SLT vs YAG laser guide", href: "/guides/slt-vs-yag-laser-which-to-buy-first" },
      { label: "Browse all equipment", href: "/products" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    // Topic suggested by the owner from partner newsletters (Nov 2026). The
    // text is original; do not paste partner or manufacturer articles here.
    slug: "integrated-vs-slit-lamp-adapter-retina-lasers",
    inStock: ["photocoagulation-lasers"],
    title: "Integrated vs Slit Lamp Adapter Retina Lasers: Which Setup to Buy",
    description:
      "How integrated slit-lamp photocoagulation lasers differ from adapters that mount on an existing slit lamp, plus LIO delivery, and what to check on a used unit.",
    publishedAt: "2026-11-17",
    intro:
      "A retina photocoagulation laser is a console that generates the beam and a delivery device that brings it to the eye. The same console can often be bought with different delivery options, and that choice affects price, room layout and day-to-day handling as much as the laser itself. This guide compares the main setups.",
    sections: [
      {
        heading: "Integrated slit lamp delivery",
        paragraphs: [
          "In an integrated setup the laser is delivered through a slit lamp built or configured for it, usually on its own instrument table. The fibre, optics and safety filter are matched and aligned as one system, and the fibre is routed and protected inside the assembly.",
          "The advantages are consistency and simplicity: the aiming beam and treatment beam stay aligned, the controls sit where the operator expects them, and there is little to set up between patients. The trade-offs are cost and space. You are buying a slit lamp and table with the laser, and the station is usually dedicated to laser work.",
        ],
      },
      {
        heading: "Slit lamp adapter (clip-on) delivery",
        paragraphs: [
          "An adapter mounts the laser delivery optics onto a compatible slit lamp you already own. It is the lower-cost way to add photocoagulation, and it lets one slit lamp serve both examinations and laser treatment.",
          "Compatibility is the first question. Adapters are made for specific slit lamp models and mounts, so confirm the exact make and model of your slit lamp against the adapter's specification before you buy. Ask how the adapter is aligned after mounting and who does it, and make sure the operator's safety filter required for the laser's wavelength is part of the setup.",
        ],
      },
      {
        heading: "Laser indirect ophthalmoscope (LIO) delivery",
        paragraphs: [
          "An LIO delivers the laser through a headset worn by the operator, used with a handheld lens. It reaches the peripheral retina and suits patients who cannot sit at a slit lamp, such as infants or patients in a supine position. Many practices buy an LIO in addition to slit lamp delivery rather than instead of it.",
          "Check that the LIO is compatible with the exact laser console and its software, that the fibre connector matches, and that the headset illumination and optics are in good condition.",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: ["Start from how the laser will be used:"],
        bullets: [
          "A busy retina service with a dedicated laser room usually benefits from integrated delivery.",
          "A general or comprehensive practice adding occasional laser treatment can often use an adapter on its existing slit lamp, if the models are compatible.",
          "Practices treating peripheral retina, infants or bed-bound patients should plan for an LIO as well.",
          "Whatever the setup, confirm that the delivery devices you need are cleared for use with that console under its manufacturer's labeling.",
        ],
      },
      {
        heading: "What to check on a pre-owned unit",
        paragraphs: ["The delivery device is where wear shows. Before you buy, confirm:"],
        bullets: [
          "The fibre and connectors are intact, with no kinks or damage, and the power reaching the eye has been measured against specification.",
          "The aiming beam is crisp and centred on the treatment beam.",
          "The operator's safety filter is present and works with the delivery device.",
          "For an adapter, which slit lamp models it fits; for an LIO, which consoles it is compatible with.",
          "The footswitch, interlock and remote controls are included and working.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "Our photocoagulation laser listings show which delivery options are included, and several models are offered with integrated slit lamp delivery, a slit lamp adapter or an LIO. Tell us which slit lamp you have and how you plan to use the laser, and we will suggest the configuration that fits.",
        ],
      },
    ],
    related: [
      { label: "Photocoagulation lasers", href: "/categories/photocoagulation-lasers" },
      { label: "532 nm vs 577 nm lasers", href: "/guides/532nm-vs-577nm-photocoagulation-laser" },
      { label: "Slit lamps", href: "/categories/slit-lamps" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    // Topic suggested by the owner from partner newsletters (Nov 2026). Points
    // retiring equipment toward the sell form; original text only.
    slug: "what-to-do-with-old-ophthalmic-equipment",
    inStock: ["phaco-vitrectomy", "diagnostic-equipment", "yag-lasers", "surgical-microscopes"],
    sellForm: true,
    title: "What to Do With Old Ophthalmic Equipment: Sell, Trade In or Recycle",
    description:
      "Options for ophthalmic equipment you are retiring: selling, trading in, or recycling it responsibly, plus how to protect patient data before it leaves.",
    publishedAt: "2026-11-17",
    intro:
      "When a practice upgrades a laser, an OCT or a phaco system, the old unit rarely leaves on its own. Left in a storeroom it loses value every month. This guide sets out the options, in the order most practices should consider them, and the steps that protect patient data whichever route you choose.",
    sections: [
      {
        heading: "First, find out what it is worth",
        paragraphs: [
          "Equipment that still works, or that a dealer can repair, usually has resale value, sometimes far more than expected. Platform, generation, condition, usage and completeness set the price. Get a valuation before you decide anything else, because the answer changes which route makes sense.",
        ],
      },
      {
        heading: "Sell it",
        paragraphs: [
          "Selling to a dealer is the simplest route for working equipment: the dealer quotes a price, arranges de-installation and collection, and pays. A private sale to another practice can bring more money but leaves you handling logistics and the buyer's questions.",
          "Sell sooner rather than later. Values fall as a platform ages and as its parts support winds down, so a unit sold the month it is replaced is usually worth more than the same unit a year later.",
        ],
      },
      {
        heading: "Trade it in",
        paragraphs: [
          "If you are buying a replacement, ask whether the supplier takes the old unit in part exchange. A trade-in reduces the price of the new purchase and removes the old device in the same delivery, which saves a separate collection.",
        ],
      },
      {
        heading: "Recycle what cannot be reused",
        paragraphs: [
          "Equipment with no remaining value should be recycled, not thrown away. Electronic medical equipment contains circuit boards, batteries and other components that are regulated as electronic waste in many states. Use a recycler that holds a recognised certification such as R2 or e-Stewards, and keep the certificate of recycling for your records.",
        ],
      },
      {
        heading: "Protect patient data before anything leaves",
        paragraphs: [
          "Diagnostic devices such as OCTs, fundus cameras, topographers and visual field analyzers, and the computers attached to them, often store patient images and records. That information stays your responsibility under HIPAA until it is properly removed.",
        ],
        bullets: [
          "Export anything you need to keep to your records system first.",
          "Have the device's database and drives securely wiped, or the drives removed and destroyed, following recognised media-sanitization practice such as NIST SP 800-88.",
          "Get written confirmation of what was wiped or destroyed, and by whom.",
          "Remove the device from your network, and revoke any accounts or licences tied to your practice.",
        ],
      },
      {
        heading: "Selling to MP MedPharma",
        paragraphs: [
          "We buy pre-owned ophthalmic equipment, including lasers, phaco and vitrectomy systems, OCTs, microscopes and diagnostic devices. Send us the model, its condition and a few photos through our Sell Your Equipment form, and we will reply with an offer. Please do not include patient information in the photos.",
        ],
      },
    ],
    related: [
      { label: "Sell your equipment", href: "/sell-your-product" },
      { label: "What is used equipment worth?", href: "/guides/how-to-sell-used-ophthalmic-equipment" },
      { label: "Browse replacement equipment", href: "/products" },
      { label: "Shop by brand", href: "/brands" },
      { label: "Equipment categories", href: "/categories" },
    ],
  },
  {
    // Search Console (Aug–Nov 2026): "how much does a femtosecond laser cost",
    // "femtosecond laser price", "constellation vision system price". Owner's
    // decision (Nov 17 2026): publish ranges only for what buyers search for,
    // wide and rounded, never a specific unit's price. Keep the ranges around
    // our own asking prices when the catalogue changes.
    slug: "femtosecond-laser-and-phaco-system-cost",
    inStock: ["femtosecond-lasers", "phaco-vitrectomy"],
    title: "How Much Does a Used Femtosecond Laser or Phaco System Cost?",
    description:
      "Approximate 2026 price ranges for refurbished femtosecond lasers and phaco/vitrectomy systems such as the Alcon Constellation, and what moves the price.",
    publishedAt: "2026-11-17",
    intro:
      "Femtosecond lasers and phaco/vitrectomy systems are two of the largest equipment purchases an eye surgery practice makes, and their prices are rarely published. This guide gives approximate ranges for refurbished units in the United States so you can budget before asking for quotes. The ranges are broad on purpose: generation, usage, software and accessories can move the price of the same model a long way.",
    sections: [
      {
        heading: "Refurbished femtosecond lasers",
        paragraphs: [
          "Refurbished femtosecond lasers for LASIK flaps and corneal procedures generally sell for about $40,000 to $125,000. Older platforms with lower pulse rates sit at the low end; recent generations with current software and a manufacturer service history sit at the high end.",
          "The purchase price is only part of the cost. Femtosecond platforms use procedure-specific patient interfaces or other disposables, and some charge per-procedure fees or licences. Ask for the per-case cost and confirm the consumables are still manufactured before comparing quotes.",
        ],
      },
      {
        heading: "Refurbished phaco and phaco/vitrectomy systems",
        paragraphs: [
          "Refurbished phaco and combined phaco/vitrectomy systems, such as the Alcon Constellation Vision System, generally sell for about $10,000 to $55,000. Dedicated cataract platforms of earlier generations sit at the low end; current-generation and combined anterior/posterior systems with a full set of handpieces sit at the top.",
          "As with femtosecond lasers, compare the per-case cost of cassettes and packs as well as the purchase price, and check which handpieces, probes and footswitches are included.",
        ],
      },
      {
        heading: "What moves the price",
        paragraphs: ["Two units of the same model can be priced far apart. The usual reasons:"],
        bullets: [
          "Generation and software version, and whether the manufacturer still supports it with parts and updates.",
          "Usage: procedure counts and the service status of wear parts such as the laser source.",
          "What is included: handpieces, probes, footswitches, patient beds and software licences.",
          "Whether licences and service agreements transfer to the new owner.",
          "Warranty length and who provides service after the sale.",
        ],
      },
      {
        heading: "Getting an exact price",
        paragraphs: [
          "These ranges are approximate asking prices for refurbished units in late 2026 and exclude shipping, crating, installation and taxes. For an exact figure, tell us the configuration you need and where it will be installed, and we will send a written quote that states what is included.",
        ],
      },
    ],
    related: [
      { label: "Femtosecond lasers", href: "/categories/femtosecond-lasers" },
      { label: "Phaco and vitrectomy systems", href: "/categories/phaco-vitrectomy" },
      { label: "Buying a used femtosecond laser", href: "/guides/buying-a-used-femtosecond-laser" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    // Topic suggested by the owner from partner newsletters (Nov 2026). The
    // text is original; do not paste partner or manufacturer articles here.
    // No tax or financing advice beyond pointing buyers to their accountant.
    slug: "planning-ophthalmic-equipment-purchases-2027",
    inStock: ["phaco-vitrectomy", "diagnostic-equipment", "yag-lasers"],
    title: "Planning Ophthalmic Equipment Purchases for 2027: A Practical Checklist",
    description:
      "How a practice or surgery center can plan 2027 ophthalmic equipment purchases: auditing what you own, budgeting total cost, timing, and new vs refurbished.",
    publishedAt: "2026-11-23",
    intro:
      "Equipment decisions made in a hurry, after a laser fails or a surgeon joins, usually cost more than ones made on a plan. The last weeks of the year are a good time to look at what your practice owns, what it will need in 2027 and how to pay for it. This checklist walks through the steps.",
    sections: [
      {
        heading: "Start with an audit of what you own",
        paragraphs: [
          "List every major device with its model, year of manufacture, software version, service status and how heavily it is used. For each one, note whether the manufacturer still supplies parts and service for it, and when its service contract or warranty ends.",
          "This list shows where the risk is. A heavily used laser that is out of manufacturer support is a more urgent replacement than an older device that sits idle most of the week.",
        ],
      },
      {
        heading: "Match equipment to the year's plans",
        paragraphs: ["Next, write down what will change in 2027 and what equipment each change needs:"],
        bullets: [
          "A new surgeon or a new subspecialty, such as glaucoma laser treatment or refractive surgery.",
          "A second location or an extra exam lane.",
          "Procedures you currently refer out that you could bring in-house.",
          "Diagnostic capacity: OCT, visual field or topography appointments that are booked weeks ahead.",
        ],
      },
      {
        heading: "Budget the total cost, not the price tag",
        paragraphs: [
          "The purchase price is only one line. A realistic budget also includes shipping and crating, installation and calibration, room preparation, staff training, disposables and per-procedure fees, service contracts and software licences. Two units with the same price can have very different costs over five years.",
          "Ask your accountant how equipment purchases are treated for tax in your situation, for example whether accelerated depreciation applies and whether the timing of delivery matters. Rules change and depend on the practice, so get that advice before you commit to a date.",
        ],
      },
      {
        heading: "Decide between new and refurbished for each item",
        paragraphs: [
          "Refurbished equipment usually costs much less than new and is often available sooner. It suits proven platforms where parts and service are still available. New equipment makes more sense when you need the latest software or features, or when the manufacturer's own service agreement is a requirement for your facility. Many practices mix the two, buying new for the flagship device and refurbished for the rest.",
          "Whichever you choose, ask for the service history, calibration records and written warranty before you buy.",
        ],
      },
      {
        heading: "Time the purchase",
        paragraphs: [
          "Lead times for crating, shipping, installation and training can add several weeks, and large lasers may need room preparation before they arrive. Work back from the date you want to start treating patients. It also helps to sell or trade in the device you are replacing at the same time, while it still has value.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "Send us your equipment list and plans for 2027, and we will suggest refurbished options that fit, with written quotes that state what is included. If you are retiring equipment, we can make an offer on it too.",
        ],
      },
    ],
    related: [
      { label: "Refurbished vs new equipment", href: "/guides/refurbished-vs-new-ophthalmic-equipment" },
      { label: "Used femtosecond laser and phaco costs", href: "/guides/femtosecond-laser-and-phaco-system-cost" },
      { label: "Sell your equipment", href: "/sell-your-product" },
      { label: "Browse all equipment", href: "/products" },
    ],
  },
  {
    // Topic suggested by the owner from partner newsletters (Nov 2026). The
    // text is original. Keep it general: never state that a specific model is
    // or is not supported by its manufacturer.
    slug: "ophthalmic-laser-after-manufacturer-end-of-support",
    inStock: ["yag-lasers", "slt-lasers", "photocoagulation-lasers"],
    title: "When Your Ophthalmic Laser Reaches End of Manufacturer Support",
    description:
      "What end of manufacturer support means for an ophthalmic laser, how to keep it in service with independent service and parts, and when to replace it.",
    publishedAt: "2026-11-23",
    intro:
      "Manufacturers stop supporting older platforms: first new software, then service contracts, and eventually parts. That notice does not mean the laser stops working. Many practices keep reliable lasers in service for years afterwards. This guide explains what changes, the options for keeping a laser running, and the signs it is time to replace it.",
    sections: [
      {
        heading: "What end of support usually means",
        paragraphs: [
          "Wording differs between manufacturers, but end of support generally means the manufacturer no longer sells service contracts for the model, no longer guarantees parts, or no longer releases software updates. Read the notice carefully: some stop service at once, others continue parts supply for a period.",
          "The laser's labeling and indications do not change. It must still be maintained and calibrated to its original specifications and used as its operator's manual describes.",
        ],
      },
      {
        heading: "Options for keeping it in service",
        paragraphs: ["A supported laser and an unsupported one can perform the same; what changes is who looks after it:"],
        bullets: [
          "Independent service: engineers trained on the platform who can inspect, repair and calibrate it, often with faster response than a manufacturer for older models.",
          "Refurbished and harvested parts: modules from retired units of the same model, tested before reuse.",
          "Preventive maintenance: regular checks of energy output, optics, fibres and safety interlocks, so problems are found before they cancel a clinic.",
          "A spare: some practices with two lasers of the same model keep a retired unit for parts.",
        ],
      },
      {
        heading: "Questions to ask an independent service provider",
        paragraphs: ["Before you rely on anyone to look after a laser, ask:"],
        bullets: [
          "How many units of this model have they serviced, and do they have its service documentation and test equipment?",
          "Where do their parts come from, and how are they tested?",
          "Do they provide a written calibration or energy-output report after each visit?",
          "What is their response time, and what warranty do they give on repairs?",
        ],
      },
      {
        heading: "Signs it is time to replace it",
        paragraphs: ["Keeping a laser running is usually the cheaper choice, until one of these applies:"],
        bullets: [
          "A critical part, such as the laser source or a main board, is no longer available from any source.",
          "Breakdowns are cancelling clinics often enough to cost more than a replacement.",
          "The software or an attached computer can no longer be kept secure on your network.",
          "Your facility, payer or accreditation requires manufacturer-supported equipment.",
          "Your surgeons need features the platform does not have.",
        ],
      },
      {
        heading: "How MP MedPharma can help",
        paragraphs: [
          "If you decide to replace a laser, we offer refurbished units of newer platforms with documented service history and a written warranty, and we can make an offer on the laser you are retiring. Tell us the model you have and we will suggest options.",
        ],
      },
    ],
    related: [
      { label: "Is refurbished laser equipment safe?", href: "/guides/is-refurbished-laser-equipment-safe" },
      { label: "What to do with old equipment", href: "/guides/what-to-do-with-old-ophthalmic-equipment" },
      { label: "YAG lasers", href: "/categories/yag-lasers" },
      { label: "Photocoagulation lasers", href: "/categories/photocoagulation-lasers" },
    ],
  },
  {
    // Owner-approved topic (Nov 2026): buyers ask which Windows version a used
    // diagnostic device runs, and the catalogue lists the same topographer on
    // Windows XP, 10 and 11. Original text. Keep it general: never state which
    // operating systems a specific manufacturer supports or validates.
    slug: "windows-version-used-diagnostic-equipment",
    inStock: ["topographers", "diagnostic-equipment"],
    title: "Windows Versions on Used Diagnostic Equipment: What Buyers Should Check",
    description:
      "Why the Windows version matters when buying a used OCT, topographer or fundus camera, what to ask the seller, and how to run an older system safely.",
    publishedAt: "2026-11-25",
    intro:
      "Most ophthalmic diagnostic devices, including OCTs, topographers, fundus cameras, biometers and visual field analyzers, are run by a Windows computer. When you buy one used, that computer's operating system matters almost as much as the optics: it decides whether the device can safely join your network, connect to your records system, and be repaired when the computer fails. This guide explains what to check before you buy.",
    sections: [
      {
        heading: "Why the operating system matters",
        paragraphs: [
          "The device's acquisition and review software is written and tested for particular operating system versions. The same model can therefore be sold with very different computers: an older unit may still run Windows XP or Windows 7, while a later or upgraded unit runs Windows 10 or Windows 11.",
          "Microsoft ended support for Windows XP in 2014, Windows 7 in 2020 and Windows 10 in October 2025. An unsupported system no longer receives security updates, which matters for any computer that stores patient images or connects to a practice network.",
        ],
      },
      {
        heading: "Do not simply upgrade Windows yourself",
        paragraphs: [
          "It is tempting to buy an older unit and install a newer Windows version. Ask first. The device software, drivers and capture hardware may not work on an operating system they were not designed for, and an unapproved change can leave the device unable to acquire images or unsupported by service engineers.",
          "Instead, ask whether the manufacturer offers an upgrade path for that model, such as a newer computer and software package, what it costs, and whether it is still available. Factor that cost into the price of an older unit.",
        ],
      },
      {
        heading: "Questions to ask the seller",
        paragraphs: ["Get written answers to these before you agree a price:"],
        bullets: [
          "Which Windows version and which device software version are installed?",
          "Is the computer the original one supplied with the device, or a replacement, and is the software licensed for it?",
          "Are the installation and recovery media, licence keys and any software modules (for example analysis or angiography options) included?",
          "Has the patient database been removed, and how?",
          "Can the device export images or reports in the formats your records or image-management system accepts, such as DICOM or PDF?",
          "How old are the computer's hard drive and power supply? These wear out long before the optics.",
        ],
      },
      {
        heading: "Running an older system safely",
        paragraphs: [
          "Many practices keep reliable diagnostic devices on older Windows versions for years. If you do, reduce the risk rather than ignore it. Talk to your IT provider and include the device in your HIPAA security risk analysis.",
        ],
        bullets: [
          "Keep the device off the internet; connect it only to what it needs, ideally on a separate network segment.",
          "Disable unused services and remove software that is not part of the device installation.",
          "Control USB use, since removable drives are a common way malware reaches isolated computers.",
          "Back up the patient database and keep a recovery image so a failed drive does not take the device out of service.",
          "Plan for replacement or an approved upgrade, rather than waiting for the computer to fail.",
        ],
      },
      {
        heading: "How the Windows version affects price",
        paragraphs: [
          "Expect the same model to cost more on a newer, supported operating system, and less on an older one. A cheaper older unit can still be the right choice for a standalone exam room, as long as you budget for isolating it now and for an upgrade or replacement later.",
        ],
      },
      {
        heading: "Buying from MP MedPharma",
        paragraphs: [
          "Where we know it, we state the operating system in the listing. For example, we list the Zeiss Atlas 9000 topographer in separate Windows XP, Windows 10 and Windows 11 versions. If a listing does not say, ask us and we will confirm the Windows and software versions before you buy.",
        ],
      },
    ],
    related: [
      { label: "Atlas 9000 topographer, Windows 11", href: "/products/zeiss-atlas-9000-topographer-windows-11" },
      { label: "Atlas 9000 topographer, Windows 10", href: "/products/zeiss-atlas-9000-topographer-windows-10" },
      { label: "Corneal topographer buying guide", href: "/guides/corneal-topographer-buying-guide" },
      { label: "Buying a used OCT", href: "/guides/buying-a-used-oct-zeiss-cirrus-guide" },
      { label: "Diagnostic equipment", href: "/categories/diagnostic-equipment" },
      { label: "Topographers", href: "/categories/topographers" },
    ],
  },
  {
    // Search Console (Sep–Dec 2026): "cellchek sl", "cellchek xl", "cellchek
    // 20", "cell check d", "konan noncon cellchek xl nsp-9900" – about 180
    // impressions with no page answering them. Original text; model facts from
    // Konan's product pages and FDA 510(k) summaries. No claims about clinical
    // outcomes beyond what the devices measure.
    slug: "konan-cellchek-specular-microscope-guide",
    title: "Konan CellChek Specular Microscopes: XL vs SL vs CellChek 20, and What to Check Used",
    description:
      "How the Konan CellChek XL, SL and CellChek 20 differ, why the CellChek D is not a clinic device, and what to check before buying a used specular microscope.",
    publishedAt: "2026-12-21",
    intro:
      "A specular microscope photographs the corneal endothelium, the single layer of cells on the back of the cornea, and counts and measures those cells. Konan's CellChek family is the name most practices search for, but the models are easy to confuse. This guide explains what each one is, how they differ, and what to check before buying one used.",
    sections: [
      {
        heading: "What a specular microscope measures",
        paragraphs: [
          "The instrument captures an image of the endothelium and its software analyzes the cells. The standard results are endothelial cell density, the variation in cell size (coefficient of variation), the share of six-sided cells (hexagonality) and, on most current models, corneal thickness measured optically at the same time.",
          "Practices typically use it when assessing the cornea before cataract or refractive surgery, when following corneal transplant and other corneal patients over time, and in specialty contact lens fitting. Because the CellChek models are non-contact, the exam needs no drops and nothing touches the eye.",
        ],
      },
      {
        heading: "CellChek XL",
        paragraphs: [
          "The XL is the long-running clinic workhorse and the model most often found on the used market. It aligns, focuses and captures automatically, measures corneal thickness at each of its sample sites without contact, and records where on the cornea each image was taken, which makes comparing visits over time more reliable.",
          "It runs on a separate Windows computer with Konan's database software. Konan describes the CellChek software as EMR-ready, with an optional DICOM interface for connecting to records or image-management systems.",
        ],
      },
      {
        heading: "CellChek SL",
        paragraphs: [
          "The SL belongs to the same family as the XL and does the same core job. Its main difference is the layout: the computer is a touch-screen panel mounted on the instrument that can rotate and tilt, so the technician can work from different sides and the unit can sit in a corner or against a wall. Choose between an XL and an SL mainly on room layout, condition and price.",
        ],
      },
      {
        heading: "CellChek 20",
        paragraphs: [
          "The CellChek 20 is Konan's newer generation, cleared by the FDA in 2020. It captures both eyes with a single button press and analyzes them automatically, images a larger area, and recognizes guttata so they are left out of the cell calculations. It is the model to look for if speed and technician time matter most, and it usually costs more than an XL or SL in similar condition.",
        ],
      },
      {
        heading: "CellChek D and D+: eye bank instruments",
        paragraphs: [
          "If you see a CellChek D or D+ listed, note that these are built for eye banks. They examine donor corneas stored in viewing chambers and vials, not patients. They are not an alternative to an XL, SL or CellChek 20 for a clinic.",
        ],
      },
      {
        heading: "What to check before buying a used CellChek",
        paragraphs: ["Ask the seller for these before you agree a price:"],
        bullets: [
          "Sample images and a cell analysis taken on the unit recently, to confirm the optics, focus and software all work.",
          "The Windows version and CellChek software version, and whether the computer is the original one supplied with the system.",
          "The software licence or security key, installation media and the computer, since the analysis software needs them to run.",
          "Whether the unit has been serviced, and what was replaced.",
          "That the patient database has been removed before shipping.",
          "Whether a table, printer or other accessories are included, and the power requirements for your country.",
        ],
      },
      {
        heading: "Other specular microscopes",
        paragraphs: [
          "Konan is not the only maker. Tomey, Nidek and Topcon also make non-contact specular microscopes. If you already use one manufacturer's software in your practice, staying with it makes comparing a patient's results over time easier.",
        ],
      },
      {
        heading: "CellChek units at MP MedPharma",
        paragraphs: [
          "We currently list a Konan CellChek XL running Windows 10, and a stand-alone CellChek unit that analyzes images without a separate computer and includes a photo printer. Ask us for recent sample images, the software version and what is included before you buy.",
        ],
      },
    ],
    related: [
      { label: "Konan CellChek XL", href: "/products/konan-cellchek-xl-specular-microscope" },
      { label: "Konan CellChek stand-alone", href: "/products/konan-cellchek-specular-microscope-stand-alone" },
      { label: "Windows versions on used diagnostic equipment", href: "/guides/windows-version-used-diagnostic-equipment" },
      { label: "Diagnostic equipment", href: "/categories/diagnostic-equipment" },
    ],
  },
  {
    // Search Console (Sep–Dec 2026): "used alcon wavelight ex500" (118
    // impressions), "used excimer laser" (113), "used lasik laser" (49), "ex500"
    // – average position 25–53. Original text; platform facts from Alcon's
    // EX500 page and the FDA PMA P020050 documents. No prices (owner's rule:
    // ranges only for femtosecond and phaco) and no clinical-outcome claims.
    slug: "buying-a-used-alcon-wavelight-ex500",
    title: "Buying a Used Alcon WaveLight EX500 Excimer Laser: What to Check",
    description:
      "How the WaveLight EX500 relates to the 200 Hz and 400 Hz Allegretto lasers, and what to check on a used unit: software, treatment cards, optics, gas, room and installation.",
    publishedAt: "2026-12-21",
    intro:
      "The WaveLight EX500 is one of the most widely used excimer lasers for LASIK and PRK, which is why so many practices look for a used one. Buying an excimer laser second-hand is very different from buying a slit lamp: the value depends on its software, its optics, its gas supply and on a proper reinstallation. This guide explains what the EX500 is and what to check before you buy.",
    sections: [
      {
        heading: "The WaveLight family: 200 Hz, 400 Hz and 500 Hz",
        paragraphs: [
          "The EX500 is the latest member of a family that started with the WaveLight Allegretto Wave (200 Hz) and the Allegretto Wave Eye-Q (400 Hz). All three are 193 nm argon-fluoride excimer lasers covered by the same FDA premarket approval family, P020050, held by Alcon.",
          "The EX500 fires at 500 Hz and uses a 1,050 Hz eye tracker. Alcon designed it to work within the WaveLight Refractive Suite alongside the WaveLight FS200 femtosecond laser, and it supports wavefront-optimized and topography-guided treatments. Topography-guided treatment also needs the Topolyzer diagnostic device, so check whether one is included or can be added.",
          "The older 400 Hz Eye-Q remains in service in many practices and costs less. The main difference a surgeon notices is treatment speed; compare the software and treatment options each unit actually has installed.",
        ],
      },
      {
        heading: "USA model or international model",
        paragraphs: [
          "For use in the United States, buy a USA-configured unit. FDA approval covers specific software and indications, and international units can run different software or offer treatments that are not approved in the US. Ask the seller to confirm in writing which configuration and software version the unit has.",
        ],
      },
      {
        heading: "Software, licences and treatment cards",
        paragraphs: [
          "Excimer lasers are as much software as hardware. WaveLight systems use treatment cards and licensed software options, so ask before you buy:",
        ],
        bullets: [
          "Which software version and treatment options are installed and active.",
          "How treatment cards will be supplied after the sale, and at what cost.",
          "Whether any software licence or service agreement has to be transferred to you, and whether that is possible.",
        ],
      },
      {
        heading: "What to check on the laser itself",
        paragraphs: ["Ask for documents, not just photos:"],
        bullets: [
          "A recent service and calibration report from a qualified excimer engineer, including fluence and beam tests.",
          "The condition of the laser cavity and optics, and which parts were replaced in refurbishment. The cavity and mirrors are the most expensive wear parts on an excimer.",
          "The eye tracker and patient bed, and whether the bed is included.",
          "The gas supply: the premix gas cylinder, the gas cabinet and halogen filter, and the safety equipment your building requires for them.",
          "Error and shot logs, where the system records them.",
        ],
      },
      {
        heading: "The room and the installation",
        paragraphs: [
          "An excimer laser needs a stable room: controlled temperature and humidity, clean power and space for the gas cabinet. Plan the room before the laser ships.",
          "Moving an excimer laser is a specialist job. It should be de-installed, crated, shipped and then reinstalled and calibrated by an engineer trained on WaveLight systems before the first patient. Confirm who does this and that it is included in your quote.",
        ],
      },
      {
        heading: "Other excimer platforms",
        paragraphs: [
          "If an EX500 is outside your budget or timing, the WaveLight 400 Hz and the J&J VISX STAR S4 IR are the other platforms most often found refurbished in the US. Staying with the platform your surgeons already know usually shortens training and keeps treatment planning familiar.",
        ],
      },
      {
        heading: "Excimer lasers at MP MedPharma",
        paragraphs: [
          "We currently list a fully refurbished USA-model WaveLight EX500 with the swivel patient bed, where a Topolyzer can be added, along with WaveLight 400 Hz and VISX S4 IR systems and refurbished 200 Hz and 400 Hz laser cavities. Ask us for the service report, software version and installation plan for any unit.",
        ],
      },
    ],
    related: [
      { label: "WaveLight EX500 (USA)", href: "/products/alcon-wavelight-ex500-excimer-laser-usa" },
      { label: "WaveLight 400 Hz excimer", href: "/products/alcon-wavelight-400hz-excimer" },
      { label: "Used excimer laser checklist", href: "/guides/buying-a-used-excimer-laser-checklist" },
      { label: "Preparing a room for an excimer laser", href: "/guides/preparing-a-room-for-an-excimer-laser" },
      { label: "Microkeratome vs femtosecond flaps", href: "/guides/microkeratome-vs-femtosecond-laser-flaps" },
      { label: "Excimer lasers", href: "/categories/excimer-lasers" },
    ],
  },
];

/**
 * Guides that link to any of `paths` (a category or brand page), most relevant
 * first: a guide linking to more of the paths ranks higher, then newer ones.
 * Product, category and brand pages use this to link back to the guides that
 * already point at them, so the connection runs both ways.
 */
export function guidesLinkingTo(paths: string[], limit = 3): Guide[] {
  return GUIDES.map((guide) => ({
    guide,
    score: guide.related.filter((link) => paths.includes(link.href)).length,
  }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.guide.publishedAt.localeCompare(a.guide.publishedAt))
    .slice(0, limit)
    .map(({ guide }) => guide);
}

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
