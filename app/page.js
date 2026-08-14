import Image from "next/image";
import Link from "next/link";

import ServiceCard from "../src/components/ServiceCard";
import PortfolioCard from "../src/components/PortfolioCard";
import WhatsAppButton from "../src/components/WhatsAppButton";

import { siteConfig } from "../src/data/site";
import { services } from "../src/data/services";
import { portfolios } from "../src/data/portfolios";
import { testimonials } from "../src/data/testimonials";
import {
  PiTreeEvergreen,
  PiBlueprint,
  PiBuildings,
  PiPaintBrush,
  PiPlant,
  PiWrench,
} from "react-icons/pi";
import InteractiveMaps from "../src/components/InteractiveMaps";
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
            <div className="order-2 lg:order-1">

              <h1 className="mt5 text-4xl font-black leading-[1.05] text-[#203321] sm:text-5xl lg:text-6xl xl:text-7xl text-center sm:text-left">

                Mewujudkan
                <br />

                <span className="text-[#486447] text-5xl lg:text-6xl xl:text-7xl">
                  Ruang Hijau
                </span>

                <br />

                Berkualitas

              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 lg:text-lg">

                SudutXora menghadirkan solusi profesional dalam bidang
                <strong className="text-[#203321]">
                  {" "}
                  Landscape,
                  Architecture,
                  Interior,
                  Urban Planning,
                  Construction,
                  Supplier
                </strong>
                , serta layanan perawatan taman yang dirancang sesuai kebutuhan
                dengan mengutamakan kualitas, estetika, dan keberlanjutan.

              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
              rounded-2xl
              bg-[#203321]
              px-8
              py-4
              text-center
              font-semibold
              !text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-[#2c5f31]
            "
                > 
                  Konsultasi Sekarang
                </a>

                <Link
                  href="/portofolio"
                  className="
              rounded-2xl
              border-2
              border-[#203321]
              px-8
              py-4
              text-center
              font-semibold
              text-[#203321]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-[#203321]
              hover:!text-white
            "
                >
                  Lihat Portofolio
                </Link>

              </div>

            </div>

            {/* RIGHT */}
            <div className="order-1 relative mx-auto w-full max-w-xl lg:order-2">

              {/* Blur */}
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#DCE8D8] blur-2xl"></div>

              {/* Image */}
              <div className="relative overflow-hidden rounded-[32px] border-8 border-white shadow-[0_25px_70px_rgba(0,0,0,.15)]">

                <Image
                  src="/images/hero-taman-samping.jpg"
                  alt="Hasil proyek SudutXora"
                  width={720}
                  height={900}
                  priority
                  className="
              h-[320px]
              w-full
              object-cover
              sm:h-[420px]
              lg:h-[500px]
              xl:h-[540px]
            "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#203321]/30 via-transparent to-transparent"></div>

              </div>


              {/* Achievement Card */}
              <div className="absolute bottom-4 left-5 right-5 rounded-3xl bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,.15)] backdrop-blur">

                <div className="flex items-center justify-between border-b border-gray-200 pb-4">

                  <div>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-500">
                      Pencapaian
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#203321] lg:text-2xl">
                      Dipercaya Berbagai Klien
                    </h3>

                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white">
                    🏆
                  </div>

                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">

                  <div className="text-center">

                    <h4 className="text-2xl font-black text-[#203321] lg:text-3xl">
                      250+
                    </h4>

                    <p className="mt-1 text-xs text-gray-500 lg:text-sm">
                      Project
                    </p>

                  </div>

                  <div className="border-x border-gray-200 text-center">

                    <h4 className="text-2xl font-black text-[#203321] lg:text-3xl">
                      250+
                    </h4>

                    <p className="mt-1 text-xs text-gray-500 lg:text-sm">
                      Client
                    </p>

                  </div>

                  <div className="text-center">

                    <h4 className="text-2xl font-black text-[#203321] lg:text-3xl">
                      15+
                    </h4>

                    <p className="mt-1 text-xs text-gray-500 lg:text-sm">
                      Kota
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
      <section className="bg-white py-16 lg:py-20">

        <div className="container-site">

          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-block rounded-full bg-[#EEF3EC] px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#203321] sm:px-5 sm:text-sm">
              Project Workflow
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#203321] sm:text-4xl lg:text-5xl">
              Alur Pengerjaan Proyek
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 lg:text-lg">
              Setiap proyek dikerjakan melalui tahapan yang jelas, mulai dari
              konsultasi hingga serah terima. Proses yang terstruktur memastikan
              pekerjaan berjalan transparan, tepat waktu, dan sesuai harapan Anda.
            </p>

          </div>

          {/* Flow */}
          <div className="relative mt-14 lg:mt-16">

            {/* Garis */}
            <div className="absolute left-0 right-0 top-12 hidden h-[2px] bg-[#E4E8E1] xl:block"></div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {projectFlow.map((item) => (

                <article
                  key={item.number}
                  className="
              group
              relative
              rounded-3xl
              border
              border-[#E5E8E4]
              bg-[#FAFAF8]
              p-6
              transition-all
              duration-500
              hover:-translate-y-2
              hover:border-[#203321]
              hover:bg-[#203321]
              hover:shadow-2xl
            "
                >

                  {/* Header */}
                  <div className="flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#203321] text-2xl text-white transition duration-300 group-hover:bg-white group-hover:text-[#203321]">
                      {item.icon}
                    </div>

                    <span className="text-5xl font-black text-[#E8ECE7] transition duration-300 group-hover:text-[#5F7C63]">
                      {item.number}
                    </span>

                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-xl font-bold text-[#203321] transition duration-300 group-hover:text-white">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[15px] leading-7 text-gray-600 transition duration-300 group-hover:text-gray-200">
                    {item.description}
                  </p>

                  {/* Line */}
                  <div className="mt-6 h-[2px] w-12 rounded-full bg-[#203321] transition-all duration-300 group-hover:w-20 group-hover:bg-white"></div>

                </article>

              ))}

            </div>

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
