
import Image from "next/image";
import Link from "next/link";
import {
  PiTreeEvergreen,
  PiBlueprint,
  PiBuildings,
  PiPaintBrush,
  PiPlant,
  PiWrench,
} from "react-icons/pi";

import PortfolioCard from "@/components/PortfolioCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import InteractiveMaps from "@/components/InteractiveMaps";
import Faq from "@/components/Faq";

import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { portfolios } from "@/data/portfolios";
import { testimonials } from "@/data/testimonials";

export const metadata = {
  title: "Jasa Pembuatan dan Perawatan Taman",
  description:
    "Jasa pembuatan, renovasi, dan perawatan taman untuk rumah, kantor, tempat usaha, dan berbagai jenis bangunan.",
};

const professionalSolutions = [
  {
    number: "01",
    icon: PiTreeEvergreen,
    title: "Landscape",
    description:
      "Perencanaan dan pembangunan taman rumah, taman kantor, taman komersial, hingga ruang terbuka hijau yang estetis dan fungsional.",
  },
  {
    number: "02",
    icon: PiBlueprint,
    title: "Architecture",
    description:
      "Perencanaan desain bangunan yang mengutamakan fungsi, estetika, dan efisiensi sesuai karakter kebutuhan setiap klien.",
  },
  {
    number: "03",
    icon: PiPaintBrush,
    title: "Interior Design",
    description:
      "Perancangan interior yang nyaman, modern, dan memiliki nilai visual tinggi untuk hunian maupun bangunan komersial.",
  },
  {
    number: "04",
    icon: PiBuildings,
    title: "Urban Planning",
    description:
      "Penyusunan konsep kawasan, tata ruang, dan lingkungan yang terintegrasi dengan pendekatan berkelanjutan.",
  },
  {
    number: "05",
    icon: PiPlant,
    title: "Plant Supplier",
    description:
      "Menyediakan berbagai jenis tanaman hias, pohon, rumput, serta material landscape berkualitas untuk berbagai kebutuhan proyek.",
  },
  {
    number: "06",
    icon: PiWrench,
    title: "Maintenance",
    description:
      "Layanan perawatan taman secara berkala agar tetap hijau, sehat, rapi, dan memiliki nilai estetika yang terjaga.",
  },
];

const projectFlow = [
  {
    number: "01",
    title: "Konsultasi",
    icon: "💬",
    description:
      "Diskusikan kebutuhan proyek, konsep, lokasi, serta anggaran bersama tim kami.",
  },
  {
    number: "02",
    title: "Survey Lokasi",
    icon: "📍",
    description:
      "Tim melakukan survey untuk memahami kondisi lahan secara langsung.",
  },
  {
    number: "03",
    title: "Desain & Penawaran",
    icon: "📐",
    description:
      "Kami menyusun konsep desain beserta rincian biaya dan jadwal pengerjaan.",
  },
  {
    number: "04",
    title: "Pengerjaan",
    icon: "🏗",
    description:
      "Proyek dikerjakan sesuai desain dengan pengawasan yang terstruktur.",
  },
  {
    number: "05",
    title: "Quality Check",
    icon: "✅",
    description:
      "Seluruh hasil pekerjaan diperiksa agar sesuai standar kualitas SudutXora.",
  },
  {
    number: "06",
    title: "Serah Terima",
    icon: "🤝",
    description:
      "Proyek selesai dan siap digunakan oleh pelanggan dengan hasil terbaik.",
  },
];

