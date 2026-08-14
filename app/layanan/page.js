import ServiceCard from "/src/components/ServiceCard";
import WhatsAppButton from "/src/components/WhatsAppButton";

import { services } from "/src/data/services";
import { siteConfig } from "/src/data/site";

export const metadata = {
  title: "Layanan Taman",
  description:
    "Pilih layanan pembuatan taman, renovasi taman, atau perawatan taman sesuai kebutuhan Anda.",
};

export default function ServicesPage() {
  return (
    <main id="konten-utama">
      <section className="bg-green-950 py-16 sm:py-20">
        <div className="container-site">
          <p className="mb-3 text-base font-extrabold uppercase tracking-wider text-green-300">
            Layanan kami
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold text-white sm:text-5xl">
            Layanan taman yang dapat disesuaikan dengan kebutuhan Anda
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-9 text-green-100">
            Pilih layanan yang paling sesuai. Anda juga dapat berkonsultasi
            terlebih dahulu apabila belum mengetahui layanan yang dibutuhkan.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-site">
          <div className="rounded-[32px] bg-green-700 px-6 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Belum tahu layanan yang harus dipilih?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-green-50">
              Ceritakan kondisi taman atau lahan Anda. Kami akan membantu
              memberikan saran yang mudah dipahami.
            </p>

            <a
              href={`https://wa.me/${
                siteConfig.whatsappNumber
              }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-16 items-center justify-center rounded-2xl bg-yellow-400 px-8 py-4 text-xl font-extrabold text-green-950 hover:bg-yellow-300"
            >
              Konsultasi melalui WhatsApp
            </a>
          </div>
        </div>
      </section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />
    </main>
  );
}