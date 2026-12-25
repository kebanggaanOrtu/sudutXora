
import Link from "next/link";

import { siteConfig } from "../data/site";

const footerNavigation = [
  {
    label: "Beranda",
    href: "/",
  },
  {
    label: "Layanan",
    href: "/layanan",
  },
  {
    label: "Portofolio",
    href: "/portofolio",
  },
  {
    label: "Tentang Kami",
    href: "/tentang",
  },
];

const serviceNavigation = [
  {
    label: "Pembuatan Taman",
    href: "/layanan/pembuatan-taman",
  },
  {
    label: "Renovasi Taman",
    href: "/layanan/renovasi-taman",
  },
  {
    label: "Perawatan Taman",
    href: "/layanan/perawatan-taman",
  },
  {
    label: "Pemasangan Rumput",
    href: "/layanan/pemasangan-rumput",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const whatsappLink = `https://wa.me/${
    siteConfig.whatsappNumber
  }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <footer className="bg-[#19392D] text-white">

      {/* FOOTER MAIN */}
      <div className="container-site grid grid-cols-1 gap-10 py-12 sm:gap-12 sm:py-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-16">

        {/* BRAND & DESCRIPTION */}
        <div className="lg:col-span-1">

          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5D6A9] focus-visible:ring-offset-4 focus-visible:ring-offset-[#19392D]"
            aria-label={`${siteConfig.name}, kembali ke beranda`}
          >

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C5D6A9] text-xl font-black text-[#19392D]">
              SX
            </span>

            <span className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {siteConfig.name}
            </span>

          </Link>

          <p className="mt-5 max-w-sm text-base leading-7 text-[#E1EADF] sm:leading-8">
            {siteConfig.description}
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi kami melalui WhatsApp"
            className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#C5D6A9] px-5 py-3.5 text-base font-bold !text-[#19392D] transition duration-300 hover:bg-[#D7E4C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#19392D] sm:w-fit"
          >
            Hubungi melalui WhatsApp

            <span
              aria-hidden="true"
              className="text-xl"
            >
              →
            </span>

          </a>

        </div>

        {/* MAIN NAVIGATION */}
        <div>

          <h2 className="text-lg font-extrabold text-white sm:text-xl">
            Menu Utama
          </h2>

          <div className="mt-3 h-1 w-10 rounded-full bg-[#C5D6A9]" />

          <ul className="mt-5 space-y-2">

            {footerNavigation.map((item) => (
              <li key={item.href}>

                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-base text-[#E1EADF] transition-colors duration-200 hover:text-[#C5D6A9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5D6A9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#19392D]"
                >
                  {item.label}
                </Link>

              </li>
            ))}

          </ul>

        </div>

        {/* SERVICE NAVIGATION */}
        <div>

          <h2 className="text-lg font-extrabold text-white sm:text-xl">
            Layanan Kami
          </h2>

          <div className="mt-3 h-1 w-10 rounded-full bg-[#C5D6A9]" />

          <ul className="mt-5 space-y-2">

            {serviceNavigation.map((item) => (
              <li key={item.href}>

                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-base text-[#E1EADF] transition-colors duration-200 hover:text-[#C5D6A9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5D6A9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#19392D]"
                >
                  {item.label}
                </Link>

              </li>
            ))}

          </ul>

        </div>

        {/* CONTACT INFORMATION */}
        <div>

          <h2 className="text-lg font-extrabold text-white sm:text-xl">
            Informasi Kontak
          </h2>

          <div className="mt-3 h-1 w-10 rounded-full bg-[#C5D6A9]" />

          <div className="mt-5 space-y-6 text-base leading-7 text-[#E1EADF] sm:leading-8">

            {/* LOCATION */}
            <div>

              <p className="font-bold text-white">
                Lokasi Pelayanan
              </p>

              <p className="mt-1">
                {siteConfig.address}
              </p>

            </div>

            {/* WORKING HOURS */}
            <div>

              <p className="font-bold text-white">
                Jam Pelayanan
              </p>

              <p className="mt-1">
                {siteConfig.workingHours.weekdays}
              </p>

              <p>
                {siteConfig.workingHours.sunday}
              </p>

            </div>

            {/* EMAIL */}
            <div>

              <p className="font-bold text-white">
                Email
              </p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 inline-block break-all text-[#E1EADF] transition-colors duration-200 hover:text-[#C5D6A9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5D6A9]"
              >
                {siteConfig.email}
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/15">

        <div className="container-site flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm leading-6 text-[#D5E1D0] sm:text-base">
            © {currentYear} {siteConfig.name}. Semua hak dilindungi.
          </p>

          <p className="text-sm leading-6 text-[#D5E1D0] sm:text-base">
            Website jasa taman yang mudah dibaca dan digunakan.
          </p>

        </div>

      </div>

    </footer>
  );
}
