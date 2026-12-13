
import { siteConfig } from "@/data/site";

const architectureServices = [
  {
    id: "desain-arsitektur",
    number: "01",
    title: "Desain Arsitektur dan Perencanaan Bangunan",
    description:
      "Layanan perencanaan dan desain bangunan yang disesuaikan dengan kebutuhan, karakter lahan, serta konsep yang diinginkan.",
    suitableFor: [
      "Ingin membangun rumah atau bangunan baru.",
      "Memiliki lahan tetapi belum mengetahui konsep bangunan yang tepat.",
      "Ingin mengembangkan atau mengubah bangunan yang sudah ada.",
      "Membutuhkan desain yang disesuaikan dengan kebutuhan dan karakter lahan.",
    ],
  },
  {
    id: "gambar-kerja",
    number: "02",
    title: "Gambar Kerja Detail Teknis",
    description:
      "Penyusunan gambar teknis secara detail sebagai panduan pelaksanaan pembangunan agar pekerjaan di lapangan lebih terarah.",
    suitableFor: [
      "Sudah memiliki konsep atau desain tetapi membutuhkan gambar teknis untuk pembangunan.",
      "Membutuhkan gambar detail yang lebih jelas sebagai panduan kontraktor.",
      "Ingin meminimalkan kesalahan saat pelaksanaan pembangunan di lapangan.",
    ],
  },
  {
    id: "3d-modeling",
    number: "03",
    title: "3D Modeling & Visualization",
    description:
      "Pembuatan model dan visualisasi tiga dimensi untuk memberikan gambaran bangunan secara lebih nyata sebelum proses konstruksi.",
    suitableFor: [
      "Sudah memiliki desain tetapi masih berupa gambar 2D.",
      "Ingin melihat gambaran bangunan sebelum dibangun.",
      "Membutuhkan visualisasi untuk presentasi kepada klien atau investor.",
      "Ingin mengevaluasi bentuk, material, dan suasana desain sebelum konstruksi.",
    ],
  },
  {
    id: "renovasi",
    number: "04",
    title: "Renovasi & Pengembangan Bangunan",
    description:
      "Layanan renovasi dan pengembangan bangunan mulai dari perencanaan pelaksanaan, pengelolaan pembangunan, hingga koordinasi kebutuhan material.",
    suitableFor: [
      "Sudah memiliki desain lengkap dan ingin melanjutkan ke tahap pembangunan.",
      "Ingin merenovasi atau mengembangkan bangunan yang sudah ada.",
      "Membutuhkan bantuan manajemen dan pengawasan pembangunan.",
      "Membutuhkan koordinasi pengadaan material dan supplier.",
    ],
  },
  {
    id: "paket-lengkap",
    number: "05",
    title: "Paket Lengkap (Design & Build)",
    description:
      "Solusi terpadu mulai dari perencanaan desain, gambar teknis, visualisasi 3D, hingga pelaksanaan dan pengelolaan pembangunan dalam satu layanan.",
    suitableFor: [
      "Ingin mendapatkan layanan dari tahap desain hingga bangunan selesai.",
      "Tidak ingin mengurus proses desain dan pembangunan secara terpisah.",
      "Membutuhkan koordinasi antara tim desain, kontraktor, dan supplier.",
      "Ingin proses pembangunan yang lebih terencana dan terkoordinasi.",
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
          Architecture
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
        className="mt-auto inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-green-800 px-5 py-3 pt-3 text-base font-bold text-green-900 transition hover:bg-green-900 hover:text-white"
      >
        Konsultasikan layanan
        <span className="ml-2">→</span>
      </a>
    </article>
  );
}

export default function ArchitectureCard({ open, onToggle }) {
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
            <span>⌂</span>
          </div>

          <div>
            <span className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              01 / Main Service
            </span>

            <h3 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              ARCHITECTURE
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Jasa perencanaan dan desain arsitektur bangunan
              dari tahap konsep, gambar teknis, visualisasi,
              hingga pengembangan dan pembangunan.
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
              Pilihan Sub-Layanan Architecture
            </h4>

            <p className="mt-2 text-base leading-7 text-gray-600">
              Pelajari setiap layanan untuk mengetahui solusi
              yang paling sesuai dengan kebutuhan proyek Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {architectureServices.map((service) => (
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
