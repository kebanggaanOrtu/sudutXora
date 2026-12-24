
import { siteConfig } from "@/data/site";

const urbanPlanningServices = [
  {
    id: "perencanaan-urban",
    number: "01",
    title: "Perencanaan dan Desain Urban",
    description:
      "Layanan perencanaan dan desain kawasan secara terpadu dengan mempertimbangkan tata guna lahan, sirkulasi, ruang terbuka, fasilitas, serta karakter dan potensi kawasan.",
    suitableFor: [
      "Developer perumahan yang membutuhkan jasa urban planner.",
      "Ingin mengembangkan kawasan baru dengan konsep yang terencana dan terintegrasi.",
      "Memiliki lahan yang luas tetapi belum memiliki konsep pengembangan kawasan yang jelas.",
      "Ingin mengoptimalkan fungsi lahan berdasarkan potensi, kebutuhan, dan karakter kawasan.",
      "Membutuhkan perencanaan tata guna lahan, sirkulasi, ruang terbuka, dan fasilitas kawasan secara terpadu.",
      "Ingin mengembangkan kawasan yang nyaman, fungsional, berkelanjutan, dan memiliki identitas yang kuat.",
    ],
  },
];

function SubServiceCard({ service }) {
  const whatsappMessage = encodeURIComponent(
    `Halo, saya tertarik dengan layanan ${service.title}. Saya ingin mengetahui informasi lebih lanjut.`
  );

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-700 hover:shadow-lg sm:p-5">

      {/* NUMBER */}
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-sm font-extrabold text-green-900">
          {service.number}
        </span>

        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
          Urban Planning
        </span>
      </div>

      {/* TITLE */}
      <h3 className="text-lg font-extrabold leading-snug text-green-950 sm:text-xl">
        {service.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        {service.description}
      </p>

      <div className="my-4 h-px bg-gray-200" />

      {/* SUITABLE FOR */}
      <h4 className="text-sm font-bold leading-6 text-green-950">
        Layanan ini cocok untuk Anda yang:
      </h4>

      <ul className="mb-4 mt-3 space-y-2.5">
        {service.suitableFor.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
              ✓
            </span>

            <span className="text-sm leading-6 text-gray-600">
              {item}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 items-center justify-center rounded-xl border border-green-800 px-4 py-2.5 text-sm font-bold text-green-900 transition hover:bg-green-900 hover:!text-white focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
      >
        Konsultasikan layanan
        <span className="ml-2">→</span>
      </a>
    </article>
  );
}

export default function UrbanPlanningCard({ open }) {
  return (
    <section
      id="urban-planning-subservices"
      hidden={!open}
      className="w-full"
    >
      {/* SERVICE CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {urbanPlanningServices.map((service) => (
          <SubServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>

      {/* BOTTOM CONSULTATION */}
      <div className="mt-5 rounded-2xl border border-green-100 bg-white p-4 sm:p-5">
        <h4 className="text-base font-extrabold text-green-950">
          Memiliki rencana pengembangan kawasan?
        </h4>

        <p className="mt-1 text-sm leading-6 text-gray-600">
          Diskusikan potensi lahan dan kebutuhan
          perencanaan kawasan bersama tim kami.
        </p>

        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
            "Halo, saya ingin berkonsultasi mengenai layanan urban planning."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-green-900 px-5 py-2.5 text-sm font-bold !text-white transition hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
        >
          Konsultasi Sekarang →
        </a>
      </div>
    </section>
  );
}
