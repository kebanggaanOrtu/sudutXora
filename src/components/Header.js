
"use client";

import Link from "next/link";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

import { siteConfig } from "../data/site";

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    href: "/layanan",
  },
  {
    label: "Portofolio",
    href: "/portofolio",
  },
  {
    label: "Reviews",
    href: "/reviews",
  },
  {
    label: "Our Team",
    href: "/our-team",
  },
  {
    label: "About Us",
    href: "/tentang",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2EADF] bg-white/95 shadow-[0_4px_20px_rgba(25,57,45,0.05)] backdrop-blur-xl">

      <div className="container-site">
        <div className="flex min-h-[76px] items-center justify-between gap-4 py-2 sm:min-h-[84px]">

          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label={`${siteConfig.name}, kembali ke beranda`}
            className="group flex min-w-0 items-center gap-3 sm:gap-4"
          >
            {/* LOGO ICON */}
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#19392D] shadow-md transition-all duration-300 group-hover:rounded-xl group-hover:bg-[#315D43] sm:h-14 sm:w-14">
              <span className="relative z-10 text-lg font-black tracking-tight text-white sm:text-xl">
                SX
              </span>

              <div className="absolute -bottom-3 -right-3 h-8 w-8 rounded-full bg-[#C5D6A9]/30" />
            </div>

            {/* BRAND NAME */}
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black tracking-wide text-[#19392D] sm:text-xl md:text-2xl">
                {siteConfig.name}
              </h1>

              <p className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-[#718071] sm:block sm:text-[10px] md:text-xs">
                Architecture • Landscape • Urban
              </p>

              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#718071] sm:hidden">
                Design & Development
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
            aria-label="Navigasi utama"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group/link relative whitespace-nowrap py-3 text-[13px] font-bold text-[#526456] transition-colors duration-300 hover:text-[#19392D] xl:text-sm"
              >
                {item.label}

                <span className="absolute bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[#315D43] transition-transform duration-300 group-hover/link:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* DESKTOP WHATSAPP */}
          <div className="hidden shrink-0 lg:block">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi kami melalui WhatsApp"
              className="group flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#19392D] px-4 py-3 text-sm font-bold !text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#315D43] hover:shadow-lg xl:px-5"
            >
              <FaWhatsapp className="text-lg transition-transform duration-300 group-hover:scale-110" />

              <span>Hubungi Kami</span>

              <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DCE7D9] bg-[#EDF3E9] text-[#19392D] transition-all duration-300 hover:bg-[#C5D6A9] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C5D6A9] lg:hidden"
          >
            {isMenuOpen ? (
              <HiOutlineX className="text-2xl" />
            ) : (
              <HiOutlineMenuAlt3 className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden border-t border-[#E2EADF] bg-white transition-all duration-300 ease-in-out lg:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="container-site py-4 sm:py-5">

            {/* MOBILE MENU LINKS */}
            <nav
              className="grid grid-cols-1 gap-1 sm:grid-cols-2"
              aria-label="Navigasi mobile"
            >
              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className="flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-[#405747] transition-colors duration-200 hover:bg-[#EDF3E9] hover:text-[#19392D] sm:text-base"
                >
                  <span>{item.label}</span>

                  <span className="text-lg text-[#9AAF91]">
                    →
                  </span>
                </Link>
              ))}
            </nav>

            {/* MOBILE WHATSAPP */}
            <div className="mt-4 border-t border-[#E8EEE5] pt-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#19392D] px-5 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#315D43] sm:text-base"
              >
                <FaWhatsapp className="text-xl" />

                <span>Hubungi Kami melalui WhatsApp</span>

                <span className="text-lg">→</span>
              </a>

              <p className="mt-3 text-center text-xs text-[#849184]">
                Konsultasikan kebutuhan proyek Anda bersama SudutXora.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
