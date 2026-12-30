"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Mail, Heart, Shield, Truck, RotateCcw, HandCoins, ChevronRight, ZoomIn, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { buildFinancingHref, buildInquiryHref, formatPrice, NO_PHOTO_IMAGE } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlistStore";
import { watermarkedSrc, watermarkLoader } from "@/lib/watermark";
import NotifyMeButton from "@/components/product/NotifyMeButton";
import { productBrand } from "@/lib/brands";

interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  images: string[];
  publicPrice?: number | null;
  previousPublicPrice?: number | null;
  shortDesc?: string | null;
  description?: string | null;
  specifications?: Record<string, string> | null;
  features: string[];
  accessories: string[];
  indications: string[];
  clinicalEvidence: string[];
  isAvailable: boolean;
  stockQty: number;
  isSold?: boolean;
  manufacturer?: string | null;
  warranty?: string | null;
  weight?: number | null;
  dimensions?: string | null;
  category?: { name: string; slug: string } | null;
  watermark?: boolean;
}

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const brand = productBrand(product);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "features" | "accessories" | "indications" | "evidence">("desc");
  const { data: session } = useSession();
  const router = useRouter();
  const wishlisted = useWishlistStore((s) => s.isWishlisted(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  // If the stamped copy can't be made, fall back to the original photos.
  const [stampFailed, setStampFailed] = useState(false);
  const stamped = Boolean(product.watermark && !stampFailed);
  const images = stamped ? product.images.map(watermarkedSrc) : product.images;
  // Stamped photos are sized by the watermark route (no Vercel image
  // transformations), with sizes so the browser asks for the width it shows.
  // Unstamped photos keep their current URLs: new widths for those would each
  // be a new transformation.
  const mainImageProps = stamped ? { loader: watermarkLoader, sizes: "(min-width: 1024px) 50vw, 100vw" } : {};
  const thumbImageProps = stamped ? { loader: watermarkLoader, sizes: "80px" } : {};

  const handleWishlistClick = () => {
    if (!session?.user) {
      toast.error("Please sign in to save items to your wishlist.");
      router.push("/login");
      return;
    }
    toggleWishlist(product.id);
  };

  const inquiryHref = buildInquiryHref({
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    category: product.category?.name,
    similar: product.isSold,
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b bg-gray-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-primary-600">Home</Link>
            <ChevronRight size={12} />
            <Link href="/products" className="hover:text-primary-600">Products</Link>
            {product.category && (
              <>
                <ChevronRight size={12} />
                <Link href={`/categories/${product.category.slug}`} className="hover:text-primary-600">{product.category.name}</Link>
              </>
            )}
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            {images.length > 0 ? (
              <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4 group">
                <Image
                  src={images[selectedImage] ?? images[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  {...mainImageProps}
                  priority
                  onError={stamped ? () => setStampFailed(true) : undefined}
                />
                <button className="absolute top-4 right-4 w-9 h-9 bg-white shadow rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={16} className="text-gray-600" />
                </button>
              </div>
            ) : (
              // No photo on file yet: our branded "Photo available on request"
              // card, never a stock or generated picture. It is display-only.
              // Structured data, the sitemap and social tags read
              // product.images, so Google never gets it as a product photo.
              <div className="mb-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={NO_PHOTO_IMAGE}
                    alt={`${product.name}: photo available on request`}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-gray-500">
                    Ask us and we&apos;ll send photos and details of this {product.isSold ? "model" : "unit"}.
                  </p>
                  <Link
                    href={inquiryHref}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-white border border-primary-200 text-primary-700 hover:border-primary-400 hover:bg-primary-50"
                  >
                    <Mail size={15} aria-hidden="true" /> Request photos
                  </Link>
                </div>
              </div>
            )}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? "border-primary-600" : "border-gray-200 hover:border-primary-300"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-contain p-1" {...thumbImageProps} />
                  </button>
                ))}
              </div>
            )}
            {product.images.length > 0 && (
              <p className="mt-3 text-xs text-gray-500">
                Representative image. The unit supplied may differ in appearance and configuration.
              </p>
            )}
          </div>

          {/* Details */}
          <div>
            {product.category && (
              <Link href={`/categories/${product.category.slug}`} className="text-sm text-primary-600 font-medium uppercase tracking-wide hover:underline">
                {product.category.name}
              </Link>
            )}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-3">{product.name}</h1>

            <span className={`inline-flex items-center gap-1.5 text-sm font-medium mb-4 ${product.isAvailable && !product.isSold ? "text-green-600" : "text-gray-500"}`}>
              <CheckCircle2 size={15} />
              {product.isSold ? "Unavailable at the moment" : product.isAvailable ? "In Inventory" : "Currently Unavailable"}
            </span>

            {product.shortDesc && (
              <p className="text-gray-600 leading-relaxed mb-6">{product.shortDesc}</p>
            )}

            {/* SKU / Manufacturer */}
            <div className="text-xs text-gray-500 space-y-1 mb-6">
              <p>SKU: <span className="text-gray-700">{product.sku}</span></p>
              {/* Links to the brand page (one page per company, see lib/brands.ts),
                  so every unit passes visitors and link value to its brand. */}
              {brand ? (
                <p>
                  Manufacturer:{" "}
                  <Link href={`/brands/${brand.slug}`} className="text-primary-600 hover:underline">
                    {product.manufacturer?.trim() || brand.name}
                  </Link>
                </p>
              ) : (
                product.manufacturer && <p>Manufacturer: <span className="text-gray-700">{product.manufacturer}</span></p>
              )}
              {/* Warranty terms differ by product and country, so the page never states one fixed term. */}
              <p>Warranty: <span className="text-gray-700">terms vary by product and country, confirmed with your quote</span></p>
            </div>

            {/* Pricing + Inquiry */}
            <div className="flex flex-wrap items-center gap-4 mb-5 p-5 bg-gray-50 rounded-xl">
              <div className="flex-1">
                <p className="text-[11px] text-gray-400 uppercase tracking-wide font-medium mb-0.5">Pricing</p>
                {product.isSold ? (
                  <p className="text-lg font-semibold text-gray-500">Unavailable</p>
                ) : product.publicPrice != null ? (
                  <>
                    {product.previousPublicPrice != null && (
                      <p className="text-sm text-gray-400 line-through">{formatPrice(product.previousPublicPrice)}</p>
                    )}
                    <p className="text-lg font-semibold text-gray-900">{formatPrice(product.publicPrice)}</p>
                  </>
                ) : (
                  <p className="text-lg font-semibold text-gray-800 italic">Price on Request</p>
                )}
              </div>
              <Link
                href={inquiryHref}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold bg-primary-600 text-white hover:bg-primary-700 transition-all"
              >
                <Mail size={18} /> {product.isSold ? "Inquire for Similar" : "Inquire Now"}
              </Link>
              <button
                onClick={handleWishlistClick}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${
                  wishlisted ? "border-red-500 bg-red-50 text-red-500" : "border-gray-200 bg-white text-gray-500 hover:border-red-300"
                }`}
              >
                <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
              </button>
              {/* Full-width row under the price. No rates, amounts or partner names here. */}
              <div className="w-full pt-3 border-t border-gray-200">
                <Link
                  href={buildFinancingHref({ name: product.name, slug: product.slug, sku: product.sku })}
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-primary-600 underline-offset-2 hover:underline"
                >
                  <HandCoins size={16} aria-hidden="true" /> Financing available
                </Link>
                <p className="text-xs text-gray-500">Ask us about flexible payment options.</p>
              </div>
            </div>

            {(product.isSold || !product.isAvailable) && (
              <NotifyMeButton
                productId={product.id}
                productName={product.name}
                defaultEmail={session?.user?.email}
                defaultName={session?.user?.name}
              />
            )}

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-xl">
              {[
                { icon: Shield, text: "Certified Quality" },
                { icon: Truck, text: "White-Glove Delivery" },
                { icon: RotateCcw, text: "Warranty Included" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-1">
                  <Icon size={18} className="text-primary-600" />
                  <span className="text-xs text-gray-600 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-gray-200 gap-1">
            {([
              ["desc", "Description"],
              ["features", "Features"],
              ["accessories", "Accessories"],
              ["specs", "Specifications"],
              ["indications", "Indications"],
              ["evidence", "Clinical Evidence"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === key
                    ? "border-primary-600 text-primary-600"
                    : "border-transparent text-gray-600 hover:text-primary-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === "desc" && (
              <div className="prose max-w-none text-gray-700 leading-relaxed">
                {product.description
                  ? product.description.split("\n").map((p, i) => <p key={i} className="mb-4">{p}</p>)
                  : <p className="text-gray-500">No description available.</p>}
              </div>
            )}

            {activeTab === "specs" && product.specifications && (
              <table className="w-full max-w-2xl border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], i) => (
                    <tr key={key} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 text-sm font-medium text-gray-700 w-40">{key}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === "features" && (
              <ul className="space-y-3 max-w-xl">
                {product.features.length > 0 ? product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{f}</span>
                  </li>
                )) : <p className="text-gray-500">No features listed.</p>}
              </ul>
            )}

            {activeTab === "accessories" && (
              <ul className="space-y-3 max-w-xl">
                {product.accessories.length > 0 ? product.accessories.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-primary-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{a}</span>
                  </li>
                )) : <p className="text-gray-500">No accessories listed.</p>}
              </ul>
            )}

            {activeTab === "indications" && (
              <ul className="space-y-3 max-w-xl">
                {product.indications.length > 0 ? product.indications.map((ind) => (
                  <li key={ind} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-primary-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{ind}</span>
                  </li>
                )) : <p className="text-gray-500">No indications listed.</p>}
              </ul>
            )}

            {activeTab === "evidence" && (
              <ul className="space-y-4 max-w-2xl">
                {product.clinicalEvidence.length > 0 ? product.clinicalEvidence.map((c) => (
                  <li key={c} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                    <CheckCircle2 size={16} className="text-primary-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700 leading-relaxed">{c}</span>
                  </li>
                )) : <p className="text-gray-500">No clinical evidence listed.</p>}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
