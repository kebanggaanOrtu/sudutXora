
import { siteConfig } from "@/data/site";

const architectureServices = [
  {
    id: "desain-arsitektur",
    number: "01",
    title: "Desain Arsitektur dan Perencanaan Bangunan",
    description:
      "Perencanaan dan desain bangunan yang disesuaikan dengan kebutuhan, karakter lahan, serta konsep yang Anda inginkan.",
    suitableFor: [
      "Berencana membangun rumah atau bangunan baru.",
      "Memiliki lahan, tetapi belum menentukan konsep bangunan.",
      "Ingin mengembangkan atau mengubah bangunan yang sudah ada.",
      "Membutuhkan desain sesuai kebutuhan dan karakter lahan.",
    ],
  },
  {
    id: "gambar-kerja",
    number: "02",
    title: "Gambar Kerja Detail Teknis",
    description:
      "Penyusunan gambar teknis secara terperinci sebagai pedoman pelaksanaan agar proses pembangunan lebih terarah.",
    suitableFor: [
      "Sudah memiliki konsep desain dan membutuhkan gambar teknis.",
      "Membutuhkan detail gambar sebagai panduan kontraktor.",
      "Ingin meminimalkan kesalahan selama proses pembangunan.",
    ],
  },
  {
    id: "3d-modeling",
    number: "03",
    title: "3D Modeling & Visualization",
    description:
      "Visualisasi bangunan dalam bentuk tiga dimensi untuk membantu memahami tampilan bangunan sebelum konstruksi dimulai.",
    suitableFor: [
      "Sudah memiliki desain, tetapi masih berupa gambar 2D.",
      "Ingin melihat gambaran bangunan sebelum dibangun.",
      "Membutuhkan visualisasi untuk presentasi klien atau investor.",
      "Ingin mengevaluasi bentuk, material, dan suasana bangunan.",
    ],
  },
  {
    id: "renovasi",
    number: "04",
    title: "Renovasi & Pengembangan Bangunan",
    description:
      "Layanan renovasi dan pengembangan bangunan mulai dari perencanaan, pelaksanaan, hingga koordinasi kebutuhan material.",
    suitableFor: [
      "Sudah memiliki desain dan ingin melanjutkan pembangunan.",
      "Berencana merenovasi atau mengembangkan bangunan.",
      "Membutuhkan manajemen dan pengawasan pembangunan.",
      "Memerlukan koordinasi pengadaan material dan supplier.",
    ],
  },
  {
    id: "paket-lengkap",
    number: "05",
    title: "Paket Lengkap (Design & Build)",
    description:
      "Solusi terpadu dari tahap perencanaan desain, gambar teknis, visualisasi 3D, hingga pelaksanaan pembangunan.",
    suitableFor: [
      "Menginginkan layanan dari desain hingga bangunan selesai.",
      "Tidak ingin mengurus desain dan pembangunan secara terpisah.",
      "Membutuhkan koordinasi tim desain, kontraktor, dan supplier.",
      "Mengutamakan proses pembangunan yang terencana.",
    ],
  },
];

function SubServiceCard({ service }) {
  const whatsappMessage = encodeURIComponent(
    `Halo, saya tertarik dengan layanan ${service.title}. Saya ingin berkonsultasi lebih lanjut mengenai layanan tersebut.`
  );

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-800/40 hover:shadow-lg sm:p-5">

      {/* Number */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-950 text-sm font-bold text-white">
          {service.number}
        </span>

        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
          Architecture
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold leading-snug tracking-tight text-gray-950 sm:text-xl">
        {service.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        {service.description}
      </p>

      <div className="my-4 h-px bg-gray-100" />

      {/* Suitable For */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-gray-900">
          Layanan ini cocok jika Anda:
        </h4>

        <ul className="mt-3 space-y-2.5">
          {service.suitableFor.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-6 text-gray-600"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
                ✓
              </span>

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-green-900 px-3 py-2.5 text-sm font-bold text-green-950 transition-all duration-300 hover:bg-green-950 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
      >
        Konsultasikan layanan
        <span className="text-lg transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
    </article>
  );
}

export default function ArchitectureCard({ open }) {
  return (
    <section
      id="architecture-subservices"
      hidden={!open}
      className="w-full"
    >
      {/* Service Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {architectureServices.map((service) => (
          <SubServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>

      {/* Bottom Consultation */}
      <div className="mt-5 rounded-xl border border-green-100 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-base font-bold text-green-950">
              Masih bingung memilih layanan?
            </h4>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              Konsultasikan kebutuhan proyek Anda bersama tim kami.
            </p>
          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Architecture."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-green-950 px-5 py-2.5 text-sm font-bold !text-white transition hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
          >
            Hubungi Kami
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
