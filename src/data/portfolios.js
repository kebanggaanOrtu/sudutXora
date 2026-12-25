// export const portfolios = [
//   {
//     id: 1,

//     slug: "taman-minimalis-rumah-batam",

//     title: "Taman Minimalis Rumah Tinggal",

//     location: "Batam Center",

//     category: "Taman Minimalis",

//     image: "/images/portfolios/taman-1.jpg",

//     description:
//       "Pembuatan taman minimalis pada halaman depan rumah dengan kombinasi rumput, tanaman hias, dan batu koral. Konsep dibuat sederhana agar taman mudah dibersihkan dan dirawat.",

//     features: [
//       "Rumput taman",
//       "Tanaman hias",
//       "Batu koral",
//       "Konsep mudah dirawat",
//     ],
//   },

//   {
//     id: 2,

//     slug: "taman-tropis-bengkong",

//     title: "Taman Tropis Modern",

//     location: "Bengkong",

//     category: "Taman Tropis",

//     image: "/images/portfolios/taman-2.jpg",

//     description:
//       "Penataan taman tropis dengan tanaman berdaun hijau yang memberikan kesan sejuk. Susunan tanaman dibuat tidak terlalu padat agar tetap mudah dirawat.",

//     features: [
//       "Tanaman tropis",
//       "Area hijau",
//       "Penataan berlapis",
//       "Tampilan sejuk",
//     ],
//   },

//   {
//     id: 3,

//     slug: "taman-kering-batam-center",

//     title: "Taman Kering Halaman Depan",

//     location: "Batam Center",

//     category: "Taman Kering",

//     image: "/images/portfolios/taman-3.jpg",

//     description:
//       "Taman kering menggunakan batu koral dan tanaman yang tahan terhadap cuaca panas. Desain cocok untuk pelanggan yang menginginkan perawatan lebih ringan.",

//     features: [
//       "Batu koral",
//       "Tanaman tahan panas",
//       "Perawatan ringan",
//       "Cocok untuk lahan kecil",
//     ],
//   },

//   {
//     id: 4,

//     slug: "taman-belakang-rumah-sekupang",

//     title: "Taman Belakang Rumah",

//     location: "Sekupang",

//     category: "Taman Rumah",

//     image: "/images/portfolios/taman-4.jpg",

//     description:
//       "Penataan taman belakang rumah menjadi area hijau yang nyaman untuk bersantai bersama keluarga. Konsep dibuat terbuka agar area terasa lebih luas.",

//     features: [
//       "Area bersantai",
//       "Rumput hijau",
//       "Tanaman pinggir",
//       "Konsep terbuka",
//     ],
//   },

//   {
//     id: 5,

//     slug: "taman-area-kantor-nagoya",

//     title: "Taman Area Kantor",

//     location: "Nagoya",

//     category: "Taman Kantor",

//     image: "/images/portfolios/taman-5.jpg",

//     description:
//       "Pembuatan taman pada area kantor untuk memberikan suasana yang lebih segar dan nyaman bagi pekerja serta pengunjung.",

//     features: [
//       "Tanaman area kantor",
//       "Penataan rapi",
//       "Mudah dirawat",
//       "Tampilan profesional",
//     ],
//   },

//   {
//     id: 6,

//     slug: "taman-depan-rumah-batu-aji",

//     title: "Taman Depan Rumah",

//     location: "Batu Aji",

//     category: "Taman Rumah",

//     image: "/images/portfolios/taman-6.jpg",

//     description:
//       "Pemanfaatan halaman depan rumah menjadi taman sederhana dengan rumput, tanaman hias, dan jalur pijakan.",

//     features: [
//       "Jalur pijakan",
//       "Rumput taman",
//       "Tanaman hias",
//       "Konsep sederhana",
//     ],
//   },

//   {
//     id: 7,

//     slug: "renovasi-taman-rumah-nongsa",

//     title: "Renovasi Taman Rumah",

//     location: "Nongsa",

//     category: "Renovasi Taman",

//     image: "/images/portfolios/taman-7.jpg",

//     description:
//       "Renovasi taman lama dengan membersihkan tanaman yang terlalu lebat, mengganti tanaman rusak, dan menata ulang area taman.",

//     features: [
//       "Pemangkasan tanaman",
//       "Penggantian tanaman",
//       "Pembersihan taman",
//       "Penataan ulang",
//     ],
//   },

//   {
//     id: 8,

//     slug: "taman-minimalis-ruko-batam",

//     title: "Taman Minimalis Area Ruko",

//     location: "Lubuk Baja",

//     category: "Taman Tempat Usaha",

//     image: "/images/portfolios/taman-8.jpg",

//     description:
//       "Penataan taman kecil di depan ruko untuk memberikan tampilan yang lebih menarik tanpa mengganggu akses pelanggan.",

//     features: [
//       "Tidak mengganggu akses",
//       "Tanaman berukuran kecil",
//       "Perawatan sederhana",
//       "Tampilan rapi",
//     ],
//   },

//   {
//     id: 9,

//     slug: "pemasangan-rumput-halaman-rumah",

//     title: "Pemasangan Rumput Halaman Rumah",

//     location: "Tiban",

//     category: "Pemasangan Rumput",

//     image: "/images/portfolios/taman-9.jpg",

//     description:
//       "Pemasangan rumput baru pada halaman rumah dengan proses pembersihan, perataan tanah, dan penataan rumput agar tumbuh lebih merata.",

//     features: [
//       "Persiapan lahan",
//       "Perataan tanah",
//       "Pemasangan rumput",
//       "Arahan penyiraman",
//     ],
//   },
// ];

// export function getPortfolioBySlug(slug) {
//   return portfolios.find((portfolio) => portfolio.slug === slug);
// }

export const portfolios = [
  {
    id: 1,
    slug: "taman-rumah-tropis",
    title: "Taman Rumah Tropis",
    category: "Landscape Design",
    location: "Padang, Sumatera Barat",

    image: "/images/portfolio/taman-utama.jpg",

    images: [
      "/images/portfolio/taman-utama.jpg",
      "/images/portfolio/taman-1.jpg",
      "/images/portfolio/taman-2.jpg",
      "/images/portfolio/taman-3.jpg",
      "/images/portfolio/taman-4.jpg",
    ],
  },

  {
    id: 2,
    slug: "taman-minimalis-modern",
    title: "Taman Minimalis Modern",
    category: "Landscape Design",
    location: "Padang, Sumatera Barat",

    image: "/images/portfolio/taman-minimalis.jpg",

    images: [
      "/images/portfolio/taman-minimalis.jpg",
      "/images/portfolio/minimalis-1.jpg",
      "/images/portfolio/minimalis-2.jpg",
    ],
  },

  {
    id: 3,
    slug: "landscape-area-komersial",
    title: "Landscape Area Komersial",
    category: "Landscape Project",
    location: "Sumatera Barat",

    image: "/images/portfolio/landscape-komersial.jpg",

    images: [
      "/images/portfolio/landscape-komersial.jpg",
      "/images/portfolio/komersial-1.jpg",
      "/images/portfolio/komersial-2.jpg",
    ],
  },
];