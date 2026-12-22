import Image from "next/image";
import Link from "next/link";
import type { LaserPage } from "@/content/lasers";

/** Links a specialty's product listing to its laser page, which has no database listings. */
export default function LaserLineBanner({ page }: { page: LaserPage }) {
  const { src, alt, width, height } = page.hero;
  return (
    <Link
      href={`/lasers/${page.slug}`}
      className="group mb-6 flex items-center gap-5 sm:gap-8 rounded-2xl bg-gradient-to-r from-primary-900 to-primary-700 px-6 py-5 sm:px-8 text-white"
    >
      <Image src={src} alt={alt} width={width} height={height} sizes="140px" className="h-28 sm:h-36 w-auto" />
      <span>
        <span className="block font-display font-semibold text-2xl sm:text-3xl">{page.name}</span>
        <span className="block text-sm sm:text-base text-blue-100 mt-1">
          {page.products.map((laser) => `${laser.name}, FDA 510(k) ${laser.k510}`).join("; ")}
        </span>
        <span className="block mt-3 font-semibold text-gold-300 group-hover:underline underline-offset-4">
          {page.products.length === 1 ? "See the laser" : "See the lasers"}
        </span>
      </span>
    </Link>
  );
}
