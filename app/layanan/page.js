"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import WhatsAppButton from "@/components/WhatsAppButton";
import ArchitectureCard from "./ArchitectureCard";
import LandscapeCard from "./LandscapeCard";
import UrbanPlanningCard from "./UrbanPlanningCard";
import ConstructionCard from "./ConstructionCard";
import SupplierCard from "./SupplierCard";
import MaintenanceCard from "./MaintenanceCard";

import { siteConfig } from "@/data/site";

const serviceCategories = [
  {
    id: "architecture",
    number: "01",
    icon: "⌂",
    title: "Architecture",
    description: "Desain dan perencanaan bangunan.",
  },
  {
    id: "landscape",
    number: "02",
    icon: "🌿",
    title: "Landscape",
    description: "Desain taman dan ruang luar.",
  },
  {
    id: "urban",
    number: "03",
    icon: "🏙️",
    title: "Urban Planning",
    description: "Perencanaan dan pengembangan kawasan.",
  },
  {
    id: "construction",
    number: "04",
    icon: "🏗️",
    title: "Construction",
    description: "Pelaksanaan pembangunan proyek.",
  },
  {
    id: "supplier",
    number: "05",
    icon: "📦",
    title: "Supplier",
    description: "Pengadaan material dan vegetasi.",
  },
  {
    id: "maintenance",
    number: "06",
    icon: "🌱",
    title: "Maintenance",
    description: "Pemeliharaan taman dan landscape.",
  },
];

function ServicesContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    const serviceMap = {
      landscape: "landscape",
      architecture: "architecture",
      "urban-planning": "urban",
      construction: "construction",
      "plant-supplier": "supplier",
      maintenance: "maintenance",
    };

    setActiveService(serviceMap[serviceParam] ?? null);
  }, [serviceParam]);

  const toggleService = (service) => {
    setActiveService((current) =>
      current === service ? null : service
    );
  };

  const handleSelectService = (service) => {
    setActiveService(service);

    requestAnimationFrame(() => {
      document.getElementById(`service-${service}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  };

  return (
    <main id="konten-utama" className="overflow-hidden">

      {/* HERO */}
      <section className="relative overflow-hidden bg-green-950">

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-green-800/40" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-green-800/40" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-green-900/40 blur-3xl" />

        <div className="container-site relative py-12 sm:py-16 md:py-20 lg:py-24">

          <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">

            {/* HERO TEXT */}
            <div className="min-w-0">

              <div className="inline-flex items-center gap-2 rounded-full border border-green-700/70 bg-green-900/50 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-green-200 sm:text-xs">
                  Our Services
                </span>
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:mt-6 lg:text-5xl xl:text-6xl">
                Merancang Ruang,
                <span className="block text-green-300">
                  Mewujudkan Masa Depan.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-green-100/90 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
                Dari ide dan perencanaan hingga pembangunan serta
                pemeliharaan. Kami menghadirkan solusi arsitektur,
                landscape, dan pengembangan kawasan yang dirancang
                sesuai kebutuhan setiap proyek.
              </p>

              {/* BUTTON */}
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">

                <a
                  href="#pilihan-layanan"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-extrabold text-green-950 transition hover:bg-yellow-300 min-[420px]:w-auto sm:px-6"
                >
                  Jelajahi Layanan
                  <span className="ml-2">↓</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-green-600 px-5 py-3 text-sm font-bold !text-white transition hover:bg-green-900 min-[420px]:w-auto sm:px-6"
                >
                  Diskusikan Proyek Anda
                  <span className="ml-2">↗</span>
                </a>

              </div>

              {/* HERO HIGHLIGHTS */}
              <div className="mt-8 grid max-w-xl grid-cols-3 gap-2 border-t border-green-800 pt-5 sm:mt-10 sm:gap-4 sm:pt-6">

                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    06
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-green-200 sm:text-sm sm:leading-5">
                    Kategori layanan
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    01
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-green-200 sm:text-sm sm:leading-5">
                    Solusi terpadu
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    360°
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-green-200 sm:text-sm sm:leading-5">
                    Pendekatan proyek
                  </p>
                </div>

              </div>

            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto mt-2 w-full max-w-md lg:mt-0 lg:max-w-none">

              <div className="relative overflow-hidden rounded-2xl border border-green-700/60 bg-gradient-to-br from-green-800 to-green-950 p-4 sm:rounded-3xl sm:p-6 lg:p-7">

                {/* DECORATIVE GRID */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                <div className="relative">

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-green-200 sm:text-xs">
                      Design Approach
                    </span>
                    <span className="text-[10px] text-green-300 sm:text-xs">
                      01 — 06
                    </span>
                  </div>

                  {/* ARCHITECTURE ILLUSTRATION */}
                  <div className="relative mt-6 flex h-44 items-end justify-center gap-2 overflow-hidden min-[420px]:h-52 sm:mt-8 sm:h-64">

                    <div className="absolute bottom-0 h-px w-full bg-green-500/50" />

                    <div className="relative h-24 w-12 rounded-t-lg border border-green-400/50 bg-green-700/50 sm:h-28 sm:w-16">
                      <div className="grid h-full grid-cols-2 gap-1.5 p-2 sm:gap-2">
                        <span className="bg-green-300/40" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/40" />
                      </div>
                    </div>

                    <div className="relative h-36 w-20 rounded-t-lg border border-green-300/60 bg-green-600/40 sm:h-44 sm:w-24">
                      <div className="absolute -top-5 left-1/2 h-5 w-16 -translate-x-1/2 border border-green-300/50 bg-green-700/70 sm:w-20" />

                      <div className="grid h-full grid-cols-2 gap-1.5 p-2 sm:gap-2 sm:p-3">
                        <span className="bg-green-200/40" />
                        <span className="bg-green-200/20" />
                        <span className="bg-green-200/20" />
                        <span className="bg-green-200/40" />
                        <span className="bg-green-200/30" />
                        <span className="bg-green-200/20" />
                      </div>
                    </div>

                    <div className="relative h-28 w-12 rounded-t-lg border border-green-400/50 bg-green-700/50 sm:h-32 sm:w-16">
                      <div className="grid h-full grid-cols-2 gap-1.5 p-2 sm:gap-2">
                        <span className="bg-green-300/30" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/40" />
                      </div>
                    </div>

                    {/* LANDSCAPE */}
                    <div className="relative flex h-10 w-9 items-end justify-center sm:h-12 sm:w-12">
                      <span className="absolute bottom-3 h-7 w-7 rounded-full bg-green-400/60 sm:h-9 sm:w-9" />
                      <span className="relative h-4 w-1 bg-yellow-700 sm:h-5" />
                    </div>

                    <div className="relative flex h-14 w-9 items-end justify-center sm:h-16 sm:w-12">
                      <span className="absolute bottom-3 h-9 w-9 rounded-full bg-green-300/50 sm:h-12 sm:w-12" />
                      <span className="relative h-4 w-1 bg-yellow-700 sm:h-5" />
                    </div>

                  </div>

                  <div className="mt-6 border-t border-green-700 pt-4 sm:mt-7 sm:pt-5">

                    <p className="text-base font-extrabold text-white sm:text-lg sm:text-xl">
                      Ideas into Spaces.
                    </p>

                    <p className="mt-1 text-xs leading-5 text-green-200 sm:text-sm sm:leading-6">
                      Thoughtful planning. Meaningful design.
                      Quality execution.
                    </p>

                  </div>

                </div>

              </div>

              {/* FLOATING LABEL */}
              {/* <div className="absolute -bottom-14 left-1/2 sm:-bottom-3 sm:left-10 -translate-x-1/2 rounded-xl border border-green-200/20 bg-white p-3 shadow-xl sm:-bottom-4 sm:p-4">

                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500 sm:text-xs">
                  Integrated Solutions
                </p>

                <p className="mt-1 text-xs font-extrabold text-green-950 sm:text-sm">
                  Plan · Design · Build
                </p>

              </div> */}

            </div>

          </div>
        </div>
      </section>

      {/* SERVICE INTRODUCTION */}
      <section
        id="pilihan-layanan"
        className="scroll-mt-20 bg-[#F7F9F7] py-10 sm:py-14 md:py-16 lg:py-20"
      >

        <div className="container-site">

          <div className="mb-7 flex flex-col gap-3 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">

            <div className="max-w-2xl">

              <p className="text-[10px] font-extrabold uppercase tracking-widest text-green-700 sm:text-xs">
                What We Do
              </p>

              <h2 className="mt-2 text-2xl font-extrabold leading-tight text-green-950 sm:text-3xl lg:text-4xl">
                Solusi untuk Setiap Kebutuhan Proyek
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                Kami menyediakan berbagai layanan yang saling
                terintegrasi untuk membantu mewujudkan proyek
                dari tahap perencanaan hingga pengelolaan.
              </p>

            </div>

            <p className="text-xs font-semibold text-gray-500 sm:text-sm">
              Pilih layanan untuk melihat detailnya ↓
            </p>

          </div>

          {/* QUICK SERVICE NAVIGATION */}
          <div className="mb-7 grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 sm:gap-3 lg:grid-cols-3 xl:grid-cols-6">

            {serviceCategories.map((service) => {

              const isActive = activeService === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(service.id)}
                  aria-pressed={isActive}
                  className={`group min-w-0 rounded-xl border p-3 text-left transition duration-200 sm:rounded-2xl sm:p-4 ${
                    isActive
                      ? "border-green-800 bg-green-900 text-white shadow-md"
                      : "border-gray-200 bg-white text-green-950 hover:border-green-700 hover:shadow-sm"
                  }`}
                >

                  <div className="flex items-center justify-between gap-2">

                    <span
                      className={`text-[10px] font-extrabold sm:text-xs ${
                        isActive ? "text-green-200" : "text-green-700"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span className="text-base sm:text-xl">
                      {service.icon}
                    </span>

                  </div>

                  <h3 className="mt-2 text-xs font-extrabold leading-snug sm:mt-3 sm:text-sm">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-1 text-[10px] leading-4 sm:text-xs sm:leading-5 ${
                      isActive ? "text-green-100" : "text-gray-500"
                    }`}
                  >
                    {service.description}
                  </p>

                </button>
              );

            })}

          </div>

          {/* MAIN SERVICE LIST */}
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">

            <h3 className="text-base font-extrabold text-green-950 sm:text-lg sm:text-xl">
              Semua Layanan
            </h3>

            <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-[10px] font-bold text-green-900 sm:text-xs">
              6 Kategori
            </span>

          </div>

          <div className="space-y-3 sm:space-y-4">

            <div id="service-architecture" className="scroll-mt-24">
              <ArchitectureCard
                open={activeService === "architecture"}
                onToggle={() => toggleService("architecture")}
              />
            </div>

            <div id="service-landscape" className="scroll-mt-24">
              <LandscapeCard
                open={activeService === "landscape"}
                onToggle={() => toggleService("landscape")}
              />
            </div>

            <div id="service-urban" className="scroll-mt-24">
              <UrbanPlanningCard
                open={activeService === "urban"}
                onToggle={() => toggleService("urban")}
              />
            </div>

            <div id="service-construction" className="scroll-mt-24">
              <ConstructionCard
                open={activeService === "construction"}
                onToggle={() => toggleService("construction")}
              />
            </div>

            <div id="service-supplier" className="scroll-mt-24">
              <SupplierCard
                open={activeService === "supplier"}
                onToggle={() => toggleService("supplier")}
              />
            </div>

            <div id="service-maintenance" className="scroll-mt-24">
              <MaintenanceCard
                open={activeService === "maintenance"}
                onToggle={() => toggleService("maintenance")}
              />
            </div>

          </div>

        </div>

      </section>

{/* WORKFLOW SECTION */}
<section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-24">

  <div className="container-site">

    {/* SECTION HEADER */}
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">

      <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-green-800 sm:text-xs">
          Our Process
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-green-950 sm:text-3xl lg:text-4xl">
        Dari Ide Menjadi Kenyataan
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
        Setiap proyek memiliki proses yang terarah. Kami
        mendampingi setiap tahap untuk memastikan kebutuhan,
        perencanaan, dan hasil akhir berjalan selaras.
      </p>

    </div>

    {/* WORKFLOW STEPS */}
    <div className="relative">

      {/* CONNECTING LINE DESKTOP */}
      <div className="absolute left-[12.5%] right-[12.5%] top-9 hidden h-px bg-green-200 lg:block" />

      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-5">

        {[
          {
            number: "01",
            icon: "💬",
            title: "Konsultasi",
            description:
              "Memahami kebutuhan, tujuan, anggaran, dan gambaran awal proyek untuk menentukan arah solusi yang tepat.",
            detail: "Diskusi kebutuhan proyek",
          },
          {
            number: "02",
            icon: "📐",
            title: "Perencanaan",
            description:
              "Mengembangkan konsep, desain, strategi, dan perencanaan teknis berdasarkan karakter serta kebutuhan proyek.",
            detail: "Konsep dan desain proyek",
          },
          {
            number: "03",
            icon: "🏗️",
            title: "Pelaksanaan",
            description:
              "Merealisasikan perencanaan melalui proses pengerjaan yang terarah dengan memperhatikan kualitas dan detail.",
            detail: "Implementasi dan pengerjaan",
          },
          {
            number: "04",
            icon: "🌿",
            title: "Pemeliharaan",
            description:
              "Menjaga fungsi, kualitas, dan keberlanjutan hasil proyek melalui pemeliharaan sesuai kebutuhan.",
            detail: "Perawatan dan evaluasi",
          },
        ].map((step) => (

          <div
            key={step.number}
            className="group relative rounded-2xl border border-gray-200 bg-[#F8FAF8] p-5 transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:bg-white hover:shadow-lg sm:p-6"
          >

            {/* NUMBER AND ICON */}
            <div className="relative z-10 flex items-center justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-green-200 bg-white text-xl shadow-sm transition duration-300 group-hover:border-green-700 group-hover:bg-green-900 sm:h-14 sm:w-14">
                <span className="transition duration-300 group-hover:scale-110 group-hover:grayscale-0">
                  {step.icon}
                </span>
              </div>

              <span className="text-3xl font-extrabold tracking-tight text-green-100 transition duration-300 group-hover:text-green-200 sm:text-4xl">
                {step.number}
              </span>

            </div>

            {/* CONTENT */}
            <div className="mt-6">

              <h3 className="text-lg font-extrabold text-green-950 sm:text-xl">
                {step.title}
              </h3>

              <p className="mt-3 text-xs leading-6 text-gray-600 sm:text-sm sm:leading-7">
                {step.description}
              </p>

            </div>

            {/* DETAIL */}
            <div className="mt-5 border-t border-gray-200 pt-4">

              <div className="flex items-center gap-2">

                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-[10px] font-bold text-green-800">
                  ✓
                </span>

                <span className="text-[10px] font-bold text-green-800 sm:text-xs">
                  {step.detail}
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

    {/* BOTTOM INFORMATION */}
    <div className="mt-8 flex flex-col items-center justify-center gap-2 rounded-2xl border border-green-100 bg-green-50/70 px-5 py-5 text-center sm:mt-10 sm:flex-row sm:gap-3 sm:py-4">

      <span className="text-lg">✦</span>

      <p className="text-xs leading-6 text-green-900 sm:text-sm">
        <span className="font-extrabold">
          Pendekatan terintegrasi.
        </span>{" "}
        Setiap tahapan disesuaikan dengan kebutuhan dan karakter proyek Anda.
      </p>

    </div>

  </div>

</section>


{/* FINAL CTA */}
<section className="bg-[#F7F9F7] px-0 py-12 sm:py-16 lg:py-20">

  <div className="container-site">

    <div className="relative isolate overflow-hidden rounded-3xl bg-green-950 px-5 py-10 shadow-xl sm:px-8 sm:py-12 md:px-10 lg:px-14 lg:py-16">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border border-green-700/40" />

      <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full border border-green-700/40" />

      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-green-800/40 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative grid items-center gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">

        {/* LEFT CONTENT */}
        <div>

          {/* LABEL */}
          <div className="inline-flex items-center gap-2 rounded-full border border-green-700 bg-green-900/70 px-3 py-1.5">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

            <span className="text-[10px] font-extrabold uppercase tracking-widest text-green-200 sm:text-xs">
              Let's Work Together
            </span>

          </div>

          {/* HEADLINE */}
          <h2 className="mt-5 max-w-2xl text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Punya Rencana Membangun atau Mengembangkan Proyek?
            <span className="mt-2 block text-green-300">
              Mari Wujudkan Bersama.
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-5 max-w-xl text-sm leading-7 text-green-100/90 sm:text-base sm:leading-8">
            Setiap proyek dimulai dari sebuah ide. Ceritakan
            kebutuhan dan rencana Anda kepada kami untuk
            menemukan solusi arsitektur, landscape, dan
            pengembangan kawasan yang tepat.
          </p>

          {/* BENEFITS */}
          <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">

            {[
              "Diskusi kebutuhan proyek",
              "Solusi sesuai kebutuhan",
              "Pendekatan terintegrasi",
              "Konsultasi bersama tim",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-2.5"
              >

                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-800 text-[10px] font-bold text-green-300">
                  ✓
                </span>

                <span className="text-xs font-medium text-green-100 sm:text-sm">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* RIGHT CTA CARD */}
        <div className="relative">

          <div className="rounded-2xl border border-green-700/70 bg-green-900/70 p-5 backdrop-blur-sm sm:p-7">

            {/* ICON */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-2xl shadow-lg shadow-yellow-900/20">
              💬
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-white sm:text-2xl">
              Mari Diskusikan Proyek Anda
            </h3>

            <p className="mt-3 text-xs leading-6 text-green-100 sm:text-sm sm:leading-7">
              Hubungi tim kami dan sampaikan ide maupun kebutuhan
              proyek Anda. Kami siap membantu memulai langkah
              pertama menuju proyek yang Anda impikan.
            </p>

            {/* WHATSAPP BUTTON */}
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-extrabold text-green-950 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-yellow-300 hover:shadow-xl"
            >
              Konsultasi melalui WhatsApp
              <span className="text-lg">↗</span>
            </a>

            {/* FOOTNOTE */}
            <div className="mt-4 flex items-center justify-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

              <p className="text-[10px] text-green-200 sm:text-xs">
                Kami siap mendengarkan kebutuhan Anda.
              </p>

            </div>

          </div>

          {/* BOTTOM DECORATION */}
          <div className="pointer-events-none absolute -bottom-3 left-1/2 -z-10 h-10 w-4/5 -translate-x-1/2 rounded-full bg-green-500/20 blur-xl" />

        </div>

      </div>

    </div>

  </div>

</section>

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />

    </main>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F9F7]" />
      }
    >
      <ServicesContent />
    </Suspense>
  );
}