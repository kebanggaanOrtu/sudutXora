
import { siteConfig } from "@/data/site";

const maintenanceServices = [
  {
    id: "landscape-maintenance",
    number: "01",
    title: "Landscape Maintenance",
    description:
      "Layanan perawatan landscape secara berkala untuk menjaga taman dan area luar tetap rapi, sehat, fungsional, serta mempertahankan kualitas desainnya.",
    suitableFor: [
      "Ingin menjaga taman dan landscape tetap rapi, sehat, dan terawat sepanjang waktu.",
      "Memiliki taman yang membutuhkan perawatan rutin tetapi tidak memiliki waktu atau tenaga untuk merawatnya sendiri.",
      "Ingin mempertahankan kualitas dan penampilan landscape setelah proyek selesai.",
      "Membutuhkan perawatan landscape secara berkala untuk rumah, villa, commercial area, resort, maupun kawasan.",
      "Memiliki landscape yang mulai tidak terawat dan membutuhkan penanganan serta perawatan kembali.",
    ],
  },
  {
    id: "garden-plant-maintenance",
    number: "02",
    title: "Garden & Plant Maintenance",
    description:
      "Layanan perawatan tanaman dan elemen vegetasi untuk menjaga kesehatan, pertumbuhan, serta keindahan taman sesuai dengan karakter desain landscape.",
    suitableFor: [
      "Membutuhkan perawatan rutin untuk tanaman, pohon, semak, dan lawn.",
      "Ingin menjaga tanaman tetap sehat dan tumbuh sesuai dengan karakter desain taman.",
      "Membutuhkan pemangkasan, pemupukan, penyiraman, pengendalian hama, dan perawatan vegetasi secara berkala.",
      "Memiliki taman yang membutuhkan perhatian khusus terhadap kondisi dan kesehatan tanaman.",
    ],
  },
  {
    id: "landscape-restoration-improvement",
    number: "03",
    title: "Landscape Restoration & Improvement",
    description:
      "Layanan pemulihan dan peningkatan kualitas landscape existing melalui perbaikan, penataan ulang, serta pengembangan elemen taman tanpa harus melakukan pembangunan ulang secara keseluruhan.",
    suitableFor: [
      "Memiliki taman atau landscape yang sudah rusak, tidak terawat, atau kehilangan kualitas visualnya.",
      "Ingin memperbaiki landscape existing tanpa harus melakukan pembangunan ulang secara keseluruhan.",
      "Membutuhkan penataan kembali tanaman dan elemen landscape yang sudah ada.",
      "Ingin mengembalikan fungsi, kenyamanan, dan karakter landscape agar kembali optimal.",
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
          Maintenance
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

export default function MaintenanceCard({ open, onToggle }) {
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
            <span>🌱</span>
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              06 / Main Service
            </span>

            <h3 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              MAINTENANCE
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Layanan pemeliharaan dan perawatan taman serta
              landscape untuk menjaga kualitas, kesehatan,
              fungsi, dan keindahan ruang luar secara
              berkelanjutan.
            </p>
          </div>
        </div>

        {/* TOGGLE BUTTON */}
        <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
          <span className="text-sm font-bold text-green-800">
            {open ? "Tutup layanan" : "Lihat sub-layanan"}
          </span>

          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-900 transition-transform duration-300 ${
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
              Pilihan Sub-Layanan Maintenance
            </h4>

            <p className="mt-2 text-base leading-7 text-gray-600">
              Temukan solusi pemeliharaan dan perawatan taman
              serta landscape yang sesuai dengan kondisi,
              kebutuhan, dan karakter ruang luar Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {maintenanceServices.map((service) => (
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
