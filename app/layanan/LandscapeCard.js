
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
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-800/40 hover:shadow-lg sm:p-5">
      {/* NUMBER */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-950 text-sm font-bold text-white">
          {service.number}
        </span>

        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
          Landscape
        </span>
      </div>

      {/* TITLE */}
      <h3 className="text-lg font-bold leading-snug tracking-tight text-gray-950 sm:text-xl">
        {service.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        {service.description}
      </p>

      <div className="my-4 h-px bg-gray-100" />

      {/* SUITABLE FOR */}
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

export default function LandscapeCard({ open }) {
  return (
    <section
      id="landscape-subservices"
      hidden={!open}
      className="w-full"
    >
      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {landscapeServices.map((service) => (
          <SubServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>

      {/* BOTTOM CONSULTATION */}
      <div className="mt-5 rounded-xl border border-green-100 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-base font-bold text-green-950">
              Memiliki rencana pengembangan landscape?
            </h4>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              Diskusikan kebutuhan desain ruang luar Anda bersama tim kami.
            </p>
          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Landscape."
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
