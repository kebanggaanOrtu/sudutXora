import PortfolioCard from "/src/components/PortfolioCard";
import WhatsAppButton from "/src/components/WhatsAppButton";

import { portfolios } from "/src/data/portfolios";
import { siteConfig } from "/src/data/site";

export const metadata = {
  title: "Portofolio Taman",
  description:
    "Lihat berbagai contoh hasil pembuatan, renovasi, dan perawatan taman.",
};

export default function PortfolioPage() {
  return (
    <main id="konten-utama">
      <section className="bg-green-950 py-16 sm:py-20">
        <div className="container-site">
          <p className="mb-3 text-base font-extrabold uppercase tracking-wider text-green-300">
            Portofolio
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold text-white sm:text-5xl">
            Hasil pekerjaan taman yang telah kami selesaikan
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-9 text-green-100">
            Setiap taman dibuat dengan mempertimbangkan ukuran lahan, kebutuhan
            pemilik, kondisi lingkungan, dan kemudahan perawatan.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {portfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-site">
          <div className="rounded-[32px] border border-green-200 bg-green-50 px-6 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-extrabold text-green-950 sm:text-4xl">
              Ingin memiliki taman seperti contoh di atas?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-gray-700">
              Kirimkan foto atau ukuran lahan melalui WhatsApp. Kami akan
              membantu memberikan arahan awal.
            </p>

            <a
              href={`https://wa.me/${
                siteConfig.whatsappNumber
              }?text=${encodeURIComponent(
                "Halo, saya ingin berkonsultasi mengenai desain taman."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary mt-8"
            >
              Konsultasi taman
            </a>
          </div>
        </div>
      </section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message="Halo, saya ingin berkonsultasi mengenai desain taman."
      />
    </main>
  );
}