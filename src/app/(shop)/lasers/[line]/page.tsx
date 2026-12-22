import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getProductBySlug } from "@/lib/publicData";
import { HIDDEN_CATEGORY_SLUGS } from "@/lib/specialties";
import { jsonLdScript } from "@/lib/jsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { LASER_PAGES, LIVE_LASER_PAGES, PENDING_NOTICE, RELATIONSHIP_NOTE, WARRANTY, WHY_MP, type LaserProduct } from "@/content/lasers";

export const revalidate = 3600;

export const dynamicParams = false;

// Unproven claims show, tagged, everywhere except the live site.
const isProduction = process.env.VERCEL_ENV === "production";
// Likewise a page whose section has not launched yet.
const PAGES = isProduction ? LIVE_LASER_PAGES : LASER_PAGES;

interface Props {
  params: Promise<{ line: string }>;
}

export function generateStaticParams() {
  return PAGES.map(({ slug }) => ({ line: slug }));
}

async function resolvePage(params: Props["params"]) {
  const { line } = await params;
  return PAGES.find(({ slug }) => slug === line) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, seoTitle: title, seoDescription: description, hero } = await resolvePage(params);
  return {
    title,
    description,
    alternates: { canonical: `/lasers/${slug}` },
    openGraph: { type: "website", title, description, images: [{ url: hero.src }] },
    twitter: { card: "summary_large_image", title, description, images: [hero.src] },
  };
}

const GOLD_BUTTON = "inline-block px-7 py-3.5 rounded-full bg-gold-400 text-primary-900 font-semibold hover:bg-gold-300 transition-colors";
const SERIF = "font-display lining-nums font-semibold tracking-tight text-balance";

function contactHref(kind: "quote" | "demo", product: string) {
  const subject = kind === "demo" ? `Demo request: ${product}` : `Quote request: ${product}`;
  const message =
    kind === "demo"
      ? `I'd like to book a demo of: ${product}\n\nPractice type and location:\nPreferred dates:`
      : `I'd like a quote for: ${product}\n\nPractice type and location:\nModel and quantity:`;
  return `/contact?${new URLSearchParams({ subject, message }).toString()}`;
}

/** Whether the product's own page exists and is public, so we never link to a 404. */
async function hasLivePage(slug: string): Promise<boolean> {
  try {
    const product = await getProductBySlug(slug);
    return Boolean(product && product.isAvailable && !HIDDEN_CATEGORY_SLUGS.includes(product.category.slug));
  } catch {
    return false;
  }
}

function PreviewTag() {
  return (
    <span className="block w-fit mt-2 px-2 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-semibold">
      Preview only: confirm before publishing
    </span>
  );
}

function LaserSection({ laser, index, live }: { laser: LaserProduct; index: number; live: boolean }) {
  // A laser with no photo yet gets the dark, type-led treatment instead.
  const dark = !laser.image;
  const muted = dark ? "text-blue-100/80" : "text-gray-600";
  const line = dark ? "border-white/15" : "border-gray-900/10";

  return (
    <section
      id={laser.id}
      aria-labelledby={`${laser.id}-name`}
      className={`scroll-mt-24 ${dark ? "bg-primary-900 text-white" : "bg-gradient-to-b from-white to-[#e6edf5] text-gray-900"}`}
    >
      <div className="container mx-auto px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className={index % 2 === 1 ? "lg:order-2" : ""}>
          {laser.image ? (
            <figure>
              <Image
                src={laser.image.src}
                alt={laser.image.alt}
                width={laser.image.width}
                height={laser.image.height}
                sizes="(min-width: 1024px) 45vw, 90vw"
                className={`h-auto w-full ${laser.image.src.includes("-Studio-") ? "rounded-3xl" : ""}`}
              />
              {laser.image.note && <figcaption className="text-center text-sm text-gray-500 mt-4">{laser.image.note}</figcaption>}
            </figure>
          ) : (
            <div className="text-center">
              <p className="font-display lining-nums font-semibold leading-none text-gold-400 text-[9rem] sm:text-[13rem] lg:text-[16rem]">808</p>
              <p className="text-blue-100 text-lg">nanometer wavelength</p>
              <p className="text-blue-100/70 text-sm mt-6">Photo available on request</p>
            </div>
          )}
        </div>

        <div>
          <p className={dark ? "text-gold-300" : "text-primary-600"}>{laser.kind}</p>
          <h2 id={`${laser.id}-name`} className={`${SERIF} text-5xl md:text-6xl mt-1`}>{laser.name}</h2>
          <p className={`text-lg leading-relaxed mt-4 max-w-xl ${muted}`}>{laser.summary}</p>

          <dl className="flex flex-wrap items-start gap-x-12 gap-y-4 mt-8">
            {laser.figures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className={`text-sm ${muted}`}>{label}</dt>
                <dd className="font-display lining-nums font-semibold text-4xl">{value}</dd>
              </div>
            ))}
            {(WARRANTY.confirmed || !isProduction) && (
              <div className="flex flex-col-reverse">
                <dt className={`text-sm ${muted}`}>warranty{!WARRANTY.confirmed && <PreviewTag />}</dt>
                <dd className="font-display lining-nums font-semibold text-4xl">3 years</dd>
              </div>
            )}
          </dl>

          {!laser.procedures && (
            <>
              <h3 className="font-semibold mt-10">Cleared uses include</h3>
              <ul className={`mt-3 space-y-2 list-disc pl-5 leading-relaxed ${muted}`}>
                {laser.uses.map((use) => <li key={use}>{use}</li>)}
              </ul>
            </>
          )}

          {laser.models.length > 1 && (
            <dl className={`mt-8 border-t ${line}`}>
              {laser.models.map(({ model, detail }) => (
                <div key={model} className={`py-3 border-b ${line} flex flex-wrap justify-between gap-x-4`}>
                  <dt className="font-medium">{model}</dt>
                  <dd className={muted}>{detail}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
            <Link href={contactHref("quote", laser.name)} className={dark ? GOLD_BUTTON : "inline-block px-7 py-3.5 rounded-full bg-primary-900 text-white font-semibold hover:bg-primary-700 transition-colors"}>
              Request a Quote
            </Link>
            {live && (
              <Link href={`/products/${laser.slug}`} className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4">
                View full details <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
            <p className={`text-sm ${muted}`}>FDA 510(k) {laser.k510}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the laser does well, and every procedure it is cleared for. */
function LaserDetail({ laser }: { laser: LaserProduct }) {
  return (
    <>
      {laser.highlights && (
        <section className="bg-white" aria-labelledby={`${laser.id}-highlights`}>
          <div className="container mx-auto px-4 py-20 lg:py-28">
            <h2 id={`${laser.id}-highlights`} className={`${SERIF} text-4xl md:text-5xl text-gray-900 max-w-2xl`}>
              Why choose the {laser.name}
            </h2>
            <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
              {laser.highlights.map(({ title, body }) => (
                <li key={title} className="border-t border-gray-200 pt-5">
                  <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                  <p className="text-gray-600 leading-relaxed mt-2">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {laser.comparison && (
        <section className="bg-gradient-to-b from-white to-[#e6edf5]" aria-labelledby={`${laser.id}-comparison`}>
          <div className="container mx-auto px-4 pb-20 lg:pb-28">
            <h2 id={`${laser.id}-comparison`} className={`${SERIF} text-4xl md:text-5xl text-gray-900 max-w-2xl`}>How the {laser.name} compares</h2>
            <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white">
              <table className="w-full table-fixed text-left text-sm sm:text-base lg:text-lg">
                <thead>
                  <tr className="align-bottom">
                    <th scope="col" className="w-[30%] p-3 sm:px-8 sm:py-6"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="bg-primary-900 p-3 sm:px-8 sm:py-6 font-display lining-nums font-semibold text-xl sm:text-3xl text-gold-300">{laser.name}</th>
                    <th scope="col" className="p-3 sm:px-8 sm:py-6 font-semibold text-gray-600">{laser.comparison.others}</th>
                  </tr>
                </thead>
                <tbody>
                  {laser.comparison.rows.map((row) => (
                    <tr key={row.feature} className="align-top">
                      <th scope="row" className="border-t border-gray-200 p-3 sm:px-8 sm:py-5 font-medium text-gray-900">{row.feature}</th>
                      <td className="border-t border-white/15 bg-primary-900 p-3 sm:px-8 sm:py-5 font-semibold text-white">{row.ours}</td>
                      <td className="border-t border-gray-200 p-3 sm:px-8 sm:py-5 text-gray-600">{row.others}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-4xl text-sm leading-relaxed text-gray-600">{laser.comparison.note}</p>
          </div>
        </section>
      )}
      {laser.procedures && (
        <section className="bg-primary-900 text-white" aria-labelledby={`${laser.id}-procedures`}>
          <div className="container mx-auto px-4 py-20 lg:py-28">
            <h2 id={`${laser.id}-procedures`} className={`${SERIF} text-4xl md:text-5xl max-w-2xl`}>What it is cleared to treat</h2>
            <p className="text-blue-100 mt-4">Indications under FDA 510(k) {laser.k510}.</p>
            <div className="mt-12 sm:columns-2 lg:columns-3 gap-12">
              {laser.procedures.map(({ group, items }) => (
                <div key={group} className="break-inside-avoid mb-10">
                  <h3 className="font-display lining-nums font-semibold text-2xl text-gold-300">{group}</h3>
                  <ul className="mt-3 space-y-2 text-blue-100 leading-relaxed">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default async function LaserLinePage({ params }: Props) {
  const page = await resolvePage(params);
  const url = `${SITE_URL}/lasers/${page.slug}`;
  const portraitHero = page.hero.height > page.hero.width;
  const others = PAGES.filter(({ slug }) => slug !== page.slug);
  const live = await Promise.all(page.products.map((laser) => hasLivePage(laser.slug)));
  const claims = WHY_MP.filter((claim) => claim.confirmed || !isProduction);

  // Lasers are listed by name and link, not as schema.org Product: Google
  // rejects a Product with no price or review, and these are quote-only (same
  // rule as the product page). Pending devices are left out on purpose.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.seoTitle,
      description: page.seoDescription,
      url,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: page.products.map((laser, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${laser.name} ${laser.kind}`,
          url: live[i] ? `${SITE_URL}/products/${laser.slug}` : `${url}#${laser.id}`,
        })),
      },
    },
  ];

  return (
    <div>
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />
      ))}

      <section className="relative overflow-hidden bg-primary-900 text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_55%,#0b4a8f_0%,transparent_58%)]" />
        <div className="relative container mx-auto px-4 pt-14 lg:pt-20 grid lg:grid-cols-[5fr_7fr] gap-8 items-center">
          <div>
            <h1 className={`${SERIF} text-5xl md:text-6xl xl:text-7xl leading-[1.02]`}>{page.heading}</h1>
            <p className="text-lg text-blue-100 leading-relaxed mt-6 max-w-lg">
              {page.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-9">
              <Link href={contactHref("quote", page.name)} className={GOLD_BUTTON}>Request a Quote</Link>
              <Link href={contactHref("demo", page.name)} className="inline-block px-7 py-3.5 rounded-full border border-white/40 font-semibold hover:bg-white/10 transition-colors">
                Book a Demo
              </Link>
            </div>
          </div>
          <Image
            src={page.hero.src}
            alt={page.hero.alt}
            width={page.hero.width}
            height={page.hero.height}
            priority
            sizes={portraitHero ? "(min-width: 1024px) 480px, 80vw" : "(min-width: 1024px) 58vw, 100vw"}
            className={portraitHero ? "mx-auto h-auto w-4/5 max-w-[26rem]" : "w-full h-auto scale-110 lg:scale-[1.18] lg:translate-x-6"}
          />
        </div>
        {page.products.length > 1 ? (
          <nav aria-label="Lasers on this page" className="relative container mx-auto px-4 mt-6 lg:mt-10">
            <ul className="grid sm:grid-cols-2 border-t border-white/15">
              {page.products.map((laser) => (
                <li key={laser.id} className="border-b sm:border-b-0 border-white/15 last:border-b-0">
                  <a href={`#${laser.id}`} className="group block py-5 lg:py-7">
                    <span className="font-display lining-nums font-semibold text-2xl group-hover:text-gold-300 transition-colors">{laser.name}</span>
                    <span className="block text-sm text-blue-100/80 mt-0.5">{laser.kind}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <div className="pb-14 lg:pb-20" />
        )}
      </section>

      {page.products.map((laser, i) => (
        <div key={laser.id}>
          <LaserSection laser={laser} index={i} live={live[i]} />
          <LaserDetail laser={laser} />
        </div>
      ))}

      <section className="bg-white" aria-labelledby="why-mp">
        <div className="container mx-auto px-4 py-20 lg:py-28 grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-20">
          <h2 id="why-mp" className={`${SERIF} text-4xl md:text-5xl text-gray-900`}>Why buy from MP MedPharma</h2>
          <ul className="border-t border-gray-200">
            {claims.map((claim) => (
              <li key={claim.title} className="py-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">{claim.title}</h3>
                <p className="text-gray-600 leading-relaxed mt-1">{claim.body}</p>
                {!claim.confirmed && <PreviewTag />}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-200" aria-labelledby="coming-soon">
        <div className="container mx-auto px-4 py-16 grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-20">
          <h2 id="coming-soon" className={`${SERIF} text-3xl md:text-4xl text-gray-900`}>Coming soon</h2>
          <ul className="grid sm:grid-cols-2 gap-8">
            {page.comingSoon.map((name) => (
              <li key={name}>
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">{PENDING_NOTICE}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary-900 text-white" aria-labelledby="laser-cta">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#0b4a8f_0%,transparent_65%)]" />
        <div className="relative container mx-auto px-4 py-20 lg:py-24 text-center">
          <h2 id="laser-cta" className={`${SERIF} text-4xl md:text-5xl`}>{page.ctaHeading}</h2>
          <p className="text-blue-100 mt-4 max-w-xl mx-auto text-balance">Tell us what you treat and we will reply with the model, configuration and pricing.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href={contactHref("quote", page.name)} className={GOLD_BUTTON}>Request a Quote</Link>
            <Link href={contactHref("demo", page.name)} className="inline-block px-7 py-3.5 rounded-full border border-white/40 font-semibold hover:bg-white/10 transition-colors">Book a Demo</Link>
          </div>
          {others.map((other) => (
            <p key={other.slug} className="mt-8 text-blue-100">
              Looking for something else?{" "}
              <Link href={`/lasers/${other.slug}`} className="font-semibold text-white underline underline-offset-4">See our {other.name.toLowerCase()}</Link>
            </p>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <div className="container mx-auto px-4 py-10 text-sm text-gray-500 leading-relaxed space-y-2">
          {page.products.some(({ uses }) => uses.some((use) => use.includes("*"))) && (
            <p>* Permanent hair reduction is the long-term, stable reduction in the number of hairs regrowing when measured at 6, 9 and 12 months after the completion of a treatment regime.</p>
          )}
          {page.products.some(({ figures }) => figures.some(({ label }) => label.includes("*"))) && (
            <p>* Battery time at maximum output, in pulsed mode or continuous mode with intermittent use, as stated in the 510(k) summary.</p>
          )}
          <p>Caution: these are prescription devices. Federal law restricts them to sale by or on the order of a licensed practitioner. See the labeling for full indications, contraindications and warnings. FDA 510(k) clearance does not mean that FDA has approved or endorses a product or company.</p>
          <p>{RELATIONSHIP_NOTE} Product photos are representative; the configuration supplied may differ.</p>
        </div>
      </div>
    </div>
  );
}
