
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

const workflowSteps = [
  {
    number: "01",
    icon: "01",
    title: "Konsultasi",
    description:
      "Memahami kebutuhan, tujuan, anggaran, dan gambaran awal proyek untuk menentukan arah solusi yang tepat.",
    detail: "Diskusi kebutuhan proyek",
  },
  {
    number: "02",
    icon: "02",
    title: "Perencanaan",
    description:
      "Mengembangkan konsep, desain, strategi, dan perencanaan teknis berdasarkan karakter serta kebutuhan proyek.",
    detail: "Konsep dan desain proyek",
  },
  {
    number: "03",
    icon: "03",
    title: "Pelaksanaan",
    description:
      "Merealisasikan perencanaan melalui proses pengerjaan yang terarah dengan memperhatikan kualitas dan detail.",
    detail: "Implementasi dan pengerjaan",
  },
  {
    number: "04",
    icon: "04",
    title: "Pemeliharaan",
    description:
      "Menjaga fungsi, kualitas, dan keberlanjutan hasil proyek melalui pemeliharaan sesuai kebutuhan.",
    detail: "Perawatan dan evaluasi",
  },
];

const serviceMap = {
  landscape: "landscape",
  architecture: "architecture",
  "urban-planning": "urban",
  construction: "construction",
  "plant-supplier": "supplier",
  maintenance: "maintenance",
};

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

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.07]" />

        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-green-700/20 blur-[100px]" />

        <div className="container-site relative py-16 sm:py-20 lg:py-28">

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

            {/* HERO CONTENT */}
            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2">

                <span className="h-2 w-2 rounded-full bg-[#B8CF9D]" />

                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-green-100">
                  Our Services
                </span>

              </div>

              <h1 className="mt-7 text-[34px] font-semibold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                Merancang Ruang,
                <span className="mt-2 block font-normal text-[#B8CF9D]">
                  Mewujudkan Masa Depan.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-green-50/75 sm:text-lg">
                Dari ide dan perencanaan hingga pembangunan serta
                pemeliharaan. Kami menghadirkan solusi arsitektur,
                landscape, dan pengembangan kawasan yang dirancang
                sesuai kebutuhan setiap proyek.
              </p>

              <div className="mt-9 flex flex-col gap-3 min-[450px]:flex-row">

                <a
                  href="#pilihan-layanan"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#C5D6A9] px-7 text-sm font-bold text-[#18392C] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#102D24]"
                >
                  Jelajahi Layanan
                  <span aria-hidden="true">↓</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/25 px-7 text-sm font-semibold !text-white transition hover:border-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Diskusikan Proyek
                  <span aria-hidden="true">↗</span>
                </a>

              </div>

              {/* HERO STATS */}
              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/15 pt-7">

                <div className="pr-3">
                  <p className="text-3xl font-semibold text-white sm:text-4xl">
                    06
                  </p>
                  <p className="mt-2 text-xs leading-5 text-green-100/65 sm:text-sm">
                    Kategori layanan
                  </p>
                </div>

                <div className="border-l border-white/15 px-4 sm:px-6">
                  <p className="text-3xl font-semibold text-white sm:text-4xl">
                    01
                  </p>
                  <p className="mt-2 text-xs leading-5 text-green-100/65 sm:text-sm">
                    Solusi terpadu
                  </p>
                </div>

                <div className="border-l border-white/15 pl-4 sm:pl-6">
                  <p className="text-3xl font-semibold text-white sm:text-4xl">
                    360°
                  </p>
                  <p className="mt-2 text-xs leading-5 text-green-100/65 sm:text-sm">
                    Pendekatan proyek
                  </p>
                </div>

              </div>

            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm sm:rounded-3xl sm:p-8">

                <div className="flex items-center justify-between border-b border-white/15 pb-5">

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-green-100/60">
                      Design Approach
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Integrated Solutions
                    </p>
                  </div>

                  <span className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-[#C5D6A9]">
                    01 — 06
                  </span>

                </div>

                {/* ABSTRACT ARCHITECTURE */}
                <div className="relative mt-8 flex h-56 items-end justify-center gap-2 overflow-hidden sm:h-72">

                  <div className="absolute bottom-0 h-px w-full bg-white/30" />

                  <div className="relative h-28 w-14 border border-green-200/30 bg-green-400/10 sm:h-36 sm:w-20">
                    <div className="grid h-full grid-cols-2 gap-2 p-2 sm:p-3">
                      <span className="bg-[#C5D6A9]/30" />
                      <span className="bg-[#C5D6A9]/15" />
                      <span className="bg-[#C5D6A9]/15" />
                      <span className="bg-[#C5D6A9]/30" />
                    </div>
                  </div>

                  <div className="relative h-40 w-24 border border-green-200/50 bg-green-400/20 sm:h-52 sm:w-32">

                    <div className="absolute -top-5 left-1/2 h-5 w-20 -translate-x-1/2 border border-green-200/30 bg-green-500/20 sm:w-28" />

                    <div className="grid h-full grid-cols-2 gap-2 p-3 sm:p-4">
                      {Array.from({ length: 8 }).map((_, index) => (
                        <span
                          key={index}
                          className={
                            index % 3 === 0
                              ? "bg-[#C5D6A9]/35"
                              : "bg-[#C5D6A9]/15"
                          }
                        />
                      ))}
                    </div>

                  </div>

                  <div className="relative h-32 w-14 border border-green-200/30 bg-green-400/10 sm:h-40 sm:w-20">
                    <div className="grid h-full grid-cols-2 gap-2 p-2 sm:p-3">
                      <span className="bg-[#C5D6A9]/30" />
                      <span className="bg-[#C5D6A9]/15" />
                      <span className="bg-[#C5D6A9]/15" />
                      <span className="bg-[#C5D6A9]/30" />
                    </div>
                  </div>

                  <div className="relative flex h-16 w-12 items-end justify-center">
                    <span className="absolute bottom-4 h-12 w-12 rounded-full bg-green-300/30" />
                    <span className="relative h-5 w-1 bg-[#C5D6A9]" />
                  </div>

                </div>

                <div className="mt-7 border-t border-white/15 pt-6">

                  <p className="text-xl font-semibold text-white sm:text-2xl">
                    Ideas into Spaces.
                  </p>

                  <p className="mt-2 text-sm leading-6 text-green-100/65">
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
          <div className="mb-10 max-w-3xl sm:mb-12">

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-800">
              What We Do
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#19392D] sm:text-4xl lg:text-[42px]">
              Solusi untuk Setiap Kebutuhan Proyek
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Kami menyediakan berbagai layanan yang saling
              terintegrasi untuk membantu mewujudkan proyek
              dari tahap perencanaan hingga pengelolaan.
            </p>

          </div>

          {/* SERVICE NAVIGATION */}
          <div className="mb-10">

            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <h3 className="text-lg font-semibold text-[#19392D]">
                Pilihan Layanan
              </h3>

              <p className="text-sm text-gray-500">
                Pilih kategori untuk melihat rincian layanan.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">

              {serviceCategories.map((service) => {

                const isActive = activeService === service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    aria-pressed={isActive}
                    className={`group min-h-[135px] rounded-2xl border p-5 text-left transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2 sm:p-6 ${
                      isActive
                        ? "border-[#244B38] bg-[#19392D] text-white shadow-lg"
                        : "border-gray-200 bg-white text-[#19392D] hover:border-green-700 hover:shadow-md"
                    }`}
                  >

                    <div className="flex items-center justify-between">

                      <span
                        className={`text-xs font-bold tracking-wider ${
                          isActive ? "text-green-200" : "text-green-800"
                        }`}
                      >
                        {service.number}
                      </span>

                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl transition ${
                          isActive
                            ? "bg-white/10 text-[#C5D6A9]"
                            : "bg-[#F1F5EF] text-green-800 group-hover:bg-green-100"
                        }`}
                      >
                        {service.icon}
                      </span>

                    </div>

                    <h4 className="mt-4 text-base font-semibold">
                      {service.title}
                    </h4>

                    <p
                      className={`mt-1 text-sm leading-6 ${
                        isActive ? "text-green-100/75" : "text-gray-500"
                      }`}
                    >
                      {service.description}
                    </p>

                  </button>
                );
              })}

            </div>

          </div>


          {/* SERVICE DETAILS */}
          <div>

            <div className="mb-6 flex items-center justify-between gap-3 border-b border-gray-200 pb-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-green-800">
                  Our Expertise
                </p>

                <h3 className="mt-1 text-xl font-semibold text-[#19392D] sm:text-2xl">
                  Semua Layanan
                </h3>
              </div>

              <span className="shrink-0 rounded-full bg-[#E8EEE5] px-4 py-2 text-xs font-semibold text-green-900 sm:text-sm">
                06 Kategori
              </span>

            </div>

            <div className="space-y-4">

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

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-800">
              Our Process
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#19392D] sm:text-4xl">
              Dari Ide Menjadi Kenyataan
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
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
                className="group rounded-2xl border border-gray-200 bg-[#F8F9F6] p-6 transition duration-300 hover:-translate-y-1 hover:border-green-300 hover:bg-white hover:shadow-lg sm:p-7"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#19392D] text-sm font-bold tracking-wider text-[#C5D6A9] transition group-hover:bg-[#315D43]">
                    {step.icon}
                  </div>

                  <span className="text-4xl font-semibold tracking-tight text-green-100 transition group-hover:text-green-200">
                    {step.number}
                  </span>

                </div>

                <h3 className="mt-7 text-xl font-semibold text-[#19392D]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>

                <div className="mt-6 border-t border-gray-200 pt-5">

                  <div className="flex items-start gap-3">

                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800">
                      ✓
                    </span>

                    <span className="text-sm font-medium leading-6 text-green-900">
                      {step.detail}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* BOTTOM INFORMATION */}
          <div className="mt-10 rounded-2xl border border-green-100 bg-[#F3F7F0] px-6 py-6">

            <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:text-left">

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg text-green-800">
                ✓
              </span>

              <p className="text-sm leading-7 text-green-900 sm:text-base">
                <strong className="font-semibold">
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

          <div className="relative isolate overflow-hidden rounded-3xl bg-[#102D24] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">

            {/* DECORATION */}
            <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/[0.08]" />

            <div className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 rounded-full border border-white/[0.08]" />

            <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-green-700/20 blur-[90px]" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">

              {/* LEFT CONTENT */}
              <div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5D6A9]">
                  Let's Work Together
                </p>

                <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
                  Punya Rencana Membangun atau Mengembangkan Proyek?
                  <span className="mt-2 block font-normal text-[#C5D6A9]">
                    Mari Wujudkan Bersama.
                  </span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-green-50/75">
                  Setiap proyek dimulai dari sebuah ide.
                  Ceritakan kebutuhan dan rencana Anda kepada kami
                  untuk menemukan solusi arsitektur, landscape,
                  dan pengembangan kawasan yang tepat.
                </p>

                {/* BENEFITS */}
                <div className="mt-8 grid grid-cols-1 gap-4 min-[450px]:grid-cols-2">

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

                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-[#C5D6A9]">
                        ✓
                      </span>

                      <span className="text-sm text-green-50/90">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </div>


              {/* RIGHT CARD */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-8">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C5D6A9] text-2xl text-[#19392D]">
                  ↗
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-white">
                  Mari Diskusikan Proyek Anda
                </h3>

                <p className="mt-4 text-sm leading-7 text-green-50/70">
                  Hubungi tim kami dan sampaikan ide maupun
                  kebutuhan proyek Anda. Kami siap membantu
                  memulai langkah pertama menuju proyek yang Anda impikan.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#C5D6A9] px-5 py-4 text-center text-sm font-bold text-[#19392D] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#102D24]"
                >
                  Konsultasi melalui WhatsApp
                  <span aria-hidden="true">↗</span>
                </a>

                <p className="mt-5 text-center text-xs leading-6 text-green-100/60">
                  Kami siap mendengarkan kebutuhan Anda.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FLOATING WHATSAPP */}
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
        <div className="min-h-screen bg-[#F7F8F5]" />
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
