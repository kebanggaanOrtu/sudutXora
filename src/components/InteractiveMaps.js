"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { siteConfig } from "../data/site";

const projectLocations = [
    {
        city: "Dharmasraya",
        province: "Sumatera Barat",
        lat: -1.066,
        lng: 101.62,
        total: 26,
        service: "Landscape & Construction",
    },
    {
        city: "Padang",
        province: "Sumatera Barat",
        lat: -0.947,
        lng: 100.417,
        total: 18,
        service: "Landscape Design",
    },
    {
        city: "Bukittinggi",
        province: "Sumatera Barat",
        lat: -0.305,
        lng: 100.37,
        total: 10,
        service: "Landscape",
    },
    {
        city: "Pekanbaru",
        province: "Riau",
        lat: 0.507,
        lng: 101.447,
        total: 8,
        service: "Garden Construction",
    },
    {
        city: "Jambi",
        province: "Jambi",
        lat: -1.61,
        lng: 103.61,
        total: 5,
        service: "Maintenance",
    },
    {
        city: "Palembang",
        province: "Sumatera Selatan",
        lat: -2.99,
        lng: 104.756,
        total: 9,
        service: "Landscape",
    },
];

export default function InteractiveMaps() {
    const mapContainer = useRef(null);
    const mapRef = useRef(null);

    const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber
        }?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

    useEffect(() => {
        let map = null;
        let isMounted = true;

        async function initMap() {
            try {
                // ==========================================
                // LOAD MAPLIBRE
                // ==========================================

                const module = await import("maplibre-gl");
                const maplibregl = module.default || module;

                const key =
                    process.env.NEXT_PUBLIC_MAPTILER_KEY;

                if (!key) {
                    console.error(
                        "❌ NEXT_PUBLIC_MAPTILER_KEY tidak ditemukan"
                    );
                    return;
                }

                if (
                    !mapContainer.current ||
                    !isMounted
                ) {
                    console.error(
                        "❌ Container map tidak ditemukan"
                    );
                    return;
                }

                // ==========================================
                // CREATE MAP
                // ==========================================

                map = new maplibregl.Map({
                    container: mapContainer.current,

                    center: [101.5, -1],

                    zoom: 5,

                    minZoom: 3,

                    maxZoom: 18,

                    style: {
                        version: 8,

                        sources: {
                            "maptiler-raster": {
                                type: "raster",

                                tiles: [
                                    `https://api.maptiler.com/maps/streets-v4/256/{z}/{x}/{y}.png?key=${key}`,
                                ],

                                tileSize: 256,

                                attribution:
                                    "© MapTiler © OpenStreetMap contributors",
                            },
                        },

                        layers: [
                            {
                                id: "maptiler-raster-layer",

                                type: "raster",

                                source: "maptiler-raster",

                                minzoom: 0,

                                maxzoom: 22,
                            },
                        ],
                    },
                });

                mapRef.current = map;

                // ==========================================
                // NAVIGATION
                // ==========================================

                map.addControl(
                    new maplibregl.NavigationControl({
                        showCompass: true,
                        showZoom: true,
                    }),
                    "top-right"
                );

                // ==========================================
                // MAP LOAD
                // ==========================================

                map.on("load", () => {
                    if (!isMounted) return;

                    const bounds =
                        new maplibregl.LngLatBounds();

                    // ======================================
                    // MARKERS
                    // ======================================

                    projectLocations.forEach(
                        (project) => {
                            bounds.extend([
                                project.lng,
                                project.lat,
                            ]);

                            // ------------------------------
                            // MARKER
                            // ------------------------------

                            const markerElement =
                                document.createElement(
                                    "div"
                                );

                            markerElement.className =
                                "custom-map-marker";

                            markerElement.setAttribute(
                                "aria-label",
                                `Lokasi proyek ${project.city}`
                            );

                            // ------------------------------
                            // POPUP
                            // ------------------------------

                            const popup =
                                new maplibregl.Popup({
                                    closeButton: true,
                                    closeOnClick: false,
                                    offset: 18,
                                    maxWidth: "300px",
                                }).setHTML(`
                                    <div class="map-popup">

                                        <div class="map-popup-title">

                                            <span class="map-popup-icon">
                                                📍
                                            </span>

                                            <div>
                                                <h3>
                                                    ${project.city}
                                                </h3>

                                                <p>
                                                    ${project.province}
                                                </p>
                                            </div>

                                        </div>

                                        <div class="map-popup-divider"></div>

                                        <div class="map-popup-row">

                                            <span>
                                                Project
                                            </span>

                                            <strong>
                                                ${project.total}
                                            </strong>

                                        </div>

                                        <div class="map-popup-row">

                                            <span>
                                                Layanan
                                            </span>

                                            <strong class="service">
                                                ${project.service}
                                            </strong>

                                        </div>

                                    </div>
                                `);

                            // ------------------------------
                            // ADD MARKER
                            // ------------------------------

                            new maplibregl.Marker({
                                element:
                                    markerElement,
                                anchor: "center",
                            })
                                .setLngLat([
                                    project.lng,
                                    project.lat,
                                ])
                                .setPopup(popup)
                                .addTo(map);
                        }
                    );

                    // ======================================
                    // FIT BOUNDS
                    // ======================================

                    if (!bounds.isEmpty()) {
                        map.fitBounds(bounds, {
                            padding: {
                                top: 70,
                                bottom: 70,
                                left: 70,
                                right: 70,
                            },

                            maxZoom: 7,

                            duration: 1000,
                        });
                    }

                    // ======================================
                    // RESIZE
                    // ======================================

                    setTimeout(() => {
                        if (map && isMounted) {
                            map.resize();
                        }
                    }, 300);
                });

                // ==========================================
                // MAP ERROR
                // ==========================================

                map.on("error", (event) => {
                    console.error(
                        "❌ MAP ERROR:",
                        event
                    );
                });
            } catch (error) {
                console.error(
                    "❌ GAGAL MEMUAT MAP:",
                    error
                );
            }
        }

        initMap();

        // ==========================================
        // WINDOW RESIZE
        // ==========================================

        const handleResize = () => {
            if (mapRef.current) {
                mapRef.current.resize();
            }
        };

        window.addEventListener(
            "resize",
            handleResize
        );

        // ==========================================
        // CLEANUP
        // ==========================================

        return () => {
            isMounted = false;

            window.removeEventListener(
                "resize",
                handleResize
            );

            if (map) {
                map.remove();
                map = null;
            }

            mapRef.current = null;
        };
    }, []);

    return (
        <>
            {/* =================================================
                SECTION
            ================================================= */}

            <section className="bg-[#F8F7F4] py-20 sm:py-24 lg:py-28">

                {/* =================================================
                    HEADING
                ================================================= */}

                <div className="container-site">

                    <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">

                        <span className="inline-flex rounded-full bg-[#EEF4EA] px-5 py-2 text-sm font-semibold text-[#203321]">
                            Area Pengerjaan
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-[#203321] sm:text-4xl md:text-5xl lg:text-6xl">

                            Jejak Proyek Kami

                            <br className="hidden sm:block" />

                            <span className="sm:hidden">
                                {" "}
                            </span>

                            di Berbagai Daerah Indonesia

                        </h2>

                        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-9">

                            SudutXora telah dipercaya mengerjakan
                            berbagai proyek landscape, taman,
                            arsitektur, hingga konstruksi di berbagai
                            kota di Indonesia.

                        </p>

                    </div>

                    {/* =================================================
                        MAP + INFORMATION
                    ================================================= */}

                    <div
                        className="overflow-hidden rounded-[28px] border border-[#DFE7DA] bg-white shadow-xl lg:grid lg:grid-cols-[3fr_1fr] lg:items-stretch"
                    >
                        {/* =================================================
        MAP AREA
    ================================================= */}

                        <div className="flex min-w-0 flex-col">

                            {/* MAP HEADER */}

                            <div className="shrink-0 border-b border-[#E8ECE5] px-6 py-3 sm:px-7 sm:py-4">

                                <div className="flex items-center justify-between gap-4">

                                    <div>

                                        <h3 className="text-xl font-bold text-[#203321] sm:text-2xl">
                                            Persebaran Lokasi Proyek
                                        </h3>

                                        <p className="mt-1.5 text-sm leading-6 text-gray-600 sm:text-base">
                                            Klik setiap titik untuk
                                            melihat informasi proyek.
                                        </p>

                                    </div>

                                    <div className="hidden shrink-0 rounded-full bg-[#EEF4EA] px-4 py-2 text-sm font-medium text-[#203321] md:block">
                                        {projectLocations.length} Lokasi
                                    </div>

                                </div>

                            </div>

                            {/* MAP */}

                            <div
                                ref={mapContainer}
                                className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[470px]"
                            />

                        </div>


                        {/* =================================================
        INFORMATION SIDEBAR
    ================================================= */}

                        <div
                            className="flex flex-col border-t border-[#E3E8E0] lg:h-full lg:border-l lg:border-t-0"
                        >

                            {/* =================================================
            TOTAL PROJECT
        ================================================= */}

                            <div className="flex-1 border-b border-[#E8ECE5] p-5 sm:p-6 xl:p-4">

                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E7A69]">
                                    Total Project
                                </p>

                                <h3 className=" text-3xl font-black text-[#203321] sm:text-4xl xl:text-4xl">
                                    250+
                                </h3>

                                <p className=" text-sm leading-6 text-gray-600">
                                    Berbagai proyek landscape,
                                    taman, arsitektur, interior,
                                    dan konstruksi.
                                </p>

                            </div>


                            {/* =================================================
            KOTA
        ================================================= */}

                            <div className="flex-1 border-b border-[#E8ECE5] p-5 sm:p-6 xl:p-4">

                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E7A69]">
                                    Kota
                                </p>

                                <h3 className=" text-3xl font-black text-[#203321] sm:text-4xl xl:text-4xl">
                                    18+
                                </h3>

                                <p className=" text-sm leading-6 text-gray-600">
                                    Proyek tersebar di berbagai
                                    kota di Pulau Sumatera.
                                </p>

                            </div>

                            {/* =================================================
            CTA
        ================================================= */}

                            <div
                                className="flex flex-1 flex-col justify-between bg-[#203321] p-5 text-white sm:p-6 xl:p-4"
                            >

                                <div>

                                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-green-100">
                                        Siap Membantu
                                    </span>

                                    <h3 className="mt-3 text-xl font-bold xl:text-2xl">
                                        Proyek Anda Berikutnya?
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-green-100">
                                        Kami siap membantu mulai dari
                                        konsultasi, desain, pembangunan
                                        hingga maintenance.
                                    </p>

                                </div>

                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold !text-[#203321] transition duration-300 hover:-translate-y-1 hover:bg-[#F4F5F1]"
                                >
                                    Konsultasi Sekarang
                                </a>

                            </div>

                        </div>

                    </div>

                    {/* =================================================
                        AREA LAYANAN
                    ================================================= */}

                    <div className="mt-6 rounded-[28px] border border-[#E3E8E0] bg-white p-6 shadow-sm sm:p-6">

                        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                            <div>

                                <h3 className="text-xl font-bold text-[#203321] sm:text-2xl">
                                    Area Layanan
                                </h3>

                                <p className="mt-1.5 text-sm leading-6 text-gray-600">
                                    Beberapa area yang telah menjadi
                                    lokasi pengerjaan proyek kami.
                                </p>

                            </div>

                            <div className="flex flex-wrap gap-2">

                                {[
                                    "Padang",
                                    "Dharmasraya",
                                    "Bukittinggi",
                                    "Solok",
                                    "Payakumbuh",
                                    "Pekanbaru",
                                    "Jambi",
                                    "Palembang",
                                ].map((city) => (
                                    <span
                                        key={city}
                                        className="rounded-full bg-[#EEF4EA] px-3.5 py-2 text-xs font-medium text-[#203321] sm:px-4 sm:text-sm"
                                    >
                                        {city}
                                    </span>
                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =================================================
                MAP STYLE
            ================================================= */}

            <style jsx global>{`

                /* ==========================================
                   MARKER
                ========================================== */

                .custom-map-marker {
                    width: 20px;
                    height: 20px;

                    background: #203321;

                    border: 3px solid white;

                    border-radius: 9999px;

                    cursor: pointer;

                    box-shadow:
                        0 8px 25px
                        rgba(32, 51, 33, 0.35);

                    animation:
                        mapMarkerPulse 2s infinite;

                    transition:
                        transform 0.3s ease;
                }

                .custom-map-marker:hover {
                    transform: scale(1.3);
                }


                /* ==========================================
                   PULSE
                ========================================== */

                @keyframes mapMarkerPulse {

                    0% {
                        box-shadow:
                            0 0 0 0
                            rgba(32, 51, 33, 0.45);
                    }

                    70% {
                        box-shadow:
                            0 0 0 14px
                            rgba(32, 51, 33, 0);
                    }

                    100% {
                        box-shadow:
                            0 0 0 0
                            rgba(32, 51, 33, 0);
                    }

                }


                /* ==========================================
                   POPUP
                ========================================== */

                .maplibregl-popup {
                    max-width: 300px !important;
                }

                .maplibregl-popup-content {
                    padding: 0 !important;

                    border-radius: 18px;

                    overflow: hidden;

                    box-shadow:
                        0 15px 40px
                        rgba(0, 0, 0, 0.16);

                    font-family: inherit;
                }

                .maplibregl-popup-tip {
                    border-top-color: white !important;
                }


                /* ==========================================
                   POPUP CONTENT
                ========================================== */

                .map-popup {
                    min-width: 235px;

                    padding: 18px;
                }

                .map-popup-title {
                    display: flex;

                    align-items: flex-start;

                    gap: 10px;
                }

                .map-popup-icon {
                    display: flex;

                    align-items: center;

                    justify-content: center;

                    width: 32px;

                    height: 32px;

                    flex-shrink: 0;

                    border-radius: 10px;

                    background: #eef4ea;

                    font-size: 15px;
                }

                .map-popup-title h3 {
                    margin: 0;

                    color: #203321;

                    font-size: 17px;

                    line-height: 1.3;

                    font-weight: 700;
                }

                .map-popup-title p {
                    margin: 3px 0 0;

                    color: #777;

                    font-size: 12px;

                    line-height: 1.4;
                }

                .map-popup-divider {
                    height: 1px;

                    margin: 14px 0;

                    background: #e8ece5;
                }

                .map-popup-row {
                    display: flex;

                    align-items: flex-start;

                    justify-content: space-between;

                    gap: 20px;

                    margin-bottom: 9px;

                    font-size: 13px;
                }

                .map-popup-row:last-child {
                    margin-bottom: 0;
                }

                .map-popup-row span {
                    color: #777;
                }

                .map-popup-row strong {
                    color: #203321;

                    font-weight: 700;

                    text-align: right;
                }

                .map-popup-row strong.service {
                    max-width: 145px;
                }


                /* ==========================================
                   NAVIGATION
                ========================================== */

                .maplibregl-ctrl-group {
                    overflow: hidden;

                    border: none !important;

                    border-radius: 14px !important;

                    box-shadow:
                        0 10px 30px
                        rgba(0, 0, 0, 0.12) !important;
                }

                .maplibregl-ctrl-group button {
                    width: 38px !important;

                    height: 38px !important;
                }


                /* ==========================================
                   MOBILE
                ========================================== */

                @media (max-width: 1023px) {

                    .maplibregl-ctrl-top-right {
                        top: 12px;

                        right: 12px;
                    }

                }


                @media (max-width: 640px) {

                    .maplibregl-ctrl-group button {
                        width: 34px !important;

                        height: 34px !important;
                    }

                    .maplibregl-popup {
                        max-width:
                            calc(100vw - 30px)
                            !important;
                    }

                    .map-popup {
                        min-width: 210px;

                        padding: 15px;
                    }

                    .map-popup-title h3 {
                        font-size: 16px;
                    }

                    .map-popup-row {
                        font-size: 12px;
                    }

                }

            `}</style>
        </>
    );
}