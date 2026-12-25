
import { siteConfig } from "@/data/site";

/* =========================
   ARCHITECTURE SERVICES
========================= */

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

/* =========================
   SUB SERVICE CARD
========================= */

function SubServiceCard({ service }) {
  const whatsappMessage = encodeURIComponent(
    `Halo, saya tertarik dengan layanan ${service.title}. Saya ingin berkonsultasi lebih lanjut mengenai layanan tersebut.`
  );

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A9BDA7] hover:shadow-xl hover:shadow-green-950/[0.06]"
    >

      {/* =========================
          TOP ACCENT
      ========================= */}

      <div className="h-1.5 w-full bg-[#DCE7D7] transition-colors duration-300 group-hover:bg-[#315D43]" />


      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">

        {/* =========================
            NUMBER & CATEGORY
        ========================= */}

        <div className="flex items-center justify-between gap-3">

          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#19392D] text-base font-bold text-[#C5D6A9]">
            {service.number}
          </span>

          <span className="rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#315D43] sm:text-sm">
            Architecture
          </span>

        </div>


        {/* =========================
            TITLE
        ========================= */}

        <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight text-[#19392D] sm:text-[22px]">
          {service.title}
        </h3>


        {/* =========================
            DESCRIPTION
        ========================= */}

        <p className="mt-4 text-base leading-8 text-gray-700">
          {service.description}
        </p>


        {/* =========================
            DIVIDER
        ========================= */}

        <div className="my-6 h-px bg-[#E5EAE2]" />


        {/* =========================
            SUITABLE FOR
        ========================= */}

        <div className="flex-1">

          <div className="flex items-center gap-3">

            <span className="h-2 w-2 shrink-0 rounded-full bg-[#668A63]" />

            <h4 className="text-base font-bold leading-7 text-[#19392D]">
              Layanan ini cocok untuk Anda yang:
            </h4>

          </div>


          {/* SUITABLE LIST */}

          <ul className="mt-5 space-y-4">

            {service.suitableFor.map((item) => (

              <li
                key={item}
                className="flex items-start gap-3"
              >

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF3E9] text-sm font-bold text-[#315D43]">
                  ✓
                </span>

                <span className="text-base leading-7 text-gray-700">
                  {item}
                </span>

              </li>

            ))}

          </ul>

        </div>


        {/* =========================
            CTA WHATSAPP
        ========================= */}

        <div className="mt-8 border-t border-[#E5EAE2] pt-6">

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Konsultasikan layanan ${service.title} melalui WhatsApp`}
            className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#19392D] px-5 py-4 text-center text-base font-bold !text-white transition duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-700/20 focus-visible:ring-offset-2"
          >

            Konsultasikan Layanan

            <span
              aria-hidden="true"
              className="inline-block text-xl text-white animate-[panah-kanan_1s_ease-in-out_infinite]"
            >
              →
            </span>

          </a>

        </div>

      </div>

    </article>
  );
}


/* =========================
   ARCHITECTURE CARD
========================= */

export default function ArchitectureCard({ open }) {
  return (
    <section
      id="architecture-subservices"
      hidden={!open}
      className="w-full"
    >

      {/* =========================
          SECTION INTRO
      ========================= */}

      <div className="mb-7 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:p-7">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          {/* INTRO CONTENT */}

          <div className="max-w-2xl">

            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#54775A]">
              Architecture Services
            </p>

            <h3 className="mt-3 text-2xl font-bold leading-tight text-[#19392D] sm:text-3xl">
              Layanan Arsitektur
            </h3>

            <p className="mt-4 text-base leading-8 text-gray-700 sm:text-lg">
              Solusi desain dan perencanaan bangunan yang
              disesuaikan dengan kebutuhan, fungsi, serta
              karakter setiap proyek.
            </p>

          </div>


          {/* SERVICE COUNT */}

          <span className="flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#EDF3E9] px-5 py-3 text-base font-bold text-[#315D43]">

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm">
              05
            </span>

            Jenis Layanan

          </span>

        </div>

      </div>


      {/* =========================
          SERVICE CARDS
      ========================= */}

      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {architectureServices.map((service) => (

          <SubServiceCard
            key={service.id}
            service={service}
          />

        ))}

      </div>


      {/* =========================
          BOTTOM CONSULTATION
      ========================= */}

      <div className="mt-7 overflow-hidden rounded-2xl border border-[#DCE7D7] bg-[#EDF3E9] p-5 sm:p-7">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* INFORMATION */}

          <div className="max-w-xl">

            <div className="flex items-center gap-2">

              <span className="h-2 w-2 rounded-full bg-[#668A63]" />

              <p className="text-sm font-bold uppercase tracking-[0.13em] text-[#54775A]">
                Need Assistance?
              </p>

            </div>

            <h4 className="mt-3 text-xl font-bold leading-snug text-[#19392D] sm:text-2xl">
              Belum yakin layanan yang dibutuhkan?
            </h4>

            <p className="mt-3 text-base leading-8 text-gray-700">
              Ceritakan rencana dan kebutuhan proyek Anda.
              Tim kami siap membantu memberikan informasi
              dan arahan yang sesuai.
            </p>

          </div>


          {/* WHATSAPP BUTTON */}

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Architecture."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi tim kami melalui WhatsApp"
            className="inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#19392D] px-7 py-4 text-base font-bold !text-white transition duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-700/20 focus-visible:ring-offset-2 sm:w-auto"
          >

            Hubungi Kami

            <span
              aria-hidden="true"
              className="text-xl animate-[panah-kanan_1s_ease-in-out_infinite]"
            >
              →
            </span>

          </a>

        </div>

      </div>

    </section>
  );
}
