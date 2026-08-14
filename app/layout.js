import "./globals.css";

import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import { siteConfig } from "../src/data/site";

export const metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: `${siteConfig.name} | Jasa Taman Profesional`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  keywords: [
    "jasa taman",
    "pembuatan taman",
    "perawatan taman",
    "renovasi taman",
    "taman rumah",
    "tukang taman",
  ],

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  openGraph: {
    title: `${siteConfig.name} | Jasa Taman Profesional`,
    description: siteConfig.description,
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>

        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}