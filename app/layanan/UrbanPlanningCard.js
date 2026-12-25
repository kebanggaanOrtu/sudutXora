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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A9BDA7] hover:shadow-xl hover:shadow-green-950/[0.06]">
      {/* TOP ACCENT */}
      <div className="h-1 w-full bg-[#DCE7D7] transition-colors duration-300 group-hover:bg-[#315D43]" />

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
        {/* NUMBER & CATEGORY */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#19392D] text-sm font-extrabold text-[#C5D6A9]">
            {service.number}
          </span>

          <span className="rounded-full border border-[#DCE7D7] bg-[#EDF3E9] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#315D43] sm:text-xs">
            Urban Planning
          </span>
        </div>

        {/* TITLE */}
        <h3 className="text-lg font-extrabold leading-snug tracking-tight text-[#19392D] sm:text-xl">
          {service.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-3 text-sm leading-7 text-gray-600">
          {service.description}
        </p>

        {/* DIVIDER */}
        <div className="my-5 h-px bg-[#EAEDE8]" />

        {/* SUITABLE FOR */}
        <div className="flex-1">
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#19392D] sm:text-base">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#668064]" />
            Layanan ini cocok jika Anda:
          </h4>

          <ul className="mt-4 space-y-3">
            {service.suitableFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF3E9] text-xs font-extrabold text-[#315D43]">
                  ✓
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-7 border-t border-[#EAEDE8] pt-5">
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Konsultasikan layanan ${service.title} melalui WhatsApp`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#19392D] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54705B] focus-visible:ring-offset-2"
          >
            Konsultasikan layanan
            <span
              aria-hidden="true"
              className="inline-block text-lg text-white animate-[panah-kanan_1s_ease-in-out_infinite]"
            >
              →
            </span>
          </a>
        </div>
      </div>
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
      {/* SERVICE INTRO */}
      <div className="mb-6 rounded-2xl border border-[#E5E9E3] bg-white p-5 sm:mb-7 sm:p-6 lg:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#54705B] sm:text-xs">
              Urban Planning Services
            </p>

            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#19392D] sm:text-2xl">
              Perencanaan Kawasan yang Terarah dan Terintegrasi
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-600">
              Kami membantu merencanakan pengembangan kawasan melalui
              pendekatan terpadu yang memperhatikan fungsi lahan, kebutuhan
              ruang, konektivitas, serta potensi lingkungan.
            </p>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#DCE7D7] bg-[#F3F7F0] px-4 py-2 text-xs font-bold text-[#315D43]">
            01 Layanan
          </span>
        </div>
      </div>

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
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#DDE7D9] bg-[#F3F7F0] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#668064]">
              Need Assistance?
            </p>

            <h4 className="mt-1.5 text-base font-extrabold text-[#19392D] sm:text-lg">
              Memiliki Rencana Pengembangan Kawasan?
            </h4>

            <p className="mt-1.5 text-sm leading-7 text-gray-600">
              Diskusikan potensi lahan dan kebutuhan perencanaan kawasan
              bersama tim kami untuk mendapatkan solusi yang tepat.
            </p>
          </div>

          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Halo, saya ingin berkonsultasi mengenai layanan urban planning."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi layanan urban planning melalui WhatsApp"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#19392D] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54705B] focus-visible:ring-offset-2 sm:w-auto"
          >
            Konsultasi Sekarang
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}