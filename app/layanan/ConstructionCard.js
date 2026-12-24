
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
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-800/40 hover:shadow-lg sm:p-5">

      {/* NUMBER */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-950 text-sm font-bold text-white">
          {service.number}
        </span>

        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
          Construction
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

export default function ConstructionCard({ open }) {
  return (
    <section
      id="construction-subservices"
      hidden={!open}
      className="w-full"
    >
      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-2">
        {constructionServices.map((service) => (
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
              Memiliki rencana pembangunan?
            </h4>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              Diskusikan kebutuhan konstruksi proyek Anda bersama tim kami.
            </p>
          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan Construction."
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
