
import { siteConfig } from "@/data/site";

const supplierServices = [
  {
    id: "supply-material-landscape",
    number: "01",
    title: "Supply Material Landscape",
    description:
      "Layanan pengadaan berbagai material landscape untuk mendukung kebutuhan pembangunan taman dan ruang luar sesuai konsep serta spesifikasi proyek.",
    suitableFor: [
      "Membutuhkan material landscape untuk mewujudkan desain taman atau ruang luar.",
      "Sudah memiliki desain dan membutuhkan material yang sesuai dengan spesifikasi proyek.",
      "Membutuhkan berbagai pilihan material untuk hardscape, softscape, dan elemen pendukung landscape.",
      "Ingin mendapatkan material landscape untuk proyek rumah, villa, commercial, resort, maupun kawasan.",
      "Membutuhkan pengadaan material landscape dalam jumlah kecil maupun untuk proyek berskala besar.",
    ],
  },
  {
    id: "supply-tanaman-vegetasi",
    number: "02",
    title: "Supply Tanaman & Vegetasi",
    description:
      "Layanan pengadaan tanaman dan vegetasi untuk memenuhi kebutuhan penghijauan serta pembentukan karakter taman dan kawasan landscape.",
    suitableFor: [
      "Membutuhkan tanaman untuk taman rumah, villa, commercial, resort, atau kawasan.",
      "Sudah memiliki planting design dan membutuhkan tanaman sesuai jenis, ukuran, dan spesifikasi.",
      "Ingin memilih tanaman yang sesuai dengan kondisi iklim, lahan, dan karakter landscape.",
      "Membutuhkan tanaman dalam jumlah tertentu untuk proyek landscape.",
      "Ingin melengkapi atau mengganti vegetasi pada landscape yang sudah ada.",
    ],
  },
  {
    id: "supply-hardscape-landscape-elements",
    number: "03",
    title: "Supply Hardscape & Landscape Elements",
    description:
      "Layanan pengadaan berbagai elemen hardscape dan perlengkapan landscape untuk melengkapi kebutuhan desain serta pembangunan ruang luar.",
    suitableFor: [
      "Membutuhkan material seperti paving, batu alam, kerikil, edging, planter, dan elemen hardscape lainnya.",
      "Membutuhkan elemen pendukung seperti outdoor furniture, lighting, pergola, gazebo, atau decorative elements.",
      "Ingin mendapatkan material yang sesuai dengan konsep dan karakter desain landscape.",
      "Membutuhkan pengadaan material untuk proyek residential, commercial, hospitality, tourism, maupun public space.",
    ],
  },
];

function SubServiceCard({ service }) {
  const whatsappMessage = encodeURIComponent(
    `Halo, saya tertarik dengan layanan ${service.title}. Saya ingin mengetahui informasi lebih lanjut.`
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A9BDA7] hover:shadow-xl hover:shadow-green-950/[0.06]">

      {/* TOP ACCENT */}
      <div className="h-1.5 w-full bg-[#DCE7D7] transition-colors duration-300 group-hover:bg-[#315D43]" />

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">

        {/* NUMBER & CATEGORY */}
        <div className="flex items-center justify-between gap-3">

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#19392D] text-base font-bold text-[#C5D6A9]">
            {service.number}
          </span>

          <span className="rounded-full bg-[#F2F5F0] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#54705B] sm:text-xs">
            Supplier
          </span>

        </div>

        {/* TITLE */}
        <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight text-[#19392D] sm:text-2xl">
          {service.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
          {service.description}
        </p>

        {/* DIVIDER */}
        <div className="my-6 h-px bg-[#EAEDE8]" />

        {/* SUITABLE FOR */}
        <div className="flex-1">

          <div className="flex items-center gap-2.5">

            <span className="h-2 w-2 shrink-0 rounded-full bg-[#6D8A69]" />

            <h4 className="text-base font-bold leading-snug text-[#19392D]">
              Layanan ini cocok untuk Anda yang:
            </h4>

          </div>

          <ul className="mt-5 space-y-4">

            {service.suitableFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3"
              >

                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDF3E9] text-xs font-bold text-[#315D43]">
                  ✓
                </span>

                <span className="text-base leading-7 text-gray-600">
                  {item}
                </span>

              </li>
            ))}

          </ul>

        </div>

        {/* CTA */}
        <div className="mt-8 border-t border-[#EAEDE8] pt-6">

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Konsultasikan layanan ${service.title} melalui WhatsApp`}
            className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#19392D] px-5 py-3.5 text-base font-bold !text-white transition duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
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

export default function SupplierCard({ open }) {
  return (
    <section
      id="supplier-subservices"
      hidden={!open}
      className="w-full"
    >

      {/* SECTION INTRO */}
      <div className="mb-6 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:mb-7 sm:p-6 lg:p-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-2xl">

            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#668064] sm:text-sm">
              Supplier Services
            </p>

            <h3 className="mt-2 text-2xl font-bold leading-snug text-[#19392D] sm:text-3xl">
              Kebutuhan Material untuk Setiap Proyek
            </h3>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Layanan pengadaan material, tanaman, dan berbagai elemen
              landscape untuk mendukung kebutuhan pembangunan taman serta
              pengembangan ruang luar.
            </p>

          </div>

          <span className="w-fit shrink-0 rounded-full bg-[#EDF3E9] px-5 py-2.5 text-sm font-bold text-[#315D43]">
            03 Layanan
          </span>

        </div>

      </div>

      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

        {supplierServices.map((service) => (
          <SubServiceCard
            key={service.id}
            service={service}
          />
        ))}

      </div>

      {/* BOTTOM CONSULTATION */}
      <div className="mt-7 overflow-hidden rounded-2xl border border-[#DDE7D9] bg-[#F3F7F0] p-5 sm:p-6 lg:p-7">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-2xl">

            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#668064] sm:text-sm">
              Need Assistance?
            </p>

            <h4 className="mt-2 text-xl font-bold leading-snug text-[#19392D] sm:text-2xl">
              Membutuhkan Material untuk Proyek Anda?
            </h4>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Konsultasikan kebutuhan material, tanaman, dan elemen
              landscape bersama tim kami. Kami siap membantu memberikan
              informasi serta solusi pengadaan yang sesuai dengan kebutuhan
              proyek Anda.
            </p>

          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan supplier material landscape."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi layanan supplier material landscape melalui WhatsApp"
            className="inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#19392D] px-6 py-3.5 text-base font-bold !text-white transition duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 sm:w-auto"
          >
            Hubungi Kami

            <span
              aria-hidden="true"
              className="text-xl"
            >
              ↗
            </span>

          </a>

        </div>

      </div>

    </section>
  );
}
