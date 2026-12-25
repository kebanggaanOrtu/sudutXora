
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function PortfolioCard({ portfolio }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef(null);

  if (!portfolio) return null;

  // Mengambil foto galeri dari data portofolio.
  // Bisa menggunakan properti images atau gallery.
  const gallerySource =
    portfolio.images?.length > 0
      ? portfolio.images
      : portfolio.gallery?.length > 0
        ? portfolio.gallery
        : [portfolio.image];

  const gallery = gallerySource
    .map((item) => {
      if (typeof item === "string") {
        return {
          src: item,
          alt: portfolio.title || "Hasil pengerjaan",
        };
      }

      return {
        src: item.src || item.image || item.url,
        alt: item.alt || portfolio.title || "Hasil pengerjaan",
      };
    })
    .filter((item) => item.src);

  const openGallery = () => {
    if (!gallery.length) return;

    setActiveIndex(0);
    setIsOpen(true);
  };

  const closeGallery = () => {
    setIsOpen(false);
  };

  // Mengunci scroll halaman ketika galeri terbuka.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        sliderRef.current?.scrollBy({
          left: sliderRef.current.clientWidth,
          behavior: "smooth",
        });
      }

      if (event.key === "ArrowLeft") {
        sliderRef.current?.scrollBy({
          left: -sliderRef.current.clientWidth,
          behavior: "smooth",
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Tombol navigasi gambar.
  const scrollGallery = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left:
        direction === "next"
          ? sliderRef.current.clientWidth
          : -sliderRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  // Memperbarui nomor gambar ketika pengunjung menggeser galeri.
  const handleGalleryScroll = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const index = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setActiveIndex(index);
  };

  if (!gallery.length) return null;

  return (
    <>
      {/* PORTFOLIO THUMBNAIL */}
      <button
        type="button"
        onClick={openGallery}
        aria-label={`Lihat galeri proyek ${portfolio.title}`}
        className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#19392D] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C5D6A9]"
      >
        <Image
          src={portfolio.image || gallery[0].src}
          alt={portfolio.title || "Portfolio SudutXora"}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-[#10291F]/30 transition-colors duration-300 group-hover:bg-[#10291F]/55" />

        {/* PROJECT TITLE */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6">
          <p className="translate-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5D6A9] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {portfolio.category || "Portfolio"}
          </p>

          <h3 className="mt-1 text-base font-bold text-white sm:text-lg md:text-xl">
            {portfolio.title}
          </h3>

          {portfolio.location && (
            <p className="mt-1 text-xs text-white/80 sm:text-sm">
              {portfolio.location}
            </p>
          )}
        </div>

        {/* IMAGE COUNT */}
        {gallery.length > 1 && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:right-4 sm:top-4">
            <span aria-hidden="true">▧</span>
            {gallery.length} Foto
          </div>
        )}

        {/* HOVER ICON */}
        <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-white/60 bg-white/15 text-2xl text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          +
        </div>
      </button>

      {/* FULLSCREEN GALLERY */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex flex-col bg-[#151515]"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri proyek ${portfolio.title}`}
        >
          {/* TOP BAR */}
          <div className="relative z-20 flex min-h-[64px] items-center justify-between border-b border-white/10 bg-[#151515] px-4 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white sm:text-base">
                {portfolio.title}
              </p>

              <p className="mt-0.5 text-[10px] uppercase tracking-widest text-white/50 sm:text-xs">
                {portfolio.category || "Portfolio SudutXora"}
              </p>
            </div>

            <button
              type="button"
              onClick={closeGallery}
              aria-label="Tutup galeri"
              className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5D6A9]"
            >
              ×
            </button>
          </div>

          {/* IMAGE SLIDER */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <div
              ref={sliderRef}
              onScroll={handleGalleryScroll}
              className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {gallery.map((photo, index) => (
                <div
                  key={`${photo.src}-${index}`}
                  className="relative flex h-full min-w-full snap-center items-center justify-center px-3 py-5 sm:px-10 sm:py-8"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* PREVIOUS BUTTON */}
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={() => scrollGallery("prev")}
                disabled={activeIndex === 0}
                aria-label="Gambar sebelumnya"
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/45 text-2xl text-white transition hover:bg-black/75 disabled:cursor-not-allowed disabled:opacity-30 sm:left-5 sm:h-12 sm:w-12"
              >
                ←
              </button>
            )}

            {/* NEXT BUTTON */}
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={() => scrollGallery("next")}
                disabled={activeIndex >= gallery.length - 1}
                aria-label="Gambar berikutnya"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/45 text-2xl text-white transition hover:bg-black/75 disabled:cursor-not-allowed disabled:opacity-30 sm:right-5 sm:h-12 sm:w-12"
              >
                →
              </button>
            )}
          </div>

          {/* BOTTOM BAR */}
          <div className="flex min-h-[60px] items-center justify-between border-t border-white/10 bg-[#151515] px-4 sm:px-6">
            <p className="text-xs text-white/60 sm:text-sm">
              Geser untuk melihat foto lainnya
            </p>

            <p className="text-xs font-semibold tabular-nums text-white sm:text-sm">
              {activeIndex + 1} / {gallery.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
