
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

/* =========================
   SERVICE CATEGORIES
========================= */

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
    icon: "◈",
    title: "Landscape",
    description: "Desain taman dan ruang luar.",
  },
  {
    id: "urban",
    number: "03",
    icon: "▦",
    title: "Urban Planning",
    description: "Perencanaan dan pengembangan kawasan.",
  },
  {
    id: "construction",
    number: "04",
    icon: "⌑",
    title: "Construction",
    description: "Pelaksanaan pembangunan proyek.",
  },
  {
    id: "supplier",
    number: "05",
    icon: "▤",
    title: "Supplier",
    description: "Pengadaan material dan vegetasi.",
  },
  {
    id: "maintenance",
    number: "06",
    icon: "❋",
    title: "Maintenance",
    description: "Pemeliharaan taman dan landscape.",
  },
];

/* =========================
   WORKFLOW
========================= */

const workflowSteps = [
  {
    number: "01",
    title: "Konsultasi",
    description:
      "Memahami kebutuhan, tujuan, anggaran, dan gambaran awal proyek untuk menentukan arah solusi yang tepat.",
    detail: "Diskusi kebutuhan proyek",
  },
  {
    number: "02",
    title: "Perencanaan",
    description:
      "Mengembangkan konsep, desain, strategi, dan perencanaan teknis berdasarkan karakter serta kebutuhan proyek.",
    detail: "Konsep dan desain proyek",
  },
  {
    number: "03",
    title: "Pelaksanaan",
    description:
      "Merealisasikan perencanaan melalui proses pengerjaan yang terarah dengan memperhatikan kualitas dan detail.",
    detail: "Implementasi dan pengerjaan",
  },
  {
    number: "04",
    title: "Pemeliharaan",
    description:
      "Menjaga fungsi, kualitas, dan keberlanjutan hasil proyek melalui pemeliharaan sesuai kebutuhan.",
    detail: "Perawatan dan evaluasi",
  },
];

/* =========================
   URL SERVICE MAPPING
========================= */

const serviceMap = {
  landscape: "landscape",
  architecture: "architecture",
  "urban-planning": "urban",
  construction: "construction",
  "plant-supplier": "supplier",
  maintenance: "maintenance",
};

/* =========================
   SERVICES CONTENT
========================= */

function ServicesContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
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

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <main id="konten-utama" className="overflow-hidden bg-white">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="relative overflow-hidden bg-[#102D24]">

        {/* DECORATION */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-[500px] sm:w-[500px]" />

        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10 sm:h-[350px] sm:w-[350px]" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-green-700/20 blur-[100px]" />

        <div className="container-site relative py-16 sm:py-20 lg:py-28">

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

            {/* HERO CONTENT */}

            <div className="max-w-2xl">

              <div className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2">

                <span className="h-2.5 w-2.5 rounded-full bg-[#C5D6A9]" />

                <span className="text-sm font-bold uppercase tracking-[0.15em] text-green-100">
                  Our Services
                </span>

              </div>

              <h1 className="mt-7 text-4xl font-bold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-[58px]">

                Merancang Ruang,

                <span className="mt-2 block font-normal text-[#C5D6A9]">
                  Mewujudkan Masa Depan.
                </span>

              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-green-50/85 sm:text-lg sm:leading-9">

                Dari ide dan perencanaan hingga pembangunan serta
                pemeliharaan. Kami menghadirkan solusi arsitektur,
                landscape, dan pengembangan kawasan yang dirancang
                sesuai kebutuhan setiap proyek.

              </p>

              {/* HERO BUTTONS */}

              <div className="mt-9 flex flex-col gap-4 min-[450px]:flex-row">

                <a
                  href="#pilihan-layanan"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#C5D6A9] px-7 py-4 text-base font-bold text-[#19392D] transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/40"
                >
                  Jelajahi Layanan
                  <span aria-hidden="true" className="text-xl">
                    ↓
                  </span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/30 px-7 py-4 text-base font-bold !text-white transition hover:border-white hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                  Diskusikan Proyek
                  <span aria-hidden="true" className="text-xl">
                    ↗
                  </span>
                </a>

              </div>

              {/* HERO STATS */}

              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/20 pt-8">

                <div className="pr-3">

                  <p className="text-3xl font-bold text-white sm:text-4xl">
                    06
                  </p>

                  <p className="mt-3 text-sm leading-6 text-green-100/80 sm:text-base">
                    Kategori layanan
                  </p>

                </div>

                <div className="border-l border-white/20 px-4 sm:px-6">

                  <p className="text-3xl font-bold text-white sm:text-4xl">
                    01
                  </p>

                  <p className="mt-3 text-sm leading-6 text-green-100/80 sm:text-base">
                    Solusi terpadu
                  </p>

                </div>

                <div className="border-l border-white/20 pl-4 sm:pl-6">

                  <p className="text-3xl font-bold text-white sm:text-4xl">
                    360°
                  </p>

                  <p className="mt-3 text-sm leading-6 text-green-100/80 sm:text-base">
                    Pendekatan proyek
                  </p>

                </div>

              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="relative mx-auto w-full max-w-lg">

              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:rounded-3xl sm:p-8">

                <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-6">

                  <div>

                    <p className="text-sm font-semibold uppercase tracking-wider text-green-100/75">
                      Design Approach
                    </p>

                    <p className="mt-2 text-lg font-bold text-white sm:text-xl">
                      Integrated Solutions
                    </p>

                  </div>

                  <span className="shrink-0 rounded-lg border border-white/20 px-3 py-2 text-sm font-bold text-[#C5D6A9]">
                    01 — 06
                  </span>

                </div>

                {/* ABSTRACT ARCHITECTURE */}

                <div className="relative mt-8 flex h-56 items-end justify-center gap-2 overflow-hidden sm:h-72">

                  <div className="absolute bottom-0 h-px w-full bg-white/40" />

                  <div className="relative h-28 w-14 border border-green-200/40 bg-green-400/10 sm:h-36 sm:w-20">

                    <div className="grid h-full grid-cols-2 gap-2 p-2 sm:p-3">
                      <span className="bg-[#C5D6A9]/40" />
                      <span className="bg-[#C5D6A9]/20" />
                      <span className="bg-[#C5D6A9]/20" />
                      <span className="bg-[#C5D6A9]/40" />
                    </div>

                  </div>

                  <div className="relative h-40 w-24 border border-green-200/60 bg-green-400/20 sm:h-52 sm:w-32">

                    <div className="absolute -top-5 left-1/2 h-5 w-20 -translate-x-1/2 border border-green-200/40 bg-green-500/20 sm:w-28" />

                    <div className="grid h-full grid-cols-2 gap-2 p-3 sm:p-4">

                      {Array.from({ length: 8 }).map((_, index) => (
                        <span
                          key={index}
                          className={
                            index % 3 === 0
                              ? "bg-[#C5D6A9]/40"
                              : "bg-[#C5D6A9]/20"
                          }
                        />
                      ))}

                    </div>

                  </div>

                  <div className="relative h-32 w-14 border border-green-200/40 bg-green-400/10 sm:h-40 sm:w-20">

                    <div className="grid h-full grid-cols-2 gap-2 p-2 sm:p-3">
                      <span className="bg-[#C5D6A9]/40" />
                      <span className="bg-[#C5D6A9]/20" />
                      <span className="bg-[#C5D6A9]/20" />
                      <span className="bg-[#C5D6A9]/40" />
                    </div>

                  </div>

                  <div className="relative flex h-16 w-12 items-end justify-center">
                    <span className="absolute bottom-4 h-12 w-12 rounded-full bg-green-300/30" />
                    <span className="relative h-5 w-1 bg-[#C5D6A9]" />
                  </div>

                </div>

                <div className="mt-7 border-t border-white/20 pt-6">

                  <p className="text-xl font-bold text-white sm:text-2xl">
                    Ideas into Spaces.
                  </p>

                  <p className="mt-3 text-base leading-7 text-green-100/75">
                    Thoughtful planning. Meaningful design.
                    Quality execution.
                  </p>

                </div>

              </div>

              <div className="pointer-events-none absolute -bottom-5 -right-4 -z-10 h-32 w-32 rounded-full bg-green-500/20 blur-3xl" />

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          SERVICE INTRODUCTION
      ========================= */}

      <section
        id="pilihan-layanan"
        className="scroll-mt-20 bg-[#F7F8F5] py-16 sm:py-20 lg:py-24"
      >

        <div className="container-site">

          {/* SECTION HEADER */}

          <div className="mb-12 max-w-3xl sm:mb-14">

            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#315D43]">
              What We Do
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#19392D] sm:text-4xl lg:text-[42px]">

              Solusi untuk Setiap Kebutuhan Proyek

            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 sm:text-lg sm:leading-9">

              Kami menyediakan berbagai layanan yang saling
              terintegrasi untuk membantu mewujudkan proyek
              dari tahap perencanaan hingga pengelolaan.

            </p>

          </div>


          {/* SERVICE NAVIGATION */}

          <div className="mb-14">

            <div className="mb-6">

              <h3 className="text-xl font-bold text-[#19392D] sm:text-2xl">
                Pilihan Layanan
              </h3>

              <p className="mt-2 text-base leading-7 text-gray-600">
                Pilih salah satu kategori untuk melihat rincian layanan.
              </p>

            </div>

            {/* CATEGORY CARDS */}

            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">

              {serviceCategories.map((service) => {

                const isActive = activeService === service.id;

                return (

                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    aria-pressed={isActive}
                    aria-controls={`service-${service.id}`}
                    className={`group relative min-h-[155px] rounded-2xl border p-5 text-left transition duration-200 focus:outline-none focus:ring-4 focus:ring-green-700/20 sm:p-6 ${
                      isActive
                        ? "border-[#19392D] bg-[#19392D] text-white shadow-lg"
                        : "border-gray-200 bg-white text-[#19392D] hover:border-[#315D43] hover:shadow-md"
                    }`}
                  >

                    {/* TOP */}

                    <div className="flex items-center justify-between">

                      <span
                        className={`text-sm font-bold tracking-wider ${
                          isActive ? "text-[#C5D6A9]" : "text-[#315D43]"
                        }`}
                      >
                        {service.number}
                      </span>

                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition ${
                          isActive
                            ? "bg-white/10 text-[#C5D6A9]"
                            : "bg-[#EDF3E9] text-[#315D43] group-hover:bg-[#C5D6A9]"
                        }`}
                      >
                        {service.icon}
                      </span>

                    </div>

                    {/* CONTENT */}

                    <h4 className="mt-5 text-lg font-bold sm:text-xl">
                      {service.title}
                    </h4>

                    <p
                      className={`mt-2 text-base leading-7 ${
                        isActive ? "text-green-50/85" : "text-gray-600"
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* ACTIVE INDICATOR */}

                    <span
                      className={`absolute bottom-0 left-5 right-5 h-1 rounded-t-full transition sm:left-6 sm:right-6 ${
                        isActive ? "bg-[#C5D6A9]" : "bg-transparent"
                      }`}
                    />

                  </button>

                );

              })}

            </div>

          </div>


          {/* SERVICE DETAILS */}

          <div>

            <div className="mb-7 flex flex-col gap-4 border-b border-gray-300 pb-5 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <p className="text-sm font-bold uppercase tracking-wider text-[#315D43]">
                  Our Expertise
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#19392D] sm:text-3xl">
                  Semua Layanan
                </h3>

                <p className="mt-2 text-base leading-7 text-gray-600">
                  Temukan layanan yang sesuai dengan kebutuhan proyek Anda.
                </p>

              </div>

              <span className="w-fit shrink-0 rounded-full bg-[#E5EDE1] px-5 py-3 text-sm font-bold text-[#19392D] sm:text-base">
                06 Kategori Layanan
              </span>

            </div>

            {/* SERVICE COMPONENTS */}

            <div className="space-y-5">

              <div id="service-architecture" className="scroll-mt-28">
                <ArchitectureCard
                  open={activeService === "architecture"}
                  onToggle={() => toggleService("architecture")}
                />
              </div>

              <div id="service-landscape" className="scroll-mt-28">
                <LandscapeCard
                  open={activeService === "landscape"}
                  onToggle={() => toggleService("landscape")}
                />
              </div>

              <div id="service-urban" className="scroll-mt-28">
                <UrbanPlanningCard
                  open={activeService === "urban"}
                  onToggle={() => toggleService("urban")}
                />
              </div>

              <div id="service-construction" className="scroll-mt-28">
                <ConstructionCard
                  open={activeService === "construction"}
                  onToggle={() => toggleService("construction")}
                />
              </div>

              <div id="service-supplier" className="scroll-mt-28">
                <SupplierCard
                  open={activeService === "supplier"}
                  onToggle={() => toggleService("supplier")}
                />
              </div>

              <div id="service-maintenance" className="scroll-mt-28">
                <MaintenanceCard
                  open={activeService === "maintenance"}
                  onToggle={() => toggleService("maintenance")}
                />
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          WORKFLOW SECTION
      ========================= */}

      <section className="bg-white py-16 sm:py-20 lg:py-24">

        <div className="container-site">

          {/* HEADER */}

          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#315D43]">
              Our Process
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#19392D] sm:text-4xl">
              Dari Ide Menjadi Kenyataan
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-700 sm:text-lg sm:leading-9">
              Setiap proyek memiliki proses yang terarah.
              Kami mendampingi setiap tahap untuk memastikan
              kebutuhan, perencanaan, dan hasil akhir berjalan selaras.
            </p>

          </div>


          {/* WORKFLOW CARDS */}

          <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">

            {workflowSteps.map((step) => (

              <div
                key={step.number}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-[#F8F9F6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C5D6A9] hover:bg-white hover:shadow-lg sm:p-7"
              >

                {/* NUMBER */}

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#19392D] text-base font-bold tracking-wider text-[#C5D6A9] transition group-hover:bg-[#315D43]">
                    {step.number}
                  </div>

                  <span className="text-4xl font-bold tracking-tight text-[#DCE8D4]">
                    {step.number}
                  </span>

                </div>

                {/* CONTENT */}

                <h3 className="mt-7 text-xl font-bold text-[#19392D]">
                  {step.title}
                </h3>

                <p className="mt-4 flex-1 text-base leading-8 text-gray-700">
                  {step.description}
                </p>

                {/* DETAIL */}

                <div className="mt-7 border-t border-gray-200 pt-5">

                  <div className="flex items-start gap-3">

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5EDE1] text-sm font-bold text-[#315D43]">
                      ✓
                    </span>

                    <span className="text-base font-semibold leading-7 text-[#315D43]">
                      {step.detail}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* BOTTOM INFORMATION */}

          <div className="mt-10 rounded-2xl border border-[#DCE8D4] bg-[#EDF3E9] px-6 py-7 sm:px-8">

            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:text-left">

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl font-bold text-[#315D43]">
                ✓
              </span>

              <p className="text-base leading-8 text-[#19392D] sm:text-lg">

                <strong className="font-bold">
                  Pendekatan terintegrasi.
                </strong>{" "}

                Setiap tahapan disesuaikan dengan kebutuhan
                dan karakter proyek Anda.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          FINAL CTA
      ========================= */}

      <section className="bg-[#F7F8F5] py-16 sm:py-20 lg:py-24">

        <div className="container-site">

          <div className="relative isolate overflow-hidden rounded-2xl bg-[#102D24] px-6 py-12 sm:rounded-3xl sm:px-10 sm:py-14 lg:px-14 lg:py-16">

            {/* DECORATION */}

            <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-green-700/20 blur-[90px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">

              {/* LEFT CONTENT */}

              <div>

                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#C5D6A9]">
                  Let's Work Together
                </p>

                <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">

                  Punya Rencana Membangun atau Mengembangkan Proyek?

                  <span className="mt-3 block font-normal text-[#C5D6A9]">
                    Mari Wujudkan Bersama.
                  </span>

                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-green-50/85 sm:text-lg sm:leading-9">

                  Setiap proyek dimulai dari sebuah ide.
                  Ceritakan kebutuhan dan rencana Anda kepada kami
                  untuk menemukan solusi arsitektur, landscape,
                  dan pengembangan kawasan yang tepat.

                </p>

                {/* BENEFITS */}

                <div className="mt-8 grid grid-cols-1 gap-5 min-[450px]:grid-cols-2">

                  {[
                    "Diskusi kebutuhan proyek",
                    "Solusi sesuai kebutuhan",
                    "Pendekatan terintegrasi",
                    "Konsultasi bersama tim",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >

                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-[#C5D6A9]">
                        ✓
                      </span>

                      <span className="text-base leading-7 text-green-50">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </div>


              {/* RIGHT CARD */}

              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C5D6A9] text-3xl font-bold text-[#19392D]">
                  ↗
                </div>

                <h3 className="mt-7 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Mari Diskusikan Proyek Anda
                </h3>

                <p className="mt-5 text-base leading-8 text-green-50/80">

                  Hubungi tim kami dan sampaikan ide maupun
                  kebutuhan proyek Anda. Kami siap membantu
                  memulai langkah pertama menuju proyek yang Anda impikan.

                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex min-h-16 w-full items-center justify-center gap-3 rounded-xl bg-[#C5D6A9] px-5 py-4 text-center text-base font-bold text-[#19392D] transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-white/40"
                >

                  Konsultasi melalui WhatsApp

                  <span aria-hidden="true" className="text-xl">
                    ↗
                  </span>

                </a>

                <p className="mt-5 text-center text-sm leading-7 text-green-100/75">
                  Kami siap mendengarkan kebutuhan Anda.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          FLOATING WHATSAPP
      ========================= */}

      <WhatsAppButton
        phoneNumber={siteConfig.whatsappNumber}
        message={siteConfig.whatsappMessage}
      />

    </main>
  );
}


/* =========================
   PAGE EXPORT
========================= */

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F8F5]" />
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
