
import { siteConfig } from "@/data/site";

const landscapeServices = [
  {
    id: "residential",
    number: "01",
    title: "Desain Landscape Residential",
    description:
      "Layanan desain landscape untuk hunian yang dirancang sesuai karakter rumah, kondisi lahan, dan gaya hidup penghuninya.",
    suitableFor: [
      "Ingin memiliki taman yang sesuai dengan karakter rumah dan gaya hidup.",
      "Memiliki lahan kosong tetapi belum tahu bagaimana mengolahnya menjadi ruang luar yang menarik.",
      "Ingin memperbaiki atau memperbarui taman yang sudah ada.",
      "Membutuhkan desain taman yang disesuaikan dengan ukuran, kondisi lahan, dan kebutuhan penghuni.",
    ],
  },
  {
    id: "commercial",
    number: "02",
    title: "Desain Landscape Commercial",
    description:
      "Layanan desain landscape untuk area komersial yang mendukung identitas bisnis, daya tarik visual, dan kenyamanan pengunjung.",
    suitableFor: [
      "Ingin menciptakan ruang luar yang menarik untuk café, restoran, kantor, atau area komersial.",
      "Membutuhkan landscape yang dapat meningkatkan daya tarik dan identitas bisnis.",
      "Memiliki area luar yang belum dimanfaatkan secara optimal.",
      "Membutuhkan desain landscape yang mendukung aktivitas dan pengalaman pengunjung.",
    ],
  },
  {
    id: "resort-hospitality",
    number: "03",
    title: "Desain Landscape Resort & Hospitality",
    description:
      "Layanan perencanaan landscape untuk hotel, resort, villa, dan fasilitas hospitality dengan memperhatikan pengalaman serta kenyamanan pengunjung.",
    suitableFor: [
      "Ingin mengembangkan landscape untuk hotel, resort, villa, atau retreat.",
      "Membutuhkan ruang luar yang memberikan pengalaman dan suasana khas bagi pengunjung.",
      "Ingin mengintegrasikan taman, area rekreasi, kolam, dan ruang luar lainnya secara harmonis.",
      "Membutuhkan konsep landscape yang sesuai dengan karakter lokasi dan konsep hospitality.",
    ],
  },
  {
    id: "tourism-agrotourism",
    number: "04",
    title: "Desain Landscape Tourism & Agrotourism",
    description:
      "Layanan pengembangan landscape untuk kawasan wisata berbasis alam, pertanian, dan perkebunan dengan mengintegrasikan unsur rekreasi dan edukasi.",
    suitableFor: [
      "Ingin mengembangkan lahan menjadi destinasi wisata berbasis alam.",
      "Memiliki lahan pertanian, perkebunan, atau area alami yang ingin dikembangkan sebagai agrowisata.",
      "Membutuhkan konsep ruang luar yang menarik sekaligus memberikan pengalaman bagi pengunjung.",
      "Ingin mengintegrasikan lanskap, aktivitas, edukasi, rekreasi, dan karakter alam setempat.",
    ],
  },
  {
    id: "public-space",
    number: "05",
    title: "Desain Landscape Public Space",
    description:
      "Layanan desain ruang terbuka publik yang dirancang untuk mendukung interaksi sosial, kenyamanan, dan aktivitas masyarakat.",
    suitableFor: [
      "Ingin menciptakan taman atau ruang publik yang nyaman dan menarik.",
      "Membutuhkan desain untuk taman kota, plaza, pedestrian, atau ruang terbuka masyarakat.",
      "Ingin meningkatkan kualitas ruang terbuka di suatu kawasan.",
      "Membutuhkan landscape yang dapat mendukung interaksi sosial, rekreasi, dan aktivitas masyarakat.",
    ],
  },
  {
    id: "recreational",
    number: "06",
    title: "Desain Landscape Recreational",
    description:
      "Layanan perencanaan ruang luar untuk berbagai aktivitas rekreasi, olahraga, bermain, dan bersantai.",
    suitableFor: [
      "Ingin menciptakan ruang luar untuk bermain, berolahraga, bersantai, atau berekreasi.",
      "Membutuhkan desain playground, picnic area, outdoor activity, atau recreational garden.",
      "Ingin mengoptimalkan lahan untuk berbagai aktivitas luar ruang.",
      "Membutuhkan landscape yang aman, nyaman, dan menarik bagi berbagai kelompok pengguna.",
    ],
  },
  {
    id: "waterfront",
    number: "07",
    title: "Desain Landscape Waterfront",
    description:
      "Layanan desain landscape untuk kawasan tepi air dengan mengintegrasikan elemen air, aktivitas manusia, dan karakter lingkungan sekitar.",
    suitableFor: [
      "Memiliki lahan di sekitar danau, sungai, kolam, atau area pesisir.",
      "Ingin mengembangkan area waterfront menjadi ruang yang menarik dan fungsional.",
      "Membutuhkan desain yang menghubungkan aktivitas manusia dengan elemen air.",
      "Ingin menciptakan ruang rekreasi, relaksasi, atau aktivitas publik dengan karakter waterfront.",
    ],
  },
  {
    id: "ecological",
    number: "08",
    title: "Desain Landscape Ecological",
    description:
      "Layanan perencanaan landscape yang memperhatikan keseimbangan lingkungan, kondisi alami, dan keberlanjutan ekosistem.",
    suitableFor: [
      "Ingin menciptakan landscape yang lebih selaras dengan kondisi alami lingkungan.",
      "Memiliki lahan dengan karakter ekologis atau vegetasi alami yang ingin dipertahankan.",
      "Membutuhkan desain yang memperhatikan biodiversitas, air, tanah, dan iklim setempat.",
      "Ingin mengembangkan ruang hijau yang tidak hanya indah tetapi juga memiliki nilai ekologis.",
    ],
  },
  {
    id: "garden-styling",
    number: "09",
    title: "Desain Garden & Landscape Styling",
    description:
      "Layanan desain taman berdasarkan karakter visual, gaya, suasana, serta preferensi estetika yang diinginkan.",
    suitableFor: [
      "Menginginkan taman dengan karakter atau gaya tertentu.",
      "Menyukai konsep Tropical, Minimalist, Japanese, Dry, Mediterranean, Islamic, Contemporary, atau gaya lainnya.",
      "Ingin menciptakan suasana tertentu melalui kombinasi tanaman, ruang, material, dan elemen landscape.",
      "Membutuhkan desain taman yang memiliki karakter visual yang kuat dan sesuai dengan preferensi pribadi.",
    ],
  },
  {
    id: "masterplan",
    number: "10",
    title: "Masterplan Landscape",
    description:
      "Layanan perencanaan landscape secara menyeluruh untuk kawasan dengan mempertimbangkan pembagian fungsi ruang, konektivitas, dan pengembangan jangka panjang.",
    suitableFor: [
      "Memiliki lahan yang luas dan ingin mengembangkannya secara menyeluruh.",
      "Membutuhkan perencanaan landscape untuk kawasan perumahan, resort, wisata, agrowisata, atau mixed-use development.",
      "Ingin menentukan pembagian fungsi ruang, jaringan pedestrian, ruang terbuka hijau, dan area aktivitas.",
      "Membutuhkan konsep landscape yang terintegrasi dengan pengembangan kawasan secara keseluruhan.",
    ],
  },
];

function SubServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-sm font-extrabold text-green-900">
          {service.number}
        </span>

        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Landscape
        </span>
      </div>

      <h3 className="text-xl font-extrabold leading-snug text-green-950 sm:text-2xl">
        {service.title}
      </h3>

      <p className="mt-4 text-base leading-8 text-gray-600">
        {service.description}
      </p>

      <div className="my-7 h-px bg-gray-200" />

      <h4 className="text-base font-extrabold text-green-950">
        Layanan ini cocok untuk Anda yang:
      </h4>

      <ul className="mb-4 mt-5 space-y-4">
        {service.suitableFor.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
              ✓
            </span>

            <span className="text-base leading-7 text-gray-600">
              {item}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
          `Halo, saya tertarik dengan layanan ${service.title}. Saya ingin mengetahui informasi lebih lanjut.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-green-800 px-5 py-3 text-base font-bold text-green-900 transition hover:bg-green-900 hover:text-white"
      >
        Konsultasikan layanan
        <span className="ml-2">→</span>
      </a>
    </article>
  );
}

export default function LandscapeCard({ open, onToggle }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
      {/* HEADER */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer flex-col gap-6 p-6 text-left transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between sm:p-9"
      >
        <div className="flex items-start gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-950 text-2xl text-white sm:h-20 sm:w-20 sm:text-3xl">
            <span>🌿</span>
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              02 / Main Service
            </span>

            <h3 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              LANDSCAPE
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Layanan perencanaan dan desain landscape untuk
              hunian, kawasan komersial, hospitality, wisata,
              ruang publik, hingga pengembangan kawasan secara
              menyeluruh.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
          <span className="text-sm font-bold text-green-800">
            {open ? "Tutup layanan" : "Lihat sub-layanan"}
          </span>

          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-900 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          >
            ↓
          </span>
        </div>
      </button>

      {/* SUB SERVICES */}
      {open && (
        <div className="border-t border-gray-200 bg-gray-50 p-5 sm:p-9">
          <div className="mb-8">
            <h4 className="text-xl font-extrabold text-green-950 sm:text-2xl">
              Pilihan Sub-Layanan Landscape
            </h4>

            <p className="mt-2 text-base leading-7 text-gray-600">
              Temukan berbagai layanan desain landscape yang
              dapat disesuaikan dengan karakter lahan dan
              kebutuhan pengembangan ruang luar Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {landscapeServices.map((service) => (
              <SubServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
