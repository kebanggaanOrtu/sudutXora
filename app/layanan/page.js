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

    if (serviceParam && serviceMap[serviceParam]) {
      setActiveService(serviceMap[serviceParam]);
    }
  }, [serviceParam]);

  const toggleService = (service) => {
    setActiveService((current) =>
      current === service ? null : service
    );
  };

  return (
    <main id="konten-utama">
      {/* HERO */}
      <section className="bg-green-950 py-16 sm:py-20">
        <div className="container-site">
          <p className="mb-3 text-base font-extrabold uppercase tracking-wider text-green-300">
            Layanan kami
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Solusi desain dan pembangunan sesuai kebutuhan Anda
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-green-100 sm:text-xl sm:leading-9">
            Temukan layanan yang tepat untuk mewujudkan bangunan
            impian Anda. Mulai dari perencanaan desain hingga
            pelaksanaan pembangunan.
          </p>
        </div>
      </section>

      {/* MAIN SERVICES */}
      <section className="section-padding bg-gray-50">
        <div className="container-site">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-widest text-green-700">
              Pilihan layanan
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-green-950 sm:text-4xl">
              Layanan utama kami
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Pilih kategori layanan untuk melihat detail solusi
              yang tersedia dan temukan layanan yang sesuai dengan
              kebutuhan proyek Anda.
            </p>
          </div>

          <div className="space-y-6">
            <ArchitectureCard
              open={activeService === "architecture"}
              onToggle={() => toggleService("architecture")}
            />

            <LandscapeCard
              open={activeService === "landscape"}
              onToggle={() => toggleService("landscape")}
            />

            <UrbanPlanningCard
              open={activeService === "urban"}
              onToggle={() => toggleService("urban")}
            />

            <ConstructionCard
              open={activeService === "construction"}
              onToggle={() => toggleService("construction")}
            />

            <SupplierCard
              open={activeService === "supplier"}
              onToggle={() => toggleService("supplier")}
            />

            <MaintenanceCard
              open={activeService === "maintenance"}
              onToggle={() => toggleService("maintenance")}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16">
        <div className="container-site">
          <div className="rounded-[32px] bg-green-800 px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Punya rencana membangun atau mengembangkan bangunan?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              Ceritakan kebutuhan proyek Anda. Kami siap membantu
              menemukan solusi dan layanan yang tepat.
            </p>

            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-14 items-center justify-center rounded-2xl bg-yellow-400 px-8 py-4 text-lg font-extrabold text-green-950 transition hover:bg-yellow-300"
            >
              Konsultasi melalui WhatsApp
            </a>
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
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <ServicesContent />
    </Suspense>
  );
}