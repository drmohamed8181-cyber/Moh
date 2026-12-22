import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronRight, Clock, ExternalLink } from "lucide-react";
import { getProductBySlug } from "@/lib/publicData";
import { HIDDEN_CATEGORY_SLUGS } from "@/lib/specialties";
import { jsonLdScript } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/seo";
import {
  GIGAA_COMING_SOON,
  GIGAA_FACTS,
  GIGAA_LINES,
  GIGAA_RELATIONSHIP,
  GIGAA_SLUG,
  PENDING_NOTICE,
  WHY_GIGAA,
  WHY_MP,
  fdaClearanceUrl,
  type Claim,
  type GigaaProduct,
} from "@/content/gigaa";

// Hand-written profile for Gigaa Laser. This static segment wins over
// brands/[slug], so once Gigaa products are in the catalogue the brand index
// and sitemap list this URL by themselves (see the rule in src/lib/brands.ts).
export const revalidate = 3600;

const PATH = `/brands/${GIGAA_SLUG}`;
const TITLE = "Gigaa Laser: Dental, Hair Removal & Surgical Lasers";
const DESCRIPTION =
  "Gigaa medical diode lasers from MP MedPharma, NJ: CHEESE II dental laser, THEIA808 hair removal and VELAS 1470 nm, each with its FDA 510(k) number. Request a quote.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, images: [{ url: "/devices/Gigaa-CHEESE-II-Official.jpg" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/devices/Gigaa-CHEESE-II-Official.jpg"] },
};

// Unproven claims show, tagged, everywhere except the live site.
const isProduction = process.env.VERCEL_ENV === "production";
const visibleClaims = (claims: Claim[]) => claims.filter((claim) => claim.confirmed || !isProduction);

function contactHref(kind: "quote" | "demo", product = "Gigaa lasers") {
  const subject = kind === "demo" ? `Demo request: ${product}` : `Quote request: ${product}`;
  const message =
    kind === "demo"
      ? `I'd like to book a demo of: ${product}\n\nPractice type and location:\nPreferred dates:`
      : `I'd like a quote for: ${product}\n\nPractice type and location:\nModel and quantity:`;
  return `/contact?${new URLSearchParams({ subject, message }).toString()}`;
}

/** Whether the product's own page exists and is public, so a card never links to a 404. */
async function hasLivePage(slug: string): Promise<boolean> {
  try {
    const product = await getProductBySlug(slug);
    return Boolean(product && product.isAvailable && !HIDDEN_CATEGORY_SLUGS.includes(product.category.slug));
  } catch {
    return false;
  }
}

function ClaimGrid({ claims }: { claims: Claim[] }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
      {visibleClaims(claims).map((claim) => (
        <li key={claim.title} className="flex gap-3">
          <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-gray-900">{claim.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mt-1">{claim.body}</p>
            {!claim.confirmed && (
              <p className="inline-block mt-2 px-2 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-semibold">
                Preview only: confirm before publishing
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ProductPanel({ product, live }: { product: GigaaProduct; live: boolean }) {
  return (
    <article id={product.id} className="scroll-mt-28 bg-white rounded-2xl border border-gray-200 overflow-hidden grid md:grid-cols-[2fr_3fr]">
      <div
        className="relative min-h-72 bg-white border-b md:border-b-0 md:border-r border-gray-100"
        style={product.image?.backdrop ? { background: product.image.backdrop } : undefined}
      >
        {product.image ? (
          <>
            <Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className={product.image.backdrop ? "object-contain" : "object-contain p-8"} />
            {product.image.note && <p className="absolute bottom-3 inset-x-0 text-center text-xs text-gray-500">{product.image.note}</p>}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-100/50">
            <span className="text-sm text-gray-500 font-medium">Photo available on request</span>
          </div>
        )}
      </div>
      <div className="p-6 md:p-8">
        <p className="text-sm text-primary-600 font-medium">{product.kind}</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h3>
        <p className="flex flex-wrap gap-x-4 mt-2">
          {product.k510.map((k510) => (
            <a key={k510} href={fdaClearanceUrl(k510)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 underline underline-offset-4 decoration-gray-300 hover:text-primary-600">
              FDA 510(k) {k510} <ExternalLink size={13} aria-hidden="true" />
              <span className="sr-only">(opens the FDA database in a new tab)</span>
            </a>
          ))}
        </p>

        <h4 className="text-sm font-semibold text-gray-900 mt-6">Cleared uses include</h4>
        <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm text-gray-600 leading-relaxed">
          {product.indications.map((use) => <li key={use}>{use}</li>)}
        </ul>

        <h4 className="text-sm font-semibold text-gray-900 mt-6">Models</h4>
        <dl className="mt-2 divide-y divide-gray-100 border-y border-gray-100 text-sm">
          {product.models.map(({ model, detail }) => (
            <div key={model} className="py-2 flex flex-wrap justify-between gap-x-4">
              <dt className="font-medium text-gray-900">{model}</dt>
              <dd className="text-gray-600">{detail}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
          <Link href={contactHref("quote", product.name)} className="px-5 py-2.5 bg-primary-600 text-white text-sm rounded-xl font-semibold hover:bg-primary-700 transition-colors">
            Request a Quote
          </Link>
          {live && (
            <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:underline">
              View product details <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function GigaaPage() {
  const products = GIGAA_LINES.flatMap((line) => line.products);
  const liveIds = new Set(
    (await Promise.all(products.map(async (p) => ((await hasLivePage(p.slug)) ? p.id : null)))).filter((id) => id !== null)
  );
  const productUrl = (p: GigaaProduct) => (liveIds.has(p.id) ? `${SITE_URL}/products/${p.slug}` : `${SITE_URL}${PATH}#${p.id}`);

  // Products are listed by name and link, not as schema.org Product: Google
  // rejects a Product with no price or review, and these are quote-only (same
  // rule as the product page). Pending devices are left out on purpose.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/brands` },
        { "@type": "ListItem", position: 3, name: "Gigaa Laser", item: `${SITE_URL}${PATH}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      about: {
        "@type": "Organization",
        name: "Gigaa Laser",
        legalName: "Gigaalaser Company Ltd.",
        url: "https://www.gigaamedical.com/",
        foundingDate: "2005",
        address: { "@type": "PostalAddress", addressLocality: "Wuhan", addressRegion: "Hubei", addressCountry: "CN" },
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `Gigaa ${p.name}`, url: productUrl(p) })),
      },
    },
  ];

  return (
    <div className="bg-gray-50">
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />
      ))}

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 pt-10 pb-14 lg:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-blue-200 text-sm mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/brands" className="hover:text-white transition-colors">Brands</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white">Gigaa Laser</span>
          </nav>
          <div className="grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-balance">Gigaa Laser</h1>
              <p className="text-xl md:text-2xl text-blue-100 mt-3 text-balance">Medical diode lasers for dental, aesthetic and vein practices</p>
              <p className="text-blue-100 leading-relaxed mt-6 max-w-2xl">
                Gigaalaser Company Ltd. has built medical diode lasers in Wuhan, China since 2005. Its range runs from
                a compact dental laser for soft-tissue procedures to systems for hair removal, laser-assisted lipolysis and
                endovenous treatment. The models available here are FDA 510(k) cleared, and we list the clearance
                number for each one.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href={contactHref("quote")} className="px-6 py-3 bg-white text-primary-700 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
                  Request a Quote
                </Link>
                <Link href={contactHref("demo")} className="px-6 py-3 border border-white/60 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  Book a Demo
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 lg:p-10 text-center">
              <Image src="/brand/Gigaa-Logo-Official.png" alt="Gigaa logo" width={800} height={385} priority className="w-56 lg:w-72 h-auto mx-auto" />
              <p className="text-gray-700 font-medium mt-8">{GIGAA_RELATIONSHIP}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16" aria-labelledby="why-gigaa">
        <div className="container mx-auto px-4">
          <h2 id="why-gigaa" className="text-3xl font-bold text-gray-900 mb-10">Why Gigaa</h2>
          <ClaimGrid claims={WHY_GIGAA} />
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 space-y-16">
        {GIGAA_LINES.map((line) => (
          <section key={line.id} aria-labelledby={`line-${line.id}`}>
            <h2 id={`line-${line.id}`} className="text-3xl font-bold text-gray-900">{line.heading}</h2>
            <p className="text-gray-600 mt-2 mb-8 max-w-2xl">{line.intro}</p>
            <div className="space-y-6">
              {line.products.map((product) => (
                <ProductPanel key={product.id} product={product} live={liveIds.has(product.id)} />
              ))}
            </div>
          </section>
        ))}
        <p className="text-sm text-gray-500 max-w-3xl !mt-6">
          * Permanent hair reduction is the long-term, stable reduction in the number of hairs regrowing when measured at 6, 9
          and 12 months after the completion of a treatment regime.
        </p>

        <section aria-labelledby="coming-soon">
          <h2 id="coming-soon" className="text-3xl font-bold text-gray-900 mb-8">Coming soon</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {GIGAA_COMING_SOON.map((name) => (
              <div key={name} className="rounded-2xl border border-dashed border-gray-300 p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-900">{name}</h3>
                <p className="flex gap-2 mt-3 text-sm font-medium text-gray-700">
                  <Clock size={16} className="flex-shrink-0 mt-0.5" aria-hidden="true" /> {PENDING_NOTICE}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-white py-16" aria-labelledby="why-mp">
        <div className="container mx-auto px-4">
          <h2 id="why-mp" className="text-3xl font-bold text-gray-900 mb-10">Why buy Gigaa through MP MedPharma</h2>
          <ClaimGrid claims={WHY_MP} />
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16" aria-labelledby="gigaa-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 id="gigaa-cta" className="text-3xl font-bold text-balance">Find the right Gigaa laser for your practice</h2>
          <p className="text-blue-100 mt-3 max-w-xl mx-auto">Tell us what you treat and we will reply with the model, configuration and pricing.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href={contactHref("quote")} className="px-6 py-3 bg-white text-primary-700 rounded-xl font-semibold hover:bg-blue-50 transition-colors">Request a Quote</Link>
            <Link href={contactHref("demo")} className="px-6 py-3 border border-white/60 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">Book a Demo</Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12" aria-labelledby="gigaa-facts">
        <h2 id="gigaa-facts" className="text-lg font-bold text-gray-900 mb-4">Manufacturer details</h2>
        <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-4 text-sm max-w-4xl">
          {GIGAA_FACTS.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-gray-500">{label}</dt>
              <dd className="text-gray-900 font-medium mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="text-sm text-gray-500 leading-relaxed mt-8 max-w-4xl space-y-2">
          <p>Caution: these are prescription devices. Federal law restricts them to sale by or on the order of a licensed practitioner. See the manufacturer&apos;s labeling for full indications, contraindications and warnings.</p>
          <p>FDA establishment registration and 510(k) clearance do not mean that FDA has approved or endorses a company or its products.</p>
          <p>Gigaa, CHEESE, THEIA and VELAS are names used by Gigaalaser Company Ltd. Product photos are the manufacturer&apos;s and are representative; the configuration supplied may differ.</p>
        </div>
      </section>
    </div>
  );
}
