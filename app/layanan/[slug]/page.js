import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import WhatsAppButton from "/src/components/WhatsAppButton";

import { services } from "/src/data/services";
import { siteConfig } from "/src/data/site";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Layanan Tidak Ditemukan",
    };
  }

  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = `Halo, saya ingin berkonsultasi mengenai layanan ${service.name}.`;

  const whatsappLink = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main id="konten-utama">
      <section className="bg-green-950 py-14">
        <div className="container-site">
          <Link
            href="/layanan"
            className="inline-flex min-h-12 items-center font-bold text-green-200 hover:text-white"
          >
            ← Kembali ke semua layanan
          </Link>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2">
          <div className="relative min-h-[480px] overflow-hidden rounded-[32px] bg-gray-200">
            <Image
              src={service.image}
              alt={service.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="section-label">Layanan taman</p>

            <h1 className="text-4xl font-extrabold text-gray-950 sm:text-5xl">
              {service.name}
            </h1>

            <p className="mt-6 text-xl leading-9 text-gray-600">
              {service.description}
            </p>

            <div className="mt-9 rounded-3xl border border-green-200 bg-green-50 p-7">
              <h2 className="text-2xl font-extrabold text-green-950">
                Layanan ini cocok untuk Anda yang:
              </h2>

              <ul className="mt-5 space-y-4">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-lg leading-8 text-gray-700"
                  >
                    <span className="mt-0.5 font-black text-green-700">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                Konsultasikan layanan ini
              </a>

              <Link href="/portofolio" className="button-secondary">
                Lihat portofolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Proses pelayanan</p>

            <h2 className="section-title">
              Proses yang jelas dari awal sampai selesai
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Konsultasi",
                text: "Ceritakan kebutuhan, lokasi, dan kondisi taman Anda.",
              },
              {
                number: "02",
                title: "Penyesuaian",
                text: "Kami menyesuaikan konsep, pekerjaan, dan anggaran.",
              },
              {
                number: "03",
                title: "Pengerjaan",
                text: "Pekerjaan dimulai setelah seluruh rincian disepakati.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-gray-200 bg-white p-8"
              >
                <span className="text-5xl font-black text-green-200">
                  {item.number}
                </span>

                <h3 className="mt-5 text-2xl font-extrabold text-gray-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-lg leading-8 text-gray-600">
                  {item.text}
                </p>
              </article>
            ))}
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