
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
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-xl sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-sm font-extrabold text-green-900">
          {service.number}
        </span>

        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Supplier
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

export default function SupplierCard({ open, onToggle }) {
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
            <span>📦</span>
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              05 / Main Service
            </span>

            <h3 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              SUPPLIER
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Layanan pengadaan material landscape, tanaman,
              vegetasi, serta berbagai elemen pendukung untuk
              memenuhi kebutuhan proyek residential, commercial,
              hospitality, tourism, dan kawasan.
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
              Pilihan Sub-Layanan Supplier
            </h4>

            <p className="mt-2 text-base leading-7 text-gray-600">
              Temukan kebutuhan pengadaan material, tanaman,
              dan elemen landscape yang sesuai dengan kebutuhan
              proyek Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {supplierServices.map((service) => (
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
