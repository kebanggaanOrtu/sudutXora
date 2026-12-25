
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A9BDA7] hover:shadow-xl hover:shadow-green-950/[0.06]">

      {/* TOP ACCENT */}
      <div className="h-1 w-full bg-[#DCE7D7] transition-colors duration-300 group-hover:bg-[#315D43]" />

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">

        {/* NUMBER & CATEGORY */}
        <div className="flex items-center justify-between gap-3">

          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#19392D] text-sm font-semibold text-[#C5D6A9]">
            {service.number}
          </span>

          <span className="rounded-full bg-[#F2F5F0] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#54705B] sm:text-xs">
            Architecture
          </span>

        </div>

        {/* TITLE */}
        <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight text-[#19392D] sm:text-xl">
          {service.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[15px]">
          {service.description}
        </p>

        {/* DIVIDER */}
        <div className="my-6 h-px bg-[#EAEDE8]" />

        {/* SUITABLE FOR */}
        <div className="flex-1">

          <div className="flex items-center gap-2">

            <span className="h-1.5 w-1.5 rounded-full bg-[#6D8A69]" />

            <h4 className="text-sm font-semibold text-[#19392D]">
              Layanan ini cocok untuk Anda yang:
            </h4>

          </div>

          <ul className="mt-4 space-y-3">

            {service.suitableFor.map((item) => (

              <li
                key={item}
                className="flex items-start gap-3"
              >

                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3E9] text-[11px] font-bold text-[#315D43]">
                  ✓
                </span>

                <span className="text-sm leading-6 text-gray-600">
                  {item}
                </span>

              </li>

            ))}

          </ul>

        </div>

        {/* CTA */}
        <div className="mt-7 border-t border-[#EAEDE8] pt-5">

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Konsultasikan layanan ${service.title} melalui WhatsApp`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#19392D] px-4 py-3 text-sm font-semibold !text-white transition duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
          >
            Konsultasikan Layanan

            <span
            aria-hidden="true"
            className="inline-block text-lg text-white animate-[panah-kanan_1s_ease-in-out_infinite]"
            >
              →
            </span>

          </a>

        </div>

      </div>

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

      {/* SECTION INTRO */}
      <div className="mb-6 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:p-6">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#668064]">
              Architecture Services
            </p>

            <h3 className="mt-2 text-xl font-semibold leading-snug text-[#19392D] sm:text-2xl">
              Layanan Arsitektur
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-600">
              Solusi desain dan perencanaan bangunan yang
              disesuaikan dengan kebutuhan, fungsi, serta
              karakter setiap proyek.
            </p>

          </div>

          <span className="w-fit shrink-0 rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-semibold text-[#315D43]">
            05 Layanan
          </span>

        </div>

      </div>


      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {architectureServices.map((service) => (

          <SubServiceCard
            key={service.id}
            service={service}
          />

        ))}

      </div>


      {/* BOTTOM CONSULTATION */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#DDE7D9] bg-[#F3F7F0] p-5 sm:p-6">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-xl">

            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#668064]">
              Need Assistance?
            </p>

            <h4 className="mt-2 text-lg font-semibold text-[#19392D] sm:text-xl">
              Belum yakin layanan yang dibutuhkan?
            </h4>

            <p className="mt-2 text-sm leading-7 text-gray-600">
              Ceritakan rencana dan kebutuhan proyek Anda.
              Tim kami siap membantu memberikan informasi
              dan arahan yang sesuai.
            </p>

          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Architecture."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#19392D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 sm:w-auto"
          >
            Hubungi Kami
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>

    </section>
  );
}
