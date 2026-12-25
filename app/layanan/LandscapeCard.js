
import { siteConfig } from "@/data/site";

const landscapeServices = [
  {
    id: "residential",
    number: "01",
    title: "Desain Landscape Residential",
    description:
      "Desain landscape untuk hunian yang disesuaikan dengan karakter rumah, kondisi lahan, dan gaya hidup penghuninya.",
    suitableFor: [
      "Ingin memiliki taman sesuai karakter rumah dan gaya hidup.",
      "Memiliki lahan kosong yang ingin diolah menjadi ruang luar menarik.",
      "Ingin memperbaiki atau memperbarui taman yang sudah ada.",
      "Membutuhkan desain taman sesuai ukuran, kondisi lahan, dan kebutuhan penghuni.",
    ],
  },
  {
    id: "commercial",
    number: "02",
    title: "Desain Landscape Commercial",
    description:
      "Desain landscape untuk area komersial yang mendukung identitas bisnis, daya tarik visual, dan kenyamanan pengunjung.",
    suitableFor: [
      "Ingin menciptakan ruang luar untuk café, restoran, kantor, atau area komersial.",
      "Membutuhkan landscape yang meningkatkan daya tarik dan identitas bisnis.",
      "Memiliki area luar yang belum dimanfaatkan secara optimal.",
      "Membutuhkan desain yang mendukung aktivitas dan pengalaman pengunjung.",
    ],
  },
  {
    id: "resort-hospitality",
    number: "03",
    title: "Desain Landscape Resort & Hospitality",
    description:
      "Perencanaan landscape untuk hotel, resort, villa, dan fasilitas hospitality dengan memperhatikan pengalaman serta kenyamanan pengunjung.",
    suitableFor: [
      "Ingin mengembangkan landscape hotel, resort, villa, atau retreat.",
      "Membutuhkan ruang luar dengan pengalaman dan suasana khas.",
      "Ingin mengintegrasikan taman, area rekreasi, kolam, dan ruang luar.",
      "Membutuhkan konsep landscape sesuai karakter lokasi dan hospitality.",
    ],
  },
  {
    id: "tourism-agrotourism",
    number: "04",
    title: "Desain Landscape Tourism & Agrotourism",
    description:
      "Pengembangan landscape untuk kawasan wisata berbasis alam, pertanian, dan perkebunan dengan mengintegrasikan unsur rekreasi dan edukasi.",
    suitableFor: [
      "Ingin mengembangkan lahan menjadi destinasi wisata berbasis alam.",
      "Memiliki lahan pertanian atau perkebunan untuk dikembangkan sebagai agrowisata.",
      "Membutuhkan ruang luar yang menarik dan memberikan pengalaman bagi pengunjung.",
      "Ingin mengintegrasikan lanskap, edukasi, rekreasi, dan karakter alam setempat.",
    ],
  },
  {
    id: "public-space",
    number: "05",
    title: "Desain Landscape Public Space",
    description:
      "Desain ruang terbuka publik untuk mendukung interaksi sosial, kenyamanan, dan aktivitas masyarakat.",
    suitableFor: [
      "Ingin menciptakan taman atau ruang publik yang nyaman dan menarik.",
      "Membutuhkan desain taman kota, plaza, pedestrian, atau ruang terbuka.",
      "Ingin meningkatkan kualitas ruang terbuka suatu kawasan.",
      "Membutuhkan landscape untuk interaksi sosial dan aktivitas masyarakat.",
    ],
  },
  {
    id: "recreational",
    number: "06",
    title: "Desain Landscape Recreational",
    description:
      "Perencanaan ruang luar untuk berbagai aktivitas rekreasi, olahraga, bermain, dan bersantai.",
    suitableFor: [
      "Ingin menciptakan ruang luar untuk bermain, berolahraga, atau bersantai.",
      "Membutuhkan desain playground, picnic area, atau recreational garden.",
      "Ingin mengoptimalkan lahan untuk aktivitas luar ruang.",
      "Membutuhkan landscape yang aman dan nyaman bagi berbagai kelompok pengguna.",
    ],
  },
  {
    id: "waterfront",
    number: "07",
    title: "Desain Landscape Waterfront",
    description:
      "Desain landscape kawasan tepi air dengan mengintegrasikan elemen air, aktivitas manusia, dan karakter lingkungan sekitar.",
    suitableFor: [
      "Memiliki lahan di sekitar danau, sungai, kolam, atau area pesisir.",
      "Ingin mengembangkan area waterfront menjadi ruang menarik dan fungsional.",
      "Membutuhkan desain yang menghubungkan aktivitas manusia dengan elemen air.",
      "Ingin menciptakan ruang rekreasi, relaksasi, atau aktivitas publik.",
    ],
  },
  {
    id: "ecological",
    number: "08",
    title: "Desain Landscape Ecological",
    description:
      "Perencanaan landscape yang memperhatikan keseimbangan lingkungan, kondisi alami, dan keberlanjutan ekosistem.",
    suitableFor: [
      "Ingin menciptakan landscape yang selaras dengan kondisi alami lingkungan.",
      "Memiliki lahan dengan karakter ekologis atau vegetasi alami.",
      "Membutuhkan desain yang memperhatikan biodiversitas, air, tanah, dan iklim.",
      "Ingin mengembangkan ruang hijau dengan nilai ekologis.",
    ],
  },
  {
    id: "garden-styling",
    number: "09",
    title: "Desain Garden & Landscape Styling",
    description:
      "Desain taman berdasarkan karakter visual, gaya, suasana, serta preferensi estetika yang diinginkan.",
    suitableFor: [
      "Menginginkan taman dengan karakter atau gaya tertentu.",
      "Menyukai konsep Tropical, Minimalist, Japanese, Dry, Mediterranean, atau Contemporary.",
      "Ingin menciptakan suasana melalui kombinasi tanaman, ruang, dan material.",
      "Membutuhkan desain taman dengan karakter visual yang kuat.",
    ],
  },
  {
    id: "masterplan",
    number: "10",
    title: "Masterplan Landscape",
    description:
      "Perencanaan landscape kawasan secara menyeluruh dengan mempertimbangkan pembagian fungsi ruang, konektivitas, dan pengembangan jangka panjang.",
    suitableFor: [
      "Memiliki lahan luas yang ingin dikembangkan secara menyeluruh.",
      "Membutuhkan perencanaan landscape perumahan, resort, wisata, atau mixed-use.",
      "Ingin menentukan fungsi ruang, pedestrian, ruang terbuka hijau, dan area aktivitas.",
      "Membutuhkan konsep landscape terintegrasi dengan pengembangan kawasan.",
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
            Landscape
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

export default function LandscapeCard({ open }) {
  return (
    <section
      id="landscape-subservices"
      hidden={!open}
      className="w-full"
    >

      {/* SECTION INTRO */}
      <div className="mb-6 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:mb-7 sm:p-6 lg:p-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="max-w-2xl">

            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#668064] sm:text-sm">
              Landscape Services
            </p>

            <h3 className="mt-2 text-2xl font-bold leading-snug text-[#19392D] sm:text-3xl">
              Layanan Landscape
            </h3>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Layanan desain dan perencanaan landscape untuk berbagai kebutuhan,
              mulai dari hunian, komersial, kawasan wisata, hingga ruang terbuka
              publik.
            </p>

          </div>

          <span className="w-fit shrink-0 rounded-full bg-[#EDF3E9] px-5 py-2.5 text-sm font-bold text-[#315D43]">
            10 Layanan
          </span>

        </div>

      </div>

      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

        {landscapeServices.map((service) => (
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
              Memiliki Rencana Pengembangan Landscape?
            </h4>

            <p className="mt-3 text-base leading-7 text-gray-600 sm:leading-8">
              Diskusikan kebutuhan desain ruang luar Anda bersama tim kami.
              Kami siap membantu memberikan informasi dan arahan yang sesuai
              dengan kebutuhan proyek Anda.
            </p>

          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Landscape."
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
