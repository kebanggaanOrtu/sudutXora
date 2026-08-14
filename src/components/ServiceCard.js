import Image from "next/image";
import Link from "next/link";

export default function ServiceCard({ service }) {
  if (!service) {
    return null;
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/layanan/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gray-200"
        aria-label={`Lihat layanan ${service.name}`}
      >
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
      </Link>

      <div className="flex flex-1 flex-col p-7">
        <p className="text-sm font-extrabold uppercase tracking-wider text-green-700">
          Layanan taman
        </p>

        <h3 className="mt-3 text-2xl font-extrabold leading-snug text-gray-950">
          <Link
            href={`/layanan/${service.slug}`}
            className="hover:text-green-700"
          >
            {service.name}
          </Link>
        </h3>

        <p className="mt-4 flex-1 text-lg leading-8 text-gray-600">
          {service.shortDescription}
        </p>

        <Link
          href={`/layanan/${service.slug}`}
          className="mt-7 inline-flex min-h-14 items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-lg font-extrabold text-white transition hover:bg-green-800"
        >
          Lihat layanan
        </Link>
      </div>
    </article>
  );
}