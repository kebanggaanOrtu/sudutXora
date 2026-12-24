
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

    document.getElementById(`service-${service}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <main id="konten-utama" className="overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden bg-green-950">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-green-800/40" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-green-800/40" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-green-900/40 blur-3xl" />

        <div className="container-site relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Hero Text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-green-700/70 bg-green-900/50 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-green-200">
                  Our Services
                </span>
              </div>

              <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                Merancang Ruang,
                <span className="block text-green-300">
                  Mewujudkan Masa Depan.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-green-100/90 sm:text-base sm:leading-8 lg:text-lg">
                Dari ide dan perencanaan hingga pembangunan serta
                pemeliharaan. Kami menghadirkan solusi arsitektur,
                landscape, dan pengembangan kawasan yang dirancang
                sesuai kebutuhan setiap proyek.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#pilihan-layanan"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-yellow-400 px-6 py-3 text-sm font-extrabold text-green-950 transition hover:bg-yellow-300"
                >
                  Jelajahi Layanan
                  <span className="ml-2">↓</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-900"
                >
                  Diskusikan Proyek Anda
                  <span className="ml-2">↗</span>
                </a>
              </div>

              {/* Hero Highlights */}
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-green-800 pt-6">
                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    06
                  </p>
                  <p className="mt-1 text-xs leading-5 text-green-200 sm:text-sm">
                    Kategori layanan
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    01
                  </p>
                  <p className="mt-1 text-xs leading-5 text-green-200 sm:text-sm">
                    Solusi terpadu
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-extrabold text-white sm:text-3xl">
                    360°
                  </p>
                  <p className="mt-1 text-xs leading-5 text-green-200 sm:text-sm">
                    Pendekatan proyek
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-green-700/60 bg-gradient-to-br from-green-800 to-green-950 p-5 sm:p-7">
                {/* Decorative Grid */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-green-200">
                      Design Approach
                    </span>
                    <span className="text-xs text-green-300">
                      01 — 06
                    </span>
                  </div>

                  {/* Abstract Architecture Illustration */}
                  <div className="relative mt-8 flex h-56 items-end justify-center gap-2 overflow-hidden sm:h-64">
                    <div className="absolute bottom-0 h-px w-full bg-green-500/50" />

                    <div className="relative h-28 w-16 rounded-t-lg border border-green-400/50 bg-green-700/50">
                      <div className="grid h-full grid-cols-2 gap-2 p-2">
                        <span className="bg-green-300/40" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/40" />
                      </div>
                    </div>

                    <div className="relative h-44 w-24 rounded-t-lg border border-green-300/60 bg-green-600/40">
                      <div className="absolute -top-5 left-1/2 h-5 w-20 -translate-x-1/2 border border-green-300/50 bg-green-700/70" />
                      <div className="grid h-full grid-cols-2 gap-2 p-3">
                        <span className="bg-green-200/40" />
                        <span className="bg-green-200/20" />
                        <span className="bg-green-200/20" />
                        <span className="bg-green-200/40" />
                        <span className="bg-green-200/30" />
                        <span className="bg-green-200/20" />
                      </div>
                    </div>

                    <div className="relative h-32 w-16 rounded-t-lg border border-green-400/50 bg-green-700/50">
                      <div className="grid h-full grid-cols-2 gap-2 p-2">
                        <span className="bg-green-300/30" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/20" />
                        <span className="bg-green-300/40" />
                      </div>
                    </div>

                    {/* Landscape Elements */}
                    <div className="relative flex h-12 w-12 items-end justify-center">
                      <span className="absolute bottom-3 h-9 w-9 rounded-full bg-green-400/60" />
                      <span className="relative h-5 w-1 bg-yellow-700" />
                    </div>

                    <div className="relative flex h-16 w-12 items-end justify-center">
                      <span className="absolute bottom-3 h-12 w-12 rounded-full bg-green-300/50" />
                      <span className="relative h-5 w-1 bg-yellow-700" />
                    </div>
                  </div>

                  <div className="mt-7 border-t border-green-700 pt-5">
                    <p className="text-lg font-extrabold text-white sm:text-xl">
                      Ideas into Spaces.
                    </p>
                    <p className="mt-1 text-sm leading-6 text-green-200">
                      Thoughtful planning. Meaningful design.
                      Quality execution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-3 rounded-xl border border-green-200/20 bg-white p-3 shadow-xl sm:-left-5 sm:p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Integrated Solutions
                </p>
                <p className="mt-1 text-sm font-extrabold text-green-950">
                  Plan · Design · Build
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE INTRODUCTION */}
      <section
        id="pilihan-layanan"
        className="scroll-mt-20 bg-[#F7F9F7] py-12 sm:py-16"
      >
        <div className="container-site">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-green-700">
                What We Do
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl lg:text-4xl">
                Solusi untuk Setiap Kebutuhan Proyek
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                Kami menyediakan berbagai layanan yang saling
                terintegrasi untuk membantu mewujudkan proyek
                dari tahap perencanaan hingga pengelolaan.
              </p>
            </div>

            <p className="text-sm font-semibold text-gray-500">
              Pilih layanan untuk melihat detailnya ↓
            </p>
          </div>

          {/* QUICK SERVICE NAVIGATION */}
          <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {serviceCategories.map((service) => {
              const isActive = activeService === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(service.id)}
                  aria-pressed={isActive}
                  className={`group rounded-xl border p-3 text-left transition duration-200 sm:p-4 ${
                    isActive
                      ? "border-green-800 bg-green-900 text-white shadow-md"
                      : "border-gray-200 bg-white text-green-950 hover:border-green-700 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold ${
                        isActive ? "text-green-200" : "text-green-700"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span className="text-lg">
                      {service.icon}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-extrabold leading-snug">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-1 text-xs leading-5 ${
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
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-green-950 sm:text-xl">
              Semua Layanan
            </h3>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-900">
              6 Kategori
            </span>
          </div>

          <div className="space-y-4">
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
      <section className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-green-700">
              Our Process
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-green-950 sm:text-3xl">
              Dari Ide Menjadi Kenyataan
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
              Setiap proyek dimulai dengan memahami kebutuhan,
              menyusun perencanaan, dan menghadirkan solusi
              yang tepat.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Konsultasi",
                description:
                  "Memahami kebutuhan, tujuan, dan gambaran awal proyek Anda.",
              },
              {
                number: "02",
                title: "Perencanaan",
                description:
                  "Menyusun konsep, strategi, dan solusi sesuai kebutuhan proyek.",
              },
              {
                number: "03",
                title: "Pelaksanaan",
                description:
                  "Mewujudkan rencana melalui proses pengerjaan yang terarah.",
              },
              {
                number: "04",
                title: "Pemeliharaan",
                description:
                  "Menjaga kualitas dan fungsi hasil proyek secara berkelanjutan.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-[#F7F9F7] p-5"
              >
                <span className="text-sm font-extrabold text-green-700">
                  {step.number}
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-green-950">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F7F9F7] py-12 sm:py-16">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-2xl bg-green-900 px-5 py-9 sm:px-10 sm:py-12 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-green-600/50" />
            <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-green-600/50" />

            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-extrabold uppercase tracking-widest text-green-300">
                  Let's Work Together
                </span>

                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Punya Rencana Membangun atau Mengembangkan Proyek?
                </h2>

                <p className="mt-4 text-sm leading-7 text-green-100 sm:text-base">
                  Ceritakan ide dan kebutuhan proyek Anda.
                  Mari diskusikan solusi yang tepat bersama tim kami.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow-400 px-6 py-3 text-sm font-extrabold text-green-950 transition hover:bg-yellow-300 sm:w-auto"
                >
                  Konsultasi melalui WhatsApp
                  <span className="ml-2">↗</span>
                </a>

                <p className="mt-2 text-center text-xs text-green-200">
                  Kami siap mendengarkan kebutuhan Anda.
                </p>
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
