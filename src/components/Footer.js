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
    <footer className="bg-green-950 text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label={`${siteConfig.name}, kembali ke beranda`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-xl font-black text-green-950">
              SX
            </span>

            <span className="text-2xl font-black">{siteConfig.name}</span>
          </Link>

          <p className="mt-5 text-base leading-8 text-green-100">
            {siteConfig.description}
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-14 items-center justify-center rounded-xl bg-yellow-400 px-6 py-3 font-extrabold text-green-950 hover:bg-yellow-300"
          >
            Hubungi melalui WhatsApp
          </a>
        </div>

        <div>
          <h2 className="text-xl font-extrabold">Menu utama</h2>

          <ul className="mt-5 space-y-3">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-base text-green-100 hover:text-yellow-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-extrabold">Layanan</h2>

          <ul className="mt-5 space-y-3">
            {serviceNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-base text-green-100 hover:text-yellow-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-extrabold">Informasi kontak</h2>

          <div className="mt-5 space-y-5 text-base leading-8 text-green-100">
            <div>
              <p className="font-extrabold text-white">Lokasi pelayanan</p>
              <p>{siteConfig.address}</p>
            </div>

            <div>
              <p className="font-extrabold text-white">Jam pelayanan</p>
              <p>{siteConfig.workingHours.weekdays}</p>
              <p>{siteConfig.workingHours.sunday}</p>
            </div>

            <div>
              <p className="font-extrabold text-white">Email</p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all hover:text-yellow-300"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-green-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. Semua hak dilindungi.
          </p>

          <p>Website jasa taman yang mudah dibaca dan digunakan.</p>
        </div>
      </div>
    </footer>
  );
}
