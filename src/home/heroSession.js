import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    <section className="relative overflow-hidden bg-[#F8F7F4]">

        {/* Background Image */}
        <div className="absolute inset-0">

            <Image
                src="/images/hero-taman.jpg"
                alt="Hero SudutXora"
                fill
                priority
                className="object-cover object-right opacity-15"
                sizes="100vw"
            />

        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F4] via-[#F8F7F4]/95 to-[#F8F7F4]/40" />

        {/* Decoration */}
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#D9E5D5]/40 blur-3xl"></div>

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-[#EEF4EA] blur-3xl"></div>

        <div className="container-site relative z-10">

            <div className="grid min-h-screen items-center gap-16 py-20 lg:grid-cols-2">

                {/* LEFT */}

                <div>

                    {/* Badge */}

                    <span className="inline-flex items-center rounded-full border border-[#D6E2D3] bg-white px-5 py-2 text-sm font-semibold text-[#203321] shadow-sm">

                        🌿 Landscape • Architecture • Interior

                    </span>

                    {/* Heading */}

                    <h1 className="mt-8 text-5xl font-black leading-[1.05] text-[#203321] sm:text-6xl lg:text-7xl xl:text-8xl">

                        Mewujudkan
                        <br />

                        <span className="text-[#486447]">
                            Ruang Hijau
                        </span>

                        <br />

                        Berkualitas

                    </h1>

                    {/* Description */}

                    <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-600">

                        SudutXora menghadirkan solusi profesional dalam bidang
                        <strong className="text-[#203321]">
                            {" "}Landscape,
                            Architecture,
                            Interior,
                            Urban Planning,
                            Construction,
                            Supplier,
                        </strong>

                        serta layanan perawatan taman yang dirancang sesuai kebutuhan
                        dengan mengutamakan kualitas, estetika, dan keberlanjutan.

                    </p>

                    {/* Button */}

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
            rounded-2xl
            bg-[#203321]
            px-8
            py-4
            text-center
            font-semibold
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#2F4731]
            "
                        >

                            Konsultasi Sekarang

                        </a>

                        <Link
                            href="/portofolio"
                            className="
            rounded-2xl
            border-2
            border-[#203321]
            px-8
            py-4
            text-center
            font-semibold
            text-[#203321]
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#203321]
            hover:text-white
            "
                        >

                            Lihat Portofolio

                        </Link>

                    </div>

                    {/* Statistics */}

                    <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">

                        <div className="rounded-3xl border border-[#E4E8E2] bg-white p-6 shadow-sm">

                            <h3 className="text-4xl font-black text-[#203321]">

                                250+

                            </h3>

                            <p className="mt-2 text-sm text-gray-500">

                                Project

                            </p>

                        </div>

                        <div className="rounded-3xl border border-[#E4E8E2] bg-white p-6 shadow-sm">

                            <h3 className="text-4xl font-black text-[#203321]">

                                150+

                            </h3>

                            <p className="mt-2 text-sm text-gray-500">

                                Client

                            </p>

                        </div>

                        <div className="rounded-3xl border border-[#E4E8E2] bg-white p-6 shadow-sm">

                            <h3 className="text-4xl font-black text-[#203321]">

                                12+

                            </h3>

                            <p className="mt-2 text-sm text-gray-500">

                                Kota

                            </p>

                        </div>

                        <div className="rounded-3xl border border-[#E4E8E2] bg-white p-6 shadow-sm">

                            <h3 className="text-4xl font-black text-[#203321]">

                                8+

                            </h3>

                            <p className="mt-2 text-sm text-gray-500">

                                Tahun

                            </p>

                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="relative mx-auto w-full max-w-2xl">

                    {/* Background Decoration */}
                    <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-[#DCE8D8] blur-2xl"></div>

                    {/* Main Image */}
                    <div className="relative overflow-hidden rounded-[36px] border-8 border-white shadow-[0_30px_80px_rgba(0,0,0,.15)]">

                        <Image
                            src="/images/hero-taman-samping.jpg"
                            alt="Hasil proyek SudutXora"
                            width={720}
                            height={900}
                            className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[680px]"
                            priority
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#203321]/30 via-transparent to-transparent"></div>

                    </div>

                    {/* Floating Achievement Card */}
                    <div className="absolute -bottom-8 left-6 right-6 rounded-[30px] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,.15)] backdrop-blur">

                        <div className="flex items-center justify-between border-b border-gray-200 pb-5">

                            <div>

                                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
                                    Pencapaian
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#203321]">
                                    Dipercaya Berbagai Klien
                                </h3>

                            </div>

                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#203321] text-3xl text-white">
                                🏆
                            </div>

                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-4">

                            <div className="text-center">

                                <h4 className="text-3xl font-black text-[#203321]">
                                    250+
                                </h4>

                                <p className="mt-1 text-sm text-gray-500">
                                    Project
                                </p>

                            </div>

                            <div className="text-center border-x border-gray-200">

                                <h4 className="text-3xl font-black text-[#203321]">
                                    98%
                                </h4>

                                <p className="mt-1 text-sm text-gray-500">
                                    Kepuasan
                                </p>

                            </div>

                            <div className="text-center">

                                <h4 className="text-3xl font-black text-[#203321]">
                                    15+
                                </h4>

                                <p className="mt-1 text-sm text-gray-500">
                                    Kota
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Floating Trusted Badge */}
                    <div className="absolute left-6 top-8 rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#203321] text-xl text-white">
                                ⭐
                            </div>

                            <div>

                                <p className="text-xs uppercase tracking-widest text-gray-500">
                                    Trusted
                                </p>

                                <h4 className="font-bold text-[#203321]">
                                    150+ Happy Clients
                                </h4>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center">

            <span className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                Scroll Down
            </span>

            <div className="flex h-12 w-7 justify-center rounded-full border-2 border-[#203321]">

                <div className="mt-2 h-3 w-1 animate-bounce rounded-full bg-[#203321]"></div>

            </div>

        </div>

    </section>
}