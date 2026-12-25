
import { siteConfig } from "@/data/site";

const constructionServices = [
  {
    id: "konstruksi-arsitektur-bangunan",
    number: "01",
    title: "Konstruksi Arsitektur & Bangunan",
    description:
      "Pelaksanaan konstruksi untuk mewujudkan desain arsitektur menjadi bangunan yang fungsional dan siap digunakan, mulai dari pembangunan baru, renovasi, hingga pengembangan bangunan.",
    suitableFor: [
      "Ingin mewujudkan desain rumah atau bangunan menjadi bangunan siap digunakan.",
      "Sudah memiliki desain arsitektur dan membutuhkan tim pelaksana pembangunan.",
      "Ingin membangun rumah, villa, bangunan komersial, kantor, atau fasilitas lainnya.",
      "Membutuhkan pembangunan sesuai gambar kerja dan spesifikasi desain.",
      "Ingin melakukan renovasi, pengembangan, atau perubahan bangunan.",
    ],
  },
  {
    id: "konstruksi-landscape",
    number: "02",
    title: "Konstruksi Landscape",
    description:
      "Pelaksanaan konstruksi landscape untuk mewujudkan desain taman dan ruang luar menjadi area yang fungsional, estetis, serta siap digunakan sesuai konsep perencanaan.",
    suitableFor: [
      "Ingin mewujudkan desain taman atau landscape menjadi ruang luar siap digunakan.",
      "Sudah memiliki desain landscape dan membutuhkan tim pelaksana di lapangan.",
      "Ingin membangun taman rumah, villa, resort, area komersial, atau ruang publik.",
      "Membutuhkan pekerjaan hardscape dan softscape sesuai desain.",
      "Ingin mengembangkan, memperbarui, atau memperbaiki landscape yang sudah ada.",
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
      <div className="h-1.5 w-full bg-[#DCE7D7] transition-colors duration-300 group-hover:bg-[#315D43]" />

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">

        {/* NUMBER & CATEGORY */}
        <div className="flex items-center justify-between gap-3">

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#19392D] text-base font-bold text-[#C5D6A9]">
            {service.number}
          </span>

          <span className="rounded-full bg-[#F2F5F0] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#54705B] sm:text-xs">
            Construction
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

export default function ConstructionCard({ open }) {
  return (
    <section
      id="construction-subservices"
      hidden={!open}
      className="w-full"
    >

      {/* SECTION INTRO */}
      <div className="mb-6 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:mb-7 sm:p-6 lg:p-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-2xl">

            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#668064] sm:text-sm">
              Construction Services
            </p>

            <h3 className="mt-2 text-2xl font-bold leading-snug text-[#19392D] sm:text-3xl">
              Layanan Konstruksi
            </h3>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Layanan pelaksanaan konstruksi untuk mewujudkan bangunan dan
              landscape sesuai kebutuhan serta konsep perencanaan proyek Anda.
            </p>

          </div>

          <span className="w-fit shrink-0 rounded-full bg-[#EDF3E9] px-5 py-2.5 text-sm font-bold text-[#315D43]">
            02 Layanan
          </span>

        </div>

      </div>

      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6">

        {constructionServices.map((service) => (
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
              Memiliki Rencana Pembangunan?
            </h4>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Diskusikan kebutuhan konstruksi proyek Anda bersama tim kami.
              Kami siap membantu memberikan informasi dan solusi yang sesuai
              dengan kebutuhan pembangunan Anda.
            </p>

          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Construction."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi tim kami melalui WhatsApp"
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
