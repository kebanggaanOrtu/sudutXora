import Image from "next/image";

import WhatsAppButton from "/src/components/WhatsAppButton";

import { siteConfig } from "/src/data/site";

export const metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal Sudut Xora, penyedia jasa pembuatan, renovasi, dan perawatan taman.",
};

const values = [
  {
    title: "Mudah Dipahami",
    description:
      "Kami menjelaskan layanan, biaya, dan tahapan pekerjaan dengan bahasa yang sederhana.",
  },
  {
    title: "Terbuka dan Jelas",
    description:
      "Pelanggan mendapatkan informasi mengenai pekerjaan sebelum proses dimulai.",
  },
  {
    title: "Mengutamakan Kenyamanan",
    description:
      "Desain taman disesuaikan dengan kebutuhan penghuni dan kondisi lingkungan.",
  },
  {
    title: "Pengerjaan Bertanggung Jawab",
    description:
      "Setiap pekerjaan direncanakan dan dilakukan dengan perhatian terhadap hasil akhir.",
  },
];

export default function AboutPage() {
  return (
    <main id="konten-utama">
      <section className="bg-green-950 py-16 sm:py-20">
        <div className="container-site">
          <p className="mb-3 text-base font-extrabold uppercase tracking-wider text-green-300">
            Tentang kami
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold text-white sm:text-5xl">
            Membantu pelanggan memiliki taman yang nyaman dan mudah dirawat
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-9 text-green-100">
            Kami menyediakan layanan taman dengan proses konsultasi yang mudah,
            informasi yang jelas, serta pengerjaan yang disesuaikan dengan
            kebutuhan pelanggan.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[500px] overflow-hidden rounded-[32px] bg-gray-200">
            <Image
              src="/images/tentang-kami.jpg"
              alt="Tim jasa taman sedang bekerja"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="section-label">Cerita kami</p>

            <h2 className="section-title">
              Taman yang baik harus indah, nyaman, dan mudah dirawat
            </h2>

            <p className="section-description">
              {siteConfig.name} hadir untuk membantu pemilik rumah, kantor, dan
              tempat usaha dalam membuat taman yang sesuai dengan kondisi
              lingkungan.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Kami memahami bahwa tidak semua pelanggan mengetahui jenis
              tanaman, konsep taman, atau tahapan pengerjaan. Oleh karena itu,
              proses konsultasi dibuat sederhana dan mudah dipahami.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Pelanggan dapat menyampaikan kebutuhan, menunjukkan foto lokasi,
              dan berdiskusi terlebih dahulu sebelum menentukan pekerjaan.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Nilai pelayanan</p>

            <h2 className="section-title">
              Prinsip yang kami gunakan dalam melayani pelanggan
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-gray-200 bg-white p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl font-black text-green-700">
                  ✓
                </div>

                <h3 className="mt-5 text-2xl font-extrabold text-gray-950">
                  {value.title}
                </h3>

                <p className="mt-3 text-lg leading-8 text-gray-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-3">
          <article className="rounded-3xl bg-green-950 p-8 text-white">
            <p className="text-5xl font-black text-green-300">01</p>

            <h2 className="mt-5 text-2xl font-extrabold">
              Dengarkan kebutuhan
            </h2>

            <p className="mt-4 text-lg leading-8 text-green-100">
              Kami memulai dengan memahami kebutuhan, kondisi lokasi, dan
              anggaran pelanggan.
            </p>
          </article>

          <article className="rounded-3xl bg-green-800 p-8 text-white">
            <p className="text-5xl font-black text-green-200">02</p>

            <h2 className="mt-5 text-2xl font-extrabold">
              Berikan penjelasan
            </h2>

            <p className="mt-4 text-lg leading-8 text-green-50">
              Pilihan layanan dan tahapan kerja dijelaskan sebelum pengerjaan
              dimulai.
            </p>
          </article>

          <article className="rounded-3xl bg-green-700 p-8 text-white">
            <p className="text-5xl font-black text-green-100">03</p>

            <h2 className="mt-5 text-2xl font-extrabold">
              Kerjakan dengan rapi
            </h2>

            <p className="mt-4 text-lg leading-8 text-green-50">
              Proses pengerjaan dilakukan sesuai kesepakatan dan kebutuhan
              lokasi.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-green-700 py-16">
        <div className="container-site text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Mari diskusikan taman yang Anda butuhkan
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-green-50">
            Anda dapat bertanya terlebih dahulu tanpa harus langsung memesan
            layanan.
          </p>

          <a
            href={`https://wa.me/${
              siteConfig.whatsappNumber
            }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-16 items-center justify-center rounded-2xl bg-yellow-400 px-8 py-4 text-xl font-extrabold text-green-950 hover:bg-yellow-300"
          >
            Hubungi kami melalui WhatsApp
          </a>
        </div>
      </section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />
    </main>
  );
}