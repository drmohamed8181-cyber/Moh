import type { Metadata } from "next";
import {
  getCatalogProducts,
  getFeaturedProducts,
  getHeroProducts,
  getHeroSlides,
  getHomeCategories,
  getPublicBrands,
  getSiteSettings,
} from "@/lib/publicData";
import HeroSlider from "@/components/shop/HeroSlider";
import CategoryGrid from "@/components/shop/CategoryGrid";
import SpecialtiesSection from "@/components/shop/SpecialtiesSection";
import FeaturedProducts from "@/components/shop/FeaturedProducts";
import HomeIntro from "@/components/shop/HomeIntro";
import AboutSection from "@/components/shop/AboutSection";
import NewsletterBox from "@/components/ui/NewsletterBox";
import CatalogPromo from "@/components/home/CatalogPromo";
import Testimonials from "@/components/shop/Testimonials";
import { getApprovedTestimonials } from "@/lib/testimonials";
import { CATALOGS } from "@/lib/catalogs";
import { Truck, Shield, Award, Headphones } from "lucide-react";

// The homepage is the same for every visitor, so it is prerendered and served
// from the ISR cache rather than rebuilt per request. It was `force-dynamic`,
// which meant every crawl paid for five database queries; this site is crawled
// about monthly, and response time is part of what that budget is spent on.
//
// Freshness comes from tag invalidation, not this TTL: the admin product,
// category, settings and hero-slide routes expire the tags these reads carry,
// so an edit still shows up immediately. See src/lib/publicData.ts.
export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

async function getHomeData() {
  const [heroProducts, slides, categories, products, settings, brands, testimonials] = await Promise.all([
    getHeroProducts(),
    getHeroSlides(),
    getHomeCategories(),
    getFeaturedProducts(),
    // Already degrades to {} on its own; the chrome has its own defaults.
    getSiteSettings(),
    // The brand strip is decoration, so it stays optional even though a
    // failure here almost certainly means the reads above have thrown too.
    getPublicBrands().catch(() => []),
    // Already degrades to [] on its own: the section is optional.
    getApprovedTestimonials(),
  ]);
  // Item counts on the catalog banner are a nicety: without them it still works.
  const catalogCounts = await Promise.all(
    CATALOGS.map((catalog) => getCatalogProducts(catalog.specialty).then((items) => items.length, () => null))
  );

  return { heroProducts, slides, categories, products, settings, brands, catalogCounts, testimonials };
}

// Only claims the business actually makes elsewhere on the site (see /about
// and the equipment acquisition program). The template's "FDA & CE certified",
// "ISO 13485" and "24/7" lines were removed: buyers of capital equipment check.
const trustFeatures = [
  { icon: Shield, title: "Documented Service History", description: "Every unit ships with its service records" },
  { icon: Award, title: "Warranty on Every Unit", description: "New and refurbished ophthalmic; new dental" },
  { icon: Headphones, title: "Installation & Training", description: "Ophthalmic equipment: delivery and clinical training" },
  { icon: Truck, title: "We Buy Used Ophthalmic Equipment", description: "Fair, transparent offers on the device you retire" },
];

export default async function HomePage() {
  const { heroProducts, slides, categories, products, settings, brands, catalogCounts, testimonials } = await getHomeData();

  // Products chosen in Admin → Products take over the hero; the hand-made
  // slides from Admin → Homepage are the fallback when none are chosen.
  const heroSlides = heroProducts.length > 0 ? heroProducts : slides.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description ?? "",
    image: s.image,
    buttonText: s.buttonText ?? "Learn More",
    buttonLink: s.buttonLink ?? "/products",
  }));

  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* Trust bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustFeatures.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{title}</p>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CatalogPromo counts={catalogCounts} />

      <HomeIntro brands={brands} />
      <SpecialtiesSection />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={products} />
      {testimonials.length > 0 && (
        <div className="bg-slate-50 border-t border-slate-100">
          <Testimonials testimonials={testimonials} className="max-w-7xl mx-auto px-4 sm:px-6 py-16" />
        </div>
      )}
      <AboutSection
        title={settings.aboutTitle}
        description={settings.aboutDescription}
        image={settings.aboutImage}
      />

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <NewsletterBox />
        </div>
      </section>
    </>
  );
}
