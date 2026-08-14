import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <main
      id="konten-utama"
      className="flex min-h-[70vh] items-center bg-gray-50 py-20"
    >
      <div className="container-site text-center">
        <p className="text-7xl font-black text-green-200">404</p>

        <h1 className="mt-4 text-4xl font-extrabold text-gray-950">
          Halaman tidak ditemukan
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-xl leading-9 text-gray-600">
          Maaf, halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau
          alamatnya tidak tepat.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/" className="button-primary">
            Kembali ke beranda
          </Link>

          <Link href="/layanan" className="button-secondary">
            Lihat layanan
          </Link>
        </div>
      </div>
    </main>
  );
}
