import Image from "next/image";
import Link from "next/link";

export default function PortfolioCard({ portfolio }) {
  if (!portfolio) {
    return null;
  }

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/portofolio/${portfolio.slug}`}
        className="block h-full"
        aria-label={`Lihat portofolio ${portfolio.title}`}
      >
        {/* IMAGE */}
        <div className="relative aspect-[16/8] overflow-hidden bg-gray-200">
          <Image
            src={portfolio.image}
            alt={portfolio.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          {/* Content on Image */}
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
            <p className="inline-flex rounded-full bg-green-700 px-2.5 py-1 text-[13px] sm:text-[15px] font-bold text-white">
              {portfolio.category || "Hasil pekerjaan"}
            </p>

            <h3 className="mt-1.5 line-clamp-1 text-[18px] font-extrabold leading-snug text-white sm:text-[19px]">
              {portfolio.title}
            </h3>

            <p className="mt-0.5 line-clamp-1 text-[15px]  font-semibold text-green-100">
              {portfolio.location}
            </p>
          </div>
        </div>

        {/* CARD FOOTER */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-3 sm:py-2.5">
          <div className="min-w-0">
            <p className="text-[15px] font-extrabold leading-tight text-green-800">
              Lihat selengkapnya
            </p>

            <p className="mt-0.5 line-clamp-1 text-[14px] leading-tight text-gray-500">
              Informasi dan detail pekerjaan
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-base font-black leading-none text-green-700 transition group-hover:bg-green-700 group-hover:text-white"
          >
            →
          </span>
        </div>

      </Link>
    </article>
  );
}
