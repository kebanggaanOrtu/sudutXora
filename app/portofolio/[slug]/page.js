import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import WhatsAppButton from "/src/components/WhatsAppButton";

import { portfolios } from "/src/data/portfolios";
import { siteConfig } from "/src/data/site";

export function generateStaticParams() {
  return portfolios.map((portfolio) => ({
    slug: portfolio.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const portfolio = portfolios.find((item) => item.slug === slug);

  if (!portfolio) {
    return {
      title: "Portofolio Tidak Ditemukan",
    };
  }

  return {
    title: portfolio.title,
    description:
      portfolio.description ||
      `Lihat hasil pengerjaan ${portfolio.title} di ${portfolio.location}.`,
  };
}

export default async function PortfolioDetailPage({ params }) {
  const { slug } = await params;

  const portfolio = portfolios.find((item) => item.slug === slug);

  if (!portfolio) {
    notFound();
  }

  const description =
    portfolio.description ||
    "Taman dirancang dengan mempertimbangkan kondisi lahan, kebutuhan pemilik, serta kemudahan perawatan.";

  const whatsappMessage = `Halo, saya tertarik dengan portofolio ${portfolio.title} dan ingin berkonsultasi.`;

  return (
    <main id="konten-utama">
      <section className="bg-green-950 py-14">
        <div className="container-site">
          <Link
            href="/portofolio"
            className="inline-flex min-h-12 items-center font-bold text-green-200 hover:text-white"
          >
            ← Kembali ke semua portofolio
          </Link>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-gray-200 sm:min-h-[560px]">
            <Image
              src={portfolio.image}
              alt={portfolio.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            <p className="section-label">Hasil pekerjaan</p>

            <h1 className="text-4xl font-extrabold text-gray-950 sm:text-5xl">
              {portfolio.title}
            </h1>

            <div className="mt-5 inline-flex rounded-full bg-green-100 px-5 py-2 text-lg font-bold text-green-800">
              Lokasi: {portfolio.location}
            </div>

            <p className="mt-7 text-xl leading-9 text-gray-600">
              {description}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <article className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-xl font-extrabold text-gray-950">
                  Penyesuaian lahan
                </h2>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  Desain dibuat berdasarkan ukuran dan kondisi lahan.
                </p>
              </article>

              <article className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-xl font-extrabold text-gray-950">
                  Pemilihan tanaman
                </h2>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  Tanaman dipilih sesuai kebutuhan dan lingkungan.
                </p>
              </article>

              <article className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-xl font-extrabold text-gray-950">
                  Mudah dirawat
                </h2>

                <p className="mt-3 text-base leading-7 text-gray-600">
                  Konsep mempertimbangkan kemudahan perawatan.
                </p>
              </article>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`https://wa.me/${
                  siteConfig.whatsappNumber
                }?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                Konsultasi konsep serupa
              </a>

              <Link href="/layanan" className="button-secondary">
                Lihat layanan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={whatsappMessage}
      />
    </main>
  );
}

