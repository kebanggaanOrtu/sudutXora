import Image from "next/image";
import Link from "next/link";

export default function PortfolioCard({ portfolio }) {
  if (!portfolio) {
    return null;
  }

  return (
    <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link
        href={`/portofolio/${portfolio.slug}`}
        className="block h-full"
        aria-label={`Lihat portofolio ${portfolio.title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          <Image
            src={portfolio.image}
            alt={portfolio.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="inline-flex rounded-full bg-green-700 px-4 py-1.5 text-sm font-bold text-white">
              {portfolio.category || "Hasil pekerjaan"}
            </p>

            <h3 className="mt-3 text-2xl font-extrabold leading-snug text-white">
              {portfolio.title}
            </h3>

            <p className="mt-2 text-base font-semibold text-green-100">
              {portfolio.location}
            </p>
          </div>
        </div>

        <div className="flex min-h-24 items-center justify-between gap-5 p-6">
          <div>
            <p className="text-base font-extrabold text-green-800">
              Lihat selengkapnya
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Informasi dan detail pekerjaan
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-2xl font-black text-green-700 transition group-hover:bg-green-700 group-hover:text-white"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
}
