import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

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
    href: "/Reviews",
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
    label: "FaQ",
    href: "/faq",
  },
];

export default function Header() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber
    }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E1DA] bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="container-site flex h-16 items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-4"
          aria-label={`${siteConfig.name}, kembali ke beranda`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2B301D] text-xl font-black text-white shadow-md transition duration-300 group-hover:scale-105">
            SX
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-wide text-[#2B301D]">
              {siteConfig.name}
            </h1>

            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#777462]">
              Architecture • Landscape • Urban
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navigasi utama"
        >
          {navigation.map((item) => (
            <Link 
              key={item.href}
              href={item.href}
              className="
                relative
                py-2
                text-[15px]
                font-semibold
                text-[#4F4A43]
                transition-all
                duration-300
                hover:text-[#2B301D]

                after:absolute
                after:left-0
                after:bottom-0
                after:h-[2px]
                after:w-full
                after:origin-center
                after:scale-x-0
                after:bg-[#2B301D]
                after:transition-transform
                after:duration-300

                hover:after:scale-x-100
              "
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* WhatsApp Icon */}
        <div className="hidden lg:flex items-center hover:text-white">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-[#2B301D]
              text-[#2B301D]
              transition-all
              duration-300
              hover:bg-[#2B301D]
              hover:text-white
              hover:shadow-lg
            "
          >
            <FaWhatsapp size={22} />
          </a>
        </div>

        {/* Mobile Menu */}
        <details className="group relative lg:hidden">
          <summary
            className="
              flex
              h-12
              w-12
              cursor-pointer
              list-none
              items-center
              justify-center
              rounded-xl
              border
              border-[#E5E1DA]
              text-[#2B301D]
              transition
              hover:bg-[#F8F6F2]
            "
          >
            <span className="sr-only">Menu</span>

            <svg
              className="h-6 w-6 group-open:hidden"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>

            <svg
              className="hidden h-6 w-6 group-open:block"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </svg>
          </summary>

          <div
            className="
              absolute
              right-0
              top-16
              w-80
              overflow-hidden
              rounded-2xl
              border
              border-[#E5E1DA]
              bg-white
              shadow-xl
            "
          >
            <nav className="flex flex-col p-4 ">

              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    rounded-xl
                    px-4
                    py-3
                    font-semibold
                    text-[#4F4A43]
                    transition
                    hover:bg-[#F8F6F2]
                    hover:text-[#2B301D]
                  "
                >
                  {item.label}
                </Link>
              ))}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                mt-4
                flex
                items-center
                justify-center  
                gap-2
                rounded-xl
                bg-[#2B301D]
                px-4
                py-3
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-[#3A422A]
                hover:text-white
              "
              >
                <FaWhatsapp className="text-xl text-white" />
                <span className="text-white">WhatsApp</span>
              </a>

            </nav>
          </div>
        </details>

      </div>
    </header>
  );
}