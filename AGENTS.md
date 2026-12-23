<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Compliance check on every change

Before building or shipping anything for MP MedPharma, check that it doesn't break a rule or guideline that applies to it, and tell the owner about any conflict before writing code. That includes:

- **Anthropic Usage Policy (owner's critical rule, Nov 17, 2026)**: all work done with Claude for MP MedPharma must comply with Anthropic's current Usage Policy (https://www.anthropic.com/aup). In practice: never infringe third-party intellectual property (no other dealers' photos or copied text), never create deceptive content (no misleading product photos, fake reviews or testimonials, invented records, or impersonating a person or company), and follow the laws that apply to selling refurbished medical devices. When in doubt, choose the compliant option and tell the owner, even if it means a listing has no photo.

- **Copyright and permissions**: only modify or brand (e.g. watermark) images and text the business owns or has permission for. LaserLocators (ophthalmology) and the dental chair supplier are partners whose agreements allow using and modifying their product photos, including the logo stamp. Manufacturer photos may be cropped and cleaned as described under product photos, but never carry the MP MedPharma logo stamp. Other dealers' and stores' photos of their own units (e.g. the LightMed Sapphire photo from another store) are not used.
- **Ophthalmology product photos** (owner's rule, revised Nov 8, 2026): Laser Locators (laserlocators.com, including its WordPress media library and its public product catalogue) is always checked first. Before publishing one of their photos, remove anything that points customers to Laser Locators (their backgrounds, logos, watermarks, prices or promo text). Only when Laser Locators has no photo of the model, use another source: manufacturer websites, brochures and press material first. Those photos may be cropped and put on a clean white background, and promo badges or text removed, but the equipment itself is never altered. Name them `-Official` so the logo stamp skips them. A close model of the same platform is acceptable when the exact one has no photo. Never use another dealer's photo of its own unit (their copyright), and never present an AI-generated image as the product. When Laser Locators' photo of the model shows extra equipment the listing doesn't include (a slit lamp, table or arm), still use it (owner's decision, Dec 23, 2026: their photos show the actual product) and add one line to the listing saying what the photo shows and what isn't included. Don't use a Laser Locators photo that shows a different item altogether (e.g. a laser photo for an LIO-only listing). Products with no photo show "Photo available on request". Don't ask Laser Locators to photograph a specific unit unless a buyer is seriously interested. Photos are representative, not the actual unit, and product pages say so.
- **Trademarks**: manufacturer names and logos may describe products, but must not suggest the business is the manufacturer or an authorized dealer unless it is.
- **Google Search and Merchant Center**: structured data, sitemaps and product feeds must match what the page shows and use clean product images (no watermarks or promotional overlays).
- **Medical device selling**: no health claims beyond the manufacturer's labeling; follow FDA and other applicable rules for resale of refurbished devices.
- **Privacy**: customer and seller data (emails, phone numbers, serial numbers in photos) stays private; follow the existing patterns (e.g. seller photos use private Cloudinary delivery).
- **Platform terms**: Vercel, Supabase, Cloudinary, Stripe, Resend and any other service the site uses.
- **Accessibility**: images keep meaningful alt text; interactive elements work by keyboard.

When unsure, say so and recommend checking with the relevant party (lawyer, partner, platform docs) rather than guessing.

# Pricing rule for partner list updates (owner's rule, Dec 11, 2026)

When syncing to a new Laser Locators list, `dealerPrice` is always set to their new reseller (cost) price, but the public listing price (`retailPrice`) follows these rules:

- **Laser Locators lowers a price:** keep our listing price as it is. Never lower it, and don't show a price drop.
- **Laser Locators raises a price:** raise our listing price by the same amount as the cost increase, so our margin stays the same as before (e.g. cost $15,000 → $16,000 with list $18,000 becomes list $19,000).
- **New products:** list at Laser Locators' list price (MSRP).
- A listing price the owner set by hand above Laser Locators' list price stays as it is.

# Buying equipment from sellers (owner's rule, Dec 23, 2026)

MP MedPharma never buys equipment on its own account. An offer to a seller (a
"Sell your equipment" form, an email offering a unit or a whole office) is made
only when Laser Locators (Joey) has approved buying it. Until then, replies to
sellers may ask for photos, serial numbers, condition and authority to sell, but
must not promise to buy or name a price. If Laser Locators is not interested,
draft a polite decline. Never contact Laser Locators on the owner's behalf; the
owner checks with Joey himself.

# The owner's Google account

The business's Google accounts (Google Search Console, Google Business Profile,
Analytics, and the Gmail inbox those services email) are on
**dr.mohamed8181@gmail.com**. Before advising on search visibility, the Business
Profile or any Google service:

- Check that inbox first (it is connected as the Gmail connector) for Search
  Console, Business Profile and Analytics messages, and base the advice on what
  they say.
- Never suggest creating a new Google account or a second Business Profile; one
  already exists on this account.
- Read earlier work in `docs/` (for example `docs/GOOGLE_BUSINESS_PROFILE.md`
  and `docs/EXPOSURE_PLAYBOOK.md`) before repeating steps the owner has done.
