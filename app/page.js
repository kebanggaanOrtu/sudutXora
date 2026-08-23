import Image from "next/image";
import Link from "next/link";

import ServiceCard from "@/components/ServiceCard";
import PortfolioCard from "@/components/PortfolioCard";
import WhatsAppButton from "@/components/WhatsAppButton";

import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { portfolios } from "@/data/portfolios";
import { testimonials } from "@/data/testimonials";
import {
  PiTreeEvergreen,
  PiBlueprint,
  PiBuildings,
  PiPaintBrush,
  PiPlant,
  PiWrench,
} from "react-icons/pi";
import InteractiveMaps from "@/components/InteractiveMaps";
// import heroSession from "@/home/heroSession";
// import projectWorkflow from "@/home/projectWorkflow";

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

const steps = [
  {
    number: "01",
    title: "Hubungi Kami",
    description:
      "Ceritakan kebutuhan taman, lokasi, dan perkiraan ukuran lahan Anda.",
  },
  {
    number: "02",
    title: "Konsultasi dan Survei",
    description:
      "Kami mempelajari kondisi lokasi dan memberikan saran yang sesuai.",
  },
  {
    number: "03",
    title: "Kesepakatan",
    description:
      "Desain, jenis pekerjaan, biaya, dan waktu pengerjaan disepakati bersama.",
  },
  {
    number: "04",
    title: "Pengerjaan",
    description:
      "Tim mulai mengerjakan taman sesuai hasil konsultasi dan kesepakatan.",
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
  const featuredServices = services.slice(0, 3);
  const featuredPortfolios = portfolios.slice(0, 6);

  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber
    }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <main id="konten-utama">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F8F7F4]">

        {/* Background */}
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

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4] via-[#F8F7F4]/95 to-[#F8F7F4]/40" />

        {/* Decorations */}
        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#D9E5D5]/40 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-[#EEF4EA] blur-3xl lg:h-[380px] lg:w-[380px]" />

        <div className="container-site relative z-10 -mt-7 mb-12">

          <div className="grid min-h-screen items-center gap-8 py-8 lg:grid-cols-2 lg:gap-10 lg:py-6">
{/* LEFT */}
<div className="order-2 relative flex min-h-[580px] flex-col justify-center lg:order-1">

  {/* Large Decorative Number */}
  <div className="pointer-events-none absolute -left-8 top-1/2 hidden -translate-y-1/2 select-none text-[220px] font-black leading-none tracking-[-0.12em] text-[#203321]/[0.028] xl:block">
    01
  </div>

  {/* MAIN TYPOGRAPHY */}
  <div className="relative">

    {/* Small intro */}
    <p className="-mt-7 mb-3 text-center text-[12px] font-medium uppercase tracking-[0.25em] text-[#7A8577] lg:text-left">
      We don't just design
    </p>


    {/* Main headline */}
    <h1 className="text-center lg:text-left">

      {/* BIG WORD */}
      <span className="block text-[64px] font-black leading-[0.82] tracking-[-0.07em] text-[#203321] sm:text-[80px] lg:text-[88px] xl:text-[104px]">
        Spaces.
      </span>


      {/* SECOND WORD */}
      <span className="relative mt-3 inline-block text-[58px] font-black leading-[0.85] tracking-[-0.065em] text-[#486447] sm:text-[72px] lg:text-[82px] xl:text-[96px]">

        We Shape

        <span className="absolute -bottom-2 right-0 h-[5px] w-20 rotate-[-2deg] rounded-full bg-[#C9D8C3]"></span>

      </span>


      {/* ITALIC STATEMENT */}
      <span className="mt-3 block text-[42px] font-medium leading-[0.95] tracking-[-0.045em] text-[#7A8577] sm:text-[52px] lg:text-[60px] xl:text-[68px]">

        around

        <span className="ml-2 font-serif italic text-[#203321]">
          you.
        </span>

      </span>

    </h1>

  </div>


  {/* Description */}
  <div className="relative mt-8 flex justify-center lg:justify-start">

    <p className="max-w-md text-center text-[15px] leading-7 text-gray-500 sm:text-base sm:leading-8 lg:text-left">

      Dari lahan kosong hingga ruang impian,
      kami menciptakan tempat yang

      <span className="font-semibold text-[#203321]">
        {" "}punya cerita.
      </span>

    </p>

  </div>


  {/* ACTION AREA */}
  <div className="relative mt-14 flex flex-col items-center gap-5 sm:flex-row lg:justify-start">

    {/* Primary CTA */}
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-4 overflow-hidden rounded-full bg-[#203321] py-2.5 pl-6 pr-2.5 !text-white shadow-[0_18px_45px_rgba(32,51,33,.18)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#2C5F31] hover:shadow-[0_24px_55px_rgba(32,51,33,.26)]"
    >

      <span className="text-sm font-semibold">
        Ceritakan Proyek Anda
      </span>

      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg text-[#203321] transition-transform duration-500 group-hover:translate-x-1">
        ↗
      </span>

    </a>


    {/* Portfolio */}
    <Link
      href="/portofolio"
      className="group flex items-center gap-2 text-sm font-bold text-[#203321]"
    >

      <span className="border-b border-[#203321]/30 pb-1 transition-colors group-hover:border-[#486447]">
        Explore our work
      </span>

      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>

    </Link>

  </div>

  {/* Editorial Footer */}
  <div className="pointer-events-none absolute bottom-32 left-0 hidden items-center gap-3 lg:flex">

    <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-[#AAB5A6]">
      Design with intention
    </span>

    <span className="h-px w-16 bg-[#D9E2D6]"></span>

  </div>

</div>

{/* RIGHT */}
<div className="order-1 relative mx-auto w-full max-w-[600px] lg:order-2">

  {/* Decorative Blur */}
  <div className="pointer-events-none absolute -right-4 -top-5 h-20 w-20 rounded-full bg-[#DCE8D8] blur-2xl sm:-right-6 sm:-top-6 sm:h-28 sm:w-28 lg:-right-8 lg:-top-8 lg:h-32 lg:w-32"></div>

  <div className="pointer-events-none absolute -bottom-5 -left-4 h-20 w-20 rounded-full bg-[#E8EEE4] blur-2xl sm:-bottom-8 sm:-left-6 sm:h-28 sm:w-28"></div>


  {/* Decorative Number */}
  <div className="pointer-events-none absolute -right-1 -top-7 z-20 hidden select-none text-[75px] font-black leading-none tracking-[-0.08em] text-[#203321]/[0.07] sm:block sm:text-[90px] lg:-right-2 lg:-top-9 lg:text-[105px]">
    01
  </div>


  {/* Image Wrapper */}
  <div className="relative mx-1 sm:mx-4 lg:mx-5 mt-2 lg:-mt-7">

    {/* Offset Border */}
    <div className="absolute -bottom-2.5 -left-2.5 h-full w-full rounded-[25px] border border-[#C9D8C3] sm:-bottom-3 sm:-left-3 sm:rounded-[30px] lg:-bottom-4 lg:-left-4 lg:rounded-[34px]"></div>


    {/* Image */}
    <div className="group relative overflow-hidden rounded-[24px] border-4 border-white bg-[#203321] shadow-[0_20px_55px_rgba(32,51,33,.18)] sm:rounded-[28px] sm:border-[5px] sm:shadow-[0_25px_65px_rgba(32,51,33,.19)] lg:rounded-[32px] lg:border-[6px] lg:shadow-[0_30px_80px_rgba(32,51,33,.20)]">

      <Image
        src="/images/taman.jpeg"
        alt="Taman Rumah Tropis"
        width={720}
        height={900}
        priority
        sizes="(max-width: 640px) 94vw, (max-width: 1024px) 85vw, 600px"
        className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[400px] md:h-[430px] lg:h-[470px] xl:h-[490px]"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#142116]/75 via-transparent to-[#203321]/5"></div>


      {/* Selected Work */}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#203321]/65 px-2.5 py-1.5 text-[7px] font-bold uppercase tracking-[0.2em] !text-white backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-[8px] lg:left-5 lg:top-5 lg:text-[9px]">

        <span className="h-1.5 w-1.5 rounded-full bg-[#C9D8C3]"></span>

        Taman Rumah Tropis

      </div>


      {/* Image Caption */}
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between sm:bottom-4 sm:left-4 sm:right-4 lg:bottom-5 lg:left-5 lg:right-5">

        <div>

          <p className="mb-0.5 text-[7px] font-semibold uppercase tracking-[0.2em] !text-white/60 sm:text-[8px] lg:text-[9px]">
            Landscape Project
          </p>

          <h3 className="text-base font-bold !text-white sm:text-lg lg:text-2xl">
            Ruang yang Bernapas
          </h3>

        </div>


        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-sm !text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:!text-[#203321] sm:h-10 sm:w-10 sm:text-base lg:h-11 lg:w-11 lg:text-xl">
          ↗
        </div>

      </div>

    </div>

  </div>


  {/* Floating Stats Card */}
  <div className="absolute -bottom-5 left-2 z-30 w-[calc(100%-16px)] sm:-bottom-6 sm:left-6 sm:w-[370px] lg:-bottom-7 lg:left-8 lg:w-[390px]">

    <div className="rounded-[20px] border border-white/80 bg-white/95 p-3.5 shadow-[0_18px_50px_rgba(32,51,33,.16)] backdrop-blur-xl sm:rounded-[23px] sm:p-4 lg:rounded-[26px] lg:p-5">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>

          <p className="text-[7px] font-bold uppercase tracking-[0.22em] text-[#8A9586] sm:text-[8px] lg:text-[9px]">
            Our Track Record
          </p>

          <h3 className="mt-0.5 text-sm font-black tracking-tight text-[#203321] sm:text-base lg:mt-1 lg:text-lg">
            Built With Purpose.
          </h3>

        </div>


        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF3EB] text-sm text-[#486447] sm:h-9 sm:w-9 sm:text-base lg:h-11 lg:w-11 lg:rounded-2xl lg:text-lg">
          ✦
        </div>

      </div>


      {/* Stats */}
      <div className="mt-3 grid grid-cols-3 border-t border-gray-100 pt-3 sm:mt-4 sm:pt-3.5 lg:mt-5 lg:pt-4">

        <div>

          <p className="text-xl font-black tracking-[-0.04em] text-[#203321] sm:text-2xl">
            20+
          </p>

          <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.12em] text-gray-400 sm:text-[8px] lg:text-[9px]">
            Projects
          </p>

        </div>


        <div className="border-x border-gray-100 pl-3 sm:pl-4">

          <p className="text-xl font-black tracking-[-0.04em] text-[#203321] sm:text-2xl">
            20+
          </p>

          <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.12em] text-gray-400 sm:text-[8px] lg:text-[9px]">
            Clients
          </p>

        </div>


        <div className="pl-3 sm:pl-4">

          <p className="text-xl font-black tracking-[-0.04em] text-[#203321] sm:text-2xl">
            5+
          </p>

          <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.12em] text-gray-400 sm:text-[8px] lg:text-[9px]">
            Cities
          </p>

        </div>

      </div>

    </div>

  </div>


  {/* Floating City Badge */}
  <div className="absolute right-0 top-[42%] z-30 hidden sm:block lg:-right-2">

    <div className="flex h-14 w-14 rotate-6 items-center justify-center rounded-full border border-white bg-[#203321] text-center shadow-[0_12px_35px_rgba(32,51,33,.20)] sm:h-16 sm:w-16 lg:h-20 lg:w-20">

      <div>

        <p className="text-sm font-black leading-none !text-white sm:text-base lg:text-lg">
          5+
        </p>

        <p className="mt-0.5 text-[6px] font-bold uppercase tracking-[0.12em] !text-white/60 sm:text-[7px]">
          Cities
        </p>

      </div>

    </div>

  </div>

</div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center">

          <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-500">
            Scroll Down
          </span>

          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-[#203321]">

            <div className="mt-2 h-2.5 w-1 animate-bounce rounded-full bg-[#203321]"></div>

          </div>

        </div>

      </section>

{/* ====================== ALUR PROYEK ====================== */}

<section className="bg-white py-12 lg:py-14">
  <div className="container-site">

    {/* Heading */}
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex rounded-full bg-[#EEF3EC] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#203321]">
        Project Workflow
      </span>

      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#203321] sm:text-4xl lg:text-[42px]">
        Alur Pengerjaan Proyek
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 lg:text-[15px]">
        Proses kerja yang terstruktur dari konsultasi hingga proyek selesai,
        agar setiap tahap berjalan jelas dan transparan.
      </p>
    </div>

    {/* Workflow */}
    <div className="relative mt-10 lg:mt-12">

      {/* Desktop connecting line */}
      <div className="absolute left-[8%] right-[8%] top-[43px] hidden h-px bg-[#DDE4DA] xl:block" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6 xl:gap-0">

        {projectFlow.map((item, index) => (

          <div
            key={item.number}
            className="group relative flex items-start xl:block xl:px-3"
          >

            {/* Mobile / Tablet Arrow */}
            {index > 0 && (
              <div className="absolute -top-5 left-1/2 hidden -translate-x-1/2 text-xl text-[#A8B5A5] md:block xl:hidden">
                ↓
              </div>
            )}

            {/* Number + Icon */}
            <div className="relative z-10 flex shrink-0 flex-col items-center">

              <div
                className="
                  flex h-[68px] w-[68px] items-center justify-center
                  rounded-[22px]
                  border border-[#DDE5D9]
                  bg-white
                  text-2xl text-[#203321]
                  shadow-[0_8px_25px_rgba(32,51,33,0.08)]
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:border-[#203321]
                  group-hover:bg-[#203321]
                  group-hover:text-white
                  group-hover:shadow-[0_12px_30px_rgba(32,51,33,0.18)]
                "
              >
                {item.icon}
              </div>

              {/* Number */}
              <span className="mt-2 text-[10px] font-black tracking-[0.2em] text-[#A2AEA0]">
                STEP {item.number}
              </span>

            </div>

            {/* Content */}
            <div className="ml-5 pt-1 text-left xl:ml-0 xl:pt-5 xl:text-center">

              <h3 className="text-base font-bold text-[#203321] lg:text-[17px]">
                {item.title}
              </h3>

              <p className="mt-1.5 text-[13px] leading-5 text-gray-500 xl:mx-auto xl:max-w-[155px]">
                {item.description}
              </p>

            </div>

            {/* Desktop Arrow */}
            {index < projectFlow.length - 1 && (
              <div className="absolute right-[-5px] top-[31px] z-20 hidden xl:block">
                <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#DDE4DA] bg-white text-sm text-[#6F806E] transition-all duration-300 group-hover:border-[#203321] group-hover:bg-[#203321] group-hover:text-white">
                  →
                </div>
              </div>
            )}

          </div>

        ))}

      </div>
    </div>

    {/* Bottom mini indicator */}
    <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9AA699]">
      <span className="h-px w-8 bg-[#DDE4DA]" />
      From Idea to Completion
      <span className="h-px w-8 bg-[#DDE4DA]" />
    </div>

  </div>
</section>


{/* ====================== SOLUSI PROFESIONAL ====================== */}
<section className="bg-[#F8F7F4] py-16 lg:py-20">

  <div className="container-site">

    {/* Heading */}
    <div className="mx-auto mb-12 max-w-3xl text-center">

      <span className="inline-flex rounded-full bg-[#e0e6dc] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#203321] sm:px-5 sm:text-sm">
        Layanan Kami
      </span>

      <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#203321] sm:text-4xl lg:text-5xl">
        Solusi Profesional
        <br />
        untuk Setiap Kebutuhan Proyek
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 lg:text-lg">
        SudutXora menghadirkan layanan terintegrasi mulai dari
        perencanaan, pembangunan, hingga perawatan untuk
        mewujudkan ruang yang nyaman, fungsional, dan memiliki
        nilai estetika tinggi.
      </p>

    </div>

    {/* Cards */}
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

      {professionalSolutions.map((item) => {

        const Icon = item.icon;

        return (

          <article
            key={item.title}
            className="
              group
              overflow-hidden
              rounded-[26px]
              border
              border-[#E7ECE4]
              bg-white
              p-5
              transition-all
              duration-500
              hover:-translate-y-2
              hover:border-[#203321]
              hover:bg-[#203321]
              hover:shadow-[0_20px_40px_rgba(32,51,33,.15)]
            "
          >

            {/* Header */}
            <div className="flex items-center justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#203321] shadow-md transition duration-300 group-hover:scale-105">

                <Icon size={22} />

              </div>

              <span className="text-3xl font-black text-[#DDE5D8] transition duration-300 group-hover:text-[#5B775F]">
                {item.number}
              </span>

            </div>

            {/* Title */}
            <h3 className="mt-4 text-lg font-bold text-[#203321] transition duration-300 group-hover:text-white">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-sm leading-6 text-gray-600 transition duration-300 group-hover:text-gray-200">
              {item.description}
            </p>

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between">

              <div className="h-[2px] w-10 rounded-full bg-[#203321] transition-all duration-300 group-hover:w-16 group-hover:bg-white"></div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#203321] transition duration-300 group-hover:text-white">
                Pelajari →
              </span>

            </div>

          </article>

        );

      })}

    </div>

  </div>

</section>

{/* ======================= TENTANG KAMI ======================= */}

<section className="relative overflow-hidden bg-white py-24 lg:py-32">

  {/* Background Decoration */}
  <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#EEF4EA] blur-[130px]" />

  <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#EEF4EA] blur-[140px]" />

  <div className="container-site relative z-10">

    {/* Heading */}

    <div className="mx-auto max-w-4xl text-center">

      <span className="inline-flex rounded-full bg-[#EEF4EA] px-5 py-2 text-sm font-semibold text-[#203321]">

        Tentang SudutXora

      </span>

      <h2 className="mt-6 text-4xl font-black leading-tight text-[#203321] sm:text-5xl lg:text-6xl">

        Menciptakan Ruang yang
        <br />
        Bernilai, Nyaman,
        <br />
        dan Berkelanjutan

      </h2>

      <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-600">

        SudutXora hadir sebagai perusahaan yang bergerak di bidang
        <span className="font-semibold text-[#203321]">
          {" "}
          Architecture,
          Landscape,
          Interior,
          Urban Planning,
          Construction,
          Supplier,
        </span>{" "}
        serta{" "}
        <span className="font-semibold text-[#203321]">
          Maintenance.
        </span>

        Kami percaya bahwa setiap ruang memiliki karakter yang berbeda,
        sehingga setiap proyek dirancang secara khusus berdasarkan kebutuhan,
        fungsi, estetika, serta kenyamanan bagi setiap klien.

      </p>

    </div>

    {/* Value */}

    <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-4">

      {/* Item */}

      <div className="rounded-[28px] border border-[#E7ECE4] bg-[#F8F7F4] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white">

          🌿

        </div>

        <h3 className="text-xl font-bold text-[#203321]">

          Berorientasi Kualitas

        </h3>

        <p className="mt-3 leading-7 text-gray-600">

          Seluruh pekerjaan dilakukan dengan standar kualitas tinggi
          untuk menghasilkan ruang yang fungsional dan estetis.

        </p>

      </div>

      {/* Item */}

      <div className="rounded-[28px] border border-[#E7ECE4] bg-[#F8F7F4] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white">

          🤝

        </div>

        <h3 className="text-xl font-bold text-[#203321]">

          Kolaboratif

        </h3>

        <p className="mt-3 leading-7 text-gray-600">

          Kami bekerja bersama klien dalam setiap tahapan proyek agar
          hasil akhir sesuai dengan harapan dan kebutuhan.

        </p>

      </div>

      {/* Item */}

      <div className="rounded-[28px] border border-[#E7ECE4] bg-[#F8F7F4] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white">

          📐

        </div>

        <h3 className="text-xl font-bold text-[#203321]">

          Desain Inovatif

        </h3>

        <p className="mt-3 leading-7 text-gray-600">

          Menghasilkan desain yang modern, efisien, dan memiliki nilai
          estetika sesuai karakter setiap proyek.

        </p>

      </div>

      {/* Item */}

      <div className="rounded-[28px] border border-[#E7ECE4] bg-[#F8F7F4] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white">

          ⭐

        </div>

        <h3 className="text-xl font-bold text-[#203321]">

          Pelayanan Profesional

        </h3>

        <p className="mt-3 leading-7 text-gray-600">

          Memberikan pelayanan yang komunikatif, transparan,
          tepat waktu, dan dapat dipercaya.

        </p>

      </div>

    </div>
    
{/* ================= FOUNDER & CORE TEAM ================= */}

<div className="mt-24">

  <div className="mx-auto max-w-3xl text-center">

    <span className="inline-flex rounded-full bg-[#EEF4EA] px-5 py-2 text-sm font-semibold text-[#203321]">
      Founder & Core Team
    </span>

    <h3 className="mt-5 text-3xl font-black text-[#203321] lg:text-4xl">
      Orang-Orang di Balik SudutXora
    </h3>

    <p className="mt-5 text-lg leading-8 text-gray-600">
      Tim profesional yang berkomitmen menghadirkan desain,
      kualitas, dan pelayanan terbaik pada setiap proyek.
    </p>

  </div>

  <div className="mt-14 grid gap-8 md:grid-cols-3">

    {/* Founder */}

    <article className="text-center">

      <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-[6px] border-[#EEF4EA] shadow-lg">

        <Image
          src="/images/team/founder-1.jpg"
          alt="Founder"
          width={220}
          height={220}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />

      </div>

      <h4 className="mt-6 text-xl font-bold text-[#203321]">
        Nama Founder
      </h4>

      <p className="mt-1 text-[#5B625B]">
        Founder & CEO
      </p>

    </article>

    {/* Co Founder */}

    <article className="text-center">

      <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-[6px] border-[#EEF4EA] shadow-lg">

        <Image
          src="/images/team/founder-2.jpg"
          alt="Co Founder"
          width={220}
          height={220}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />

      </div>

      <h4 className="mt-6 text-xl font-bold text-[#203321]">
        Nama Co-Founder
      </h4>

      <p className="mt-1 text-[#5B625B]">
        Co-Founder
      </p>

    </article>

    {/* Architect */}

    <article className="text-center">

      <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-[6px] border-[#EEF4EA] shadow-lg">

        <Image
          src="/images/team/founder-3.jpg"
          alt="Landscape Architect"
          width={220}
          height={220}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />

      </div>

      <h4 className="mt-6 text-xl font-bold text-[#203321]">
        Nama Architect
      </h4>

      <p className="mt-1 text-[#5B625B]">
        Landscape Architect
      </p>

    </article>

  </div>

</div>

    {/* ================= CTA ================= */}

    <div className="mt-20 text-center">

      <h3 className="text-3xl font-black text-[#203321] lg:text-4xl">

        Mari Wujudkan Ruang Impian Anda Bersama SudutXora

      </h3>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">

        Tim kami siap membantu mulai dari tahap konsultasi,
        perencanaan, desain, hingga proses pembangunan dan
        perawatan dengan pelayanan yang profesional.

      </p>

      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="
            rounded-2xl
            bg-[#203321]
            px-8
            py-4
            font-semibold
            !text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#2F4731]
          "
        >
          Konsultasi Sekarang
        </a>

        <Link
          href="/tentang"
          className="
            rounded-2xl
            border-2
            border-[#203321]
            px-8
            py-4
            font-semibold
            text-[#203321]
            transition-all
            duration-300
            hover:bg-[#203321]
            hover:!text-white
          "
        >
          Pelajari Lebih Lanjut
        </Link>

      </div>

    </div>

  </div>

</section>

<InteractiveMaps />

      {/* PORTOFOLIO */}
      <section className="section-padding bg-green-950">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-3 text-base font-extrabold uppercase tracking-wider text-green-300">
                Portofolio
              </p>

              <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Contoh taman yang telah kami kerjakan
              </h2>

              <p className="mt-5 text-xl leading-9 text-green-100">
                Lihat beberapa contoh hasil pekerjaan untuk membantu Anda
                menentukan konsep taman.
              </p>
            </div>

            <Link
              href="/portofolio"
              className="inline-flex min-h-14 items-center text-lg font-extrabold text-white hover:text-yellow-300"
            >
              Lihat semua portofolio →
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPortfolios.map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">Testimoni pelanggan</p>

            <h2 className="section-title">
              Pengalaman pelanggan menggunakan layanan kami
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <article
                key={testimonial.id}
                className="rounded-3xl border border-gray-200 bg-gray-50 p-8"
              >
                <p
                  className="text-2xl tracking-wider text-yellow-500"
                  aria-label="Nilai lima dari lima"
                >
                  ★★★★★
                </p>

                <blockquote className="mt-5 text-lg leading-8 text-gray-700">
                  "{testimonial.message}"
                </blockquote>

                <div className="mt-7 border-t border-gray-200 pt-5">
                  <p className="text-xl font-extrabold text-gray-950">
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
      </section>

      {/* CTA */}
      <section className="bg-green-700 py-16 sm:py-20">
        <div className="container-site text-center">
          <h2 className="mx-auto max-w-4xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Siap membuat taman rumah menjadi lebih nyaman?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-green-50">
            Hubungi kami untuk berkonsultasi. Sampaikan kebutuhan Anda dan kami
            akan membantu menjelaskan pilihan layanan yang sesuai.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex min-h-16 items-center justify-center rounded-2xl bg-yellow-400 px-9 py-4 text-xl font-extrabold text-green-950 transition hover:bg-yellow-300"
          >
            Hubungi kami sekarang
          </a>
        </div>
      </section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />
    </main>
  );
}