export default function HomePage() {
  const featuredPortfolios = portfolios.slice(0, 6);

  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <main id="konten-utama" className="w-full overflow-hidden">

      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section className="relative isolate overflow-hidden bg-[#F8F7F4]">

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-taman.jpg"
            alt="Hero SudutXora"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-15"
          />
        </div>

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4] via-[#F8F7F4]/95 to-[#F8F7F4]/50" />

        {/* Decorations */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#D9E5D5]/40 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[#EEF4EA] blur-3xl sm:h-96 sm:w-96" />

        <div className="container-site relative z-10 py-12 sm:py-14 lg:py-16">

          <div className="grid items-center gap-12 lg:min-h-[650px] lg:grid-cols-2 lg:gap-12 xl:gap-16">

            {/* HERO LEFT */}
            <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A8577] sm:text-sm sm:tracking-[0.2em] lg:text-base">
                We don't just design
              </p>

              <h1 className="mt-5 w-full">

                <span className="block text-[clamp(3.5rem,12vw,6.5rem)] font-black leading-[0.9] tracking-[-0.055em] text-[#203321]">
                  Spaces.
                </span>

                <span className="relative mt-3 inline-block text-[clamp(2.8rem,9vw,5.8rem)] font-black leading-[0.95] tracking-[-0.05em] text-[#486447]">

                  We Shape

                  <span className="absolute -bottom-2 right-0 h-1 w-16 rotate-[-2deg] rounded-full bg-[#C9D8C3] sm:w-20" />

                </span>

                <span className="mt-4 block text-[clamp(2.2rem,7vw,4.2rem)] font-medium leading-none tracking-[-0.035em] text-[#7A8577]">

                  around

                  <span className="ml-2 font-serif italic text-[#203321]">
                    you.
                  </span>

                </span>

              </h1>

              <p className="mt-7 max-w-lg text-base leading-7 text-gray-600 sm:mt-8 sm:text-lg sm:leading-8">

                Dari lahan kosong hingga ruang impian, kami menciptakan
                tempat yang{" "}

                <span className="font-bold text-[#203321]">
                  punya cerita.
                </span>

              </p>

              {/* HERO ACTIONS */}
              <div className="mt-8 flex w-full flex-col items-center gap-4 sm:mt-10 sm:w-auto sm:flex-row lg:items-start">

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-[#19392D] py-2.5 pl-6 pr-2.5 text-base font-bold !text-white shadow-[0_18px_45px_rgba(32,51,33,.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#315D43] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D43] focus-visible:ring-offset-2 sm:w-auto"
                >

                  <span>
                    Ceritakan Proyek Anda
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg text-[#19392D] transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>

                </a>

                <Link
                  href="/portofolio"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-3 text-base font-bold text-[#19392D] transition-colors hover:text-[#54705B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D43]"
                >

                  <span className="border-b border-[#19392D]/30 pb-1 transition-colors group-hover:border-[#54705B]">
                    Explore our work
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </Link>

              </div>

              {/* Editorial Footer */}
              <div className="mt-10 hidden items-center gap-3 lg:flex">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AAB5A6]">
                  Design with intention
                </span>

                <span className="h-px w-16 bg-[#D9E2D6]" />

              </div>

            </div>

            {/* HERO RIGHT */}
            <div className="order-1 mx-auto w-full max-w-[580px] lg:order-2">

              <div className="relative px-3 pb-20 sm:px-5 sm:pb-24 lg:px-5">

                {/* Decorative Blur */}
                <div className="pointer-events-none absolute -right-3 -top-5 h-24 w-24 rounded-full bg-[#DCE8D8] blur-2xl sm:h-32 sm:w-32" />

                <div className="pointer-events-none absolute -bottom-5 -left-3 h-24 w-24 rounded-full bg-[#E8EEE4] blur-2xl sm:h-32 sm:w-32" />

                {/* Offset Border */}
                <div className="absolute bottom-[70px] left-0 right-6 top-3 rounded-[26px] border border-[#C9D8C3] sm:bottom-20 sm:left-1 sm:right-8 sm:top-4 sm:rounded-[32px] lg:bottom-24 lg:left-0 lg:right-10" />

                {/* Main Image */}
                <div className="group relative overflow-hidden rounded-[24px] border-4 border-white bg-[#203321] shadow-[0_20px_55px_rgba(32,51,33,.18)] sm:rounded-[30px] sm:border-[5px] lg:rounded-[32px] lg:border-[6px]">

                  <Image
                    src="/images/taman.jpeg"
                    alt="Taman Rumah Tropis"
                    width={720}
                    height={900}
                    priority
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 85vw, 560px"
                    className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[420px] lg:h-[490px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142116]/75 via-transparent to-[#203321]/5" />

                  {/* Image Label */}
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-[#203321]/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] !text-white backdrop-blur-md sm:left-4 sm:top-4 sm:px-4 sm:text-xs">

                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#C9D8C3]" />

                    Taman Rumah Tropis

                  </div>

                  {/* Image Caption */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">

                    <div>

                      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] !text-white/75 sm:text-xs">
                        Landscape Project
                      </p>

                      <h3 className="text-lg font-bold !text-white sm:text-2xl">
                        Ruang yang Bernapas
                      </h3>

                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg !text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:!text-[#19392D] sm:h-11 sm:w-11">
                      ↗
                    </div>

                  </div>

                </div>

                {/* FLOATING STATS */}
                <div className="absolute bottom-0 left-3 right-3 z-20 sm:left-8 sm:right-auto sm:w-[370px] lg:left-8 lg:w-[390px]">

                  <div className="rounded-[20px] border border-white/80 bg-white/95 p-4 shadow-[0_18px_50px_rgba(32,51,33,.16)] backdrop-blur-xl sm:rounded-[23px] sm:p-5">

                    <div className="flex items-center justify-between gap-3">

                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A9586] sm:text-xs">
                          Our Track Record
                        </p>

                        <h3 className="mt-1 text-base font-black tracking-tight text-[#203321] sm:text-xl">
                          Built With Purpose.
                        </h3>

                      </div>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EB] text-lg text-[#486447] sm:h-11 sm:w-11 sm:rounded-2xl">
                        ✦
                      </div>

                    </div>

                    <div className="mt-4 grid grid-cols-3 border-t border-gray-100 pt-4 sm:mt-5 sm:pt-5">

                      <div>

                        <p className="text-2xl font-black tracking-tight text-[#203321] sm:text-3xl">
                          20+
                        </p>

                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-gray-500 sm:text-xs">
                          Projects
                        </p>

                      </div>

                      <div className="border-x border-gray-100 pl-3 sm:pl-4">

                        <p className="text-2xl font-black tracking-tight text-[#203321] sm:text-3xl">
                          20+
                        </p>

                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-gray-500 sm:text-xs">
                          Clients
                        </p>

                      </div>

                      <div className="pl-3 sm:pl-4">

                        <p className="text-2xl font-black tracking-tight text-[#203321] sm:text-3xl">
                          5+
                        </p>

                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-gray-500 sm:text-xs">
                          Cities
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                {/* FLOATING CITY BADGE */}
                <div className="absolute right-0 top-[40%] z-20 hidden sm:block lg:-right-1">

                  <div className="flex h-16 w-16 rotate-6 items-center justify-center rounded-full border border-white bg-[#19392D] text-center shadow-[0_12px_35px_rgba(32,51,33,.20)] lg:h-20 lg:w-20">

                    <div>

                      <p className="text-lg font-black leading-none !text-white lg:text-xl">
                        5+
                      </p>

                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] !text-white/75">
                        Cities
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center lg:flex">

          <span className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Scroll Down
          </span>

          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-[#203321]">

            <div className="mt-2 h-2.5 w-1 animate-bounce rounded-full bg-[#203321]" />

          </div>

        </div>

      </section>

      {/* =========================================================
          PROJECT WORKFLOW
      ========================================================= */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">

        <div className="container-site">

          {/* HEADING */}
          <div className="mx-auto max-w-5xl text-center">

            <span className="inline-flex rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315D43] sm:text-sm">
              Project Workflow
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
              Alur Pengerjaan Proyek
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Proses kerja yang terstruktur dari konsultasi hingga proyek
              selesai, agar setiap tahap berjalan jelas dan transparan.
            </p>

          </div>

          {/* WORKFLOW CARDS */}
          <div className="relative mt-10 sm:mt-12">

            {/* DESKTOP CONNECTING LINE */}
            <div className="absolute left-[8%] right-[8%] top-9 hidden h-px bg-[#DDE4DA] xl:block" />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-6 xl:gap-3">

              {projectFlow.map((item, index) => (

                <article
                  key={item.number}
                  className="group relative flex gap-4 rounded-2xl border border-[#E7ECE4] bg-white p-4 transition-all duration-300 hover:border-[#A9BDA7] hover:shadow-lg sm:flex-col sm:items-center sm:p-5 sm:text-center xl:border-0 xl:bg-transparent xl:p-2 xl:shadow-none xl:hover:shadow-none"
                >

                  {/* STEP ICON */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#DDE5D9] bg-white text-2xl shadow-[0_8px_25px_rgba(32,51,33,0.08)] transition-all duration-300 group-hover:border-[#19392D] group-hover:bg-[#19392D] group-hover:text-white sm:h-[68px] sm:w-[68px] sm:rounded-[22px]">

                    {item.icon}

                  </div>

                  {/* CONTENT */}
                  <div className="min-w-0 flex-1 sm:flex-none">

                    <p className="text-[11px] font-black tracking-[0.16em] text-[#8A9A85] sm:mt-3 sm:text-xs">
                      STEP {item.number}
                    </p>

                    <h3 className="mt-1 text-lg font-bold leading-snug text-[#19392D] sm:mt-2 sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-base leading-7 text-gray-600 sm:text-sm sm:leading-6 xl:mx-auto xl:max-w-[175px]">
                      {item.description}
                    </p>

                  </div>

                  {/* DESKTOP ARROW */}
                  {index < projectFlow.length - 1 && (
                    <div className="absolute -right-4 top-8 z-20 hidden h-7 w-7 items-center justify-center rounded-full border border-[#DDE4DA] bg-white text-sm text-[#6F806E] xl:flex">
                      →
                    </div>
                  )}

                </article>

              ))}

            </div>

          </div>

          {/* BOTTOM INDICATOR */}
          <div className="mt-10 flex items-center justify-center gap-3 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[#9AA699] sm:text-xs">

            <span className="h-px w-8 bg-[#DDE4DA] sm:w-12" />

            From Idea to Completion

            <span className="h-px w-8 bg-[#DDE4DA] sm:w-12" />

          </div>

        </div>

      </section>

      {/* =========================================================
          PROFESSIONAL SOLUTIONS
      ========================================================= */}
      <section className="bg-[#F8F7F4] py-14 sm:py-16 lg:py-20">

        <div className="container-site">

          {/* HEADING */}
          <div className="mx-auto mb-9 max-w-5xl text-center sm:mb-12">

            <span className="inline-flex rounded-full bg-[#E0E9DC] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315D43] sm:text-sm">
              Layanan Kami
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
              Solusi Profesional
              <br className="hidden sm:block" />
              untuk Setiap Kebutuhan Proyek
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              SudutXora menghadirkan layanan terintegrasi mulai dari
              perencanaan, pembangunan, hingga perawatan untuk mewujudkan
              ruang yang nyaman, fungsional, dan memiliki nilai estetika tinggi.
            </p>

          </div>

          {/* SOLUTION CARDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

            {professionalSolutions.map((item) => {

              const Icon = item.icon;

              return (

                <article
                  key={item.number}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9BDA7] hover:shadow-xl hover:shadow-green-950/[0.06] sm:p-6 lg:p-7"
                >

                  {/* CARD HEADER */}
                  <div className="flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF3E9] text-[#315D43] transition-all duration-300 group-hover:bg-[#19392D] group-hover:text-white sm:h-14 sm:w-14">

                      <Icon size={26} />

                    </div>

                    <span className="text-3xl font-black text-[#DCE6D8] transition-colors duration-300 group-hover:text-[#C5D6A9] sm:text-4xl">
                      {item.number}
                    </span>

                  </div>

                  {/* TITLE */}
                  <h3 className="mt-6 text-xl font-bold leading-snug text-[#19392D] sm:text-2xl">
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 flex-1 text-base leading-7 text-gray-600 sm:leading-8">
                    {item.description}
                  </p>

                  {/* FOOTER */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#EAEDE8] pt-5">

                    <div className="h-1 w-10 rounded-full bg-[#C5D6A9] transition-all duration-300 group-hover:w-16 group-hover:bg-[#315D43]" />

                    <Link
                      href={`/layanan?service=${encodeURIComponent(
                        item.title.toLowerCase().replaceAll(" ", "-")
                      )}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold uppercase tracking-[0.1em] text-[#315D43] transition-colors hover:text-[#19392D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D43] sm:text-base"
                    >
                      Pelajari

                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>

                    </Link>

                  </div>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =========================================================
          ABOUT US
      ========================================================= */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">

        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#EEF4EA] blur-[130px]" />

        <div className="pointer-events-none absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-[#EEF4EA] blur-[140px]" />

        <div className="container-site relative z-10">

          {/* ABOUT HEADING */}
          <div className="mx-auto max-w-5xl text-center">

            <span className="inline-flex rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315D43] sm:text-sm">
              Tentang SudutXora
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
              Menciptakan Ruang yang Bernilai, Nyaman, dan Berkelanjutan
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">

              SudutXora hadir sebagai perusahaan yang bergerak di bidang{" "}

              <span className="font-bold text-[#19392D]">
                Architecture, Landscape, Interior, Urban Planning,
                Construction, Supplier,
              </span>{" "}

              serta{" "}

              <span className="font-bold text-[#19392D]">
                Maintenance.
              </span>{" "}

              Kami percaya bahwa setiap ruang memiliki karakter yang berbeda,
              sehingga setiap proyek dirancang secara khusus berdasarkan
              kebutuhan, fungsi, estetika, serta kenyamanan bagi setiap klien.

            </p>

          </div>

          {/* COMPANY VALUES */}
          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">

            {/* VALUE 1 */}
            <article className="rounded-2xl border border-[#E5E9E3] bg-[#F8F7F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#19392D] text-2xl text-white">
                🌿
              </div>

              <h3 className="text-xl font-bold leading-snug text-[#19392D]">
                Berorientasi Kualitas
              </h3>

              <p className="mt-3 text-base leading-7 text-gray-600">
                Seluruh pekerjaan dilakukan dengan standar kualitas tinggi
                untuk menghasilkan ruang yang fungsional dan estetis.
              </p>

            </article>

            {/* VALUE 2 */}
            <article className="rounded-2xl border border-[#E5E9E3] bg-[#F8F7F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#19392D] text-2xl text-white">
                🤝
              </div>

              <h3 className="text-xl font-bold leading-snug text-[#19392D]">
                Kolaboratif
              </h3>

              <p className="mt-3 text-base leading-7 text-gray-600">
                Kami bekerja bersama klien dalam setiap tahapan proyek agar
                hasil akhir sesuai dengan harapan dan kebutuhan.
              </p>

            </article>

            {/* VALUE 3 */}
            <article className="rounded-2xl border border-[#E5E9E3] bg-[#F8F7F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#19392D] text-2xl text-white">
                📐
              </div>

              <h3 className="text-xl font-bold leading-snug text-[#19392D]">
                Desain Inovatif
              </h3>

              <p className="mt-3 text-base leading-7 text-gray-600">
                Menghasilkan desain yang modern, efisien, dan memiliki nilai
                estetika sesuai karakter setiap proyek.
              </p>

            </article>

            {/* VALUE 4 */}
            <article className="rounded-2xl border border-[#E5E9E3] bg-[#F8F7F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#19392D] text-2xl text-white">
                ⭐
              </div>

              <h3 className="text-xl font-bold leading-snug text-[#19392D]">
                Pelayanan Profesional
              </h3>

              <p className="mt-3 text-base leading-7 text-gray-600">
                Memberikan pelayanan yang komunikatif, transparan,
                tepat waktu, dan dapat dipercaya.
              </p>

            </article>

          </div>

          {/* =====================================================
              FOUNDER & CORE TEAM
          ===================================================== */}
          <div className="mt-16 sm:mt-20 lg:mt-24">

            <div className="mx-auto max-w-5xl text-center">

              <span className="inline-flex rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315D43] sm:text-sm">
                Founder & Core Team
              </span>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
                Orang-Orang di Balik SudutXora
              </h3>

              <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                Tim profesional yang berkomitmen menghadirkan desain,
                kualitas, dan pelayanan terbaik pada setiap proyek.
              </p>

            </div>

            {/* TEAM MEMBERS */}
            <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:gap-10">

              {/* FOUNDER */}
              <article className="text-center">

                <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-[6px] border-[#EDF3E9] shadow-lg sm:h-40 sm:w-40">

                  <Image
                    src="/images/team/founder-1.jpg"
                    alt="Founder"
                    width={220}
                    height={220}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />

                </div>

                <h4 className="mt-5 text-xl font-bold leading-snug text-[#19392D]">
                  Nama Founder
                </h4>

                <p className="mt-2 text-base text-gray-600">
                  Founder & CEO
                </p>

              </article>

              {/* CO-FOUNDER */}
              <article className="text-center">

                <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-[6px] border-[#EDF3E9] shadow-lg sm:h-40 sm:w-40">

                  <Image
                    src="/images/team/founder-2.jpg"
                    alt="Co Founder"
                    width={220}
                    height={220}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />

                </div>

                <h4 className="mt-5 text-xl font-bold leading-snug text-[#19392D]">
                  Nama Co-Founder
                </h4>

                <p className="mt-2 text-base text-gray-600">
                  Co-Founder
                </p>

              </article>

              {/* ARCHITECT */}
              <article className="text-center">

                <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-[6px] border-[#EDF3E9] shadow-lg sm:h-40 sm:w-40">

                  <Image
                    src="/images/team/founder-3.jpg"
                    alt="Landscape Architect"
                    width={220}
                    height={220}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />

                </div>

                <h4 className="mt-5 text-xl font-bold leading-snug text-[#19392D]">
                  Nama Architect
                </h4>

                <p className="mt-2 text-base text-gray-600">
                  Landscape Architect
                </p>

              </article>

            </div>

          </div>

          {/* =====================================================
              ABOUT CTA
          ===================================================== */}
          <div className="mx-auto mt-16 max-w-5xl text-center sm:mt-20">

            <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
              Mari Wujudkan Ruang Impian Anda Bersama SudutXora
            </h3>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
              Tim kami siap membantu mulai dari tahap konsultasi,
              perencanaan, desain, hingga proses pembangunan dan perawatan
              dengan pelayanan yang profesional.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:mt-9 sm:flex-row">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#19392D] px-8 py-4 text-base font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#315D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D43] focus-visible:ring-offset-2"
              >
                Konsultasi Sekarang
              </a>

              <Link
                href="/tentang"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-[#19392D] px-8 py-4 text-base font-bold text-[#19392D] transition-all duration-300 hover:bg-[#19392D] hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315D43] focus-visible:ring-offset-2"
              >
                Pelajari Lebih Lanjut
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          INTERACTIVE MAP
      ========================================================= */}
      <InteractiveMaps />

      {/* =====================================================
          PORTFOLIO
      ===================================================== */}
<section className="bg-[#19392D] py-12 sm:py-16 lg:py-20">
  <div className="container-site">

    <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C5D6A9] sm:text-sm">
          Our Portfolio
        </p>

        <h2 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
          Contoh Taman yang Telah Kami Kerjakan
        </h2>
      </div>

      <Link
        href="/portofolio"
        className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[#C5D6A9] transition hover:text-white"
      >
        Lihat Semua Portofolio
        <span>→</span>
      </Link>
    </div>

    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
      {featuredPortfolios.map((portfolio) => (
        <PortfolioCard
          key={portfolio.id}
          portfolio={portfolio}
        />
      ))}
    </div>

  </div>
</section>

      {/* =========================================================
          TESTIMONIALS
      ========================================================= */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">

        <div className="container-site">

          {/* TESTIMONIAL HEADER */}
          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex rounded-full bg-[#EDF3E9] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#315D43] sm:text-sm">
              Testimoni Pelanggan
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#19392D] sm:text-3xl md:text-4xl lg:text-5xl">
              Pengalaman Pelanggan Menggunakan Layanan Kami
            </h2>

          </div>

          {/* TESTIMONIAL SLIDER */}
          <div className="mt-8 overflow-hidden sm:mt-10">

            <div
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 scrollbar-hide [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
            >

              {testimonials.slice(0, 6).map((testimonial) => (

                <article
                  key={testimonial.id}
                  className="flex w-[88%] shrink-0 snap-center flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F7F4] p-5 sm:w-[70%] sm:p-6 md:w-[calc((100%-2.5rem)/3)] md:snap-start lg:p-7"
                >

                  {/* RATING */}
                  <p
                    className="text-xl tracking-wider text-amber-500 sm:text-2xl"
                    aria-label="Nilai lima dari lima"
                  >
                    ★★★★★
                  </p>

                  {/* MESSAGE */}
                  <blockquote className="mt-4 flex-1 text-base leading-7 text-gray-700 sm:leading-8">
                    "{testimonial.message}"
                  </blockquote>

                  {/* CUSTOMER INFO */}
                  <div className="mt-6 border-t border-[#E1E6DE] pt-4">

                    <p className="text-lg font-extrabold text-[#19392D] sm:text-xl">
                      {testimonial.name}
                    </p>

                    <p className="mt-1 text-base text-gray-500">
                      {testimonial.location}
                    </p>

                  </div>

                </article>

              ))}

            </div>

          </div>

          {/* SCROLL HINT */}
          <p className="mt-2 text-center text-sm font-medium text-gray-500 sm:text-base">
            Geser untuk melihat testimoni lainnya →
          </p>

        </div>

      </section>

      {/* =========================================================
          FAQ
      ========================================================= */}
      <Faq />

      {/* =========================================================
          FLOATING WHATSAPP BUTTON
      ========================================================= */}
      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />

    </main>
  );
}
