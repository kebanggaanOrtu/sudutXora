
import { siteConfig } from "@/data/site";

const constructionServices = [
  {
    id: "konstruksi-arsitektur-bangunan",
    number: "01",
    title: "Konstruksi Arsitektur & Bangunan",
    description:
      "Layanan pelaksanaan konstruksi bangunan untuk mewujudkan desain arsitektur menjadi bangunan yang fungsional dan siap digunakan, mulai dari pembangunan baru, renovasi, hingga pengembangan bangunan.",
    suitableFor: [
      "Ingin mewujudkan desain rumah atau bangunan menjadi bangunan yang siap digunakan.",
      "Sudah memiliki desain arsitektur tetapi membutuhkan tim untuk melaksanakan pembangunan.",
      "Ingin membangun rumah, villa, bangunan komersial, kantor, atau fasilitas lainnya.",
      "Membutuhkan pelaksanaan pembangunan yang mengikuti gambar kerja dan spesifikasi desain.",
      "Ingin melakukan renovasi, pengembangan, atau perubahan pada bangunan yang sudah ada.",
    ],
  },
  {
    id: "konstruksi-landscape",
    number: "02",
    title: "Konstruksi Landscape",
    description:
      "Layanan pelaksanaan konstruksi landscape untuk mewujudkan desain taman dan ruang luar menjadi area yang fungsional, estetis, serta siap digunakan sesuai konsep perencanaan.",
    suitableFor: [
      "Ingin mewujudkan desain taman atau landscape menjadi ruang luar yang siap digunakan.",
      "Sudah memiliki desain landscape tetapi membutuhkan tim untuk melaksanakan pekerjaan di lapangan.",
      "Ingin membangun taman rumah, villa, resort, commercial landscape, atau ruang publik.",
      "Membutuhkan pelaksanaan pekerjaan hardscape dan softscape berdasarkan desain yang telah ditentukan.",
      "Ingin mengembangkan, memperbarui, atau memperbaiki landscape yang sudah ada.",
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
          Construction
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

export default function ConstructionCard({ open, onToggle }) {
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
            <span>🏗️</span>
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              04 / Main Service
            </span>

            <h3 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              CONSTRUCTION
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Layanan pelaksanaan konstruksi bangunan dan
              landscape untuk mewujudkan desain menjadi
              bangunan serta ruang luar yang fungsional,
              estetis, dan siap digunakan sesuai kebutuhan proyek.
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
              Pilihan Sub-Layanan Construction
            </h4>

            <p className="mt-2 text-base leading-7 text-gray-600">
              Temukan solusi pelaksanaan konstruksi bangunan
              dan landscape yang sesuai dengan desain,
              kebutuhan, serta skala proyek Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {constructionServices.map((service) => (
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
