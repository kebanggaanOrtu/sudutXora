"use client";

import { useState } from "react";
import faqs from "@/data/faqs";

export default function Faq() {
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 4);

  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-label">FAQ</p>

          <h2 className="section-title">
            Architecture, Landscape & Construction
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Temukan jawaban atas beberapa pertanyaan yang sering ditanyakan
            mengenai layanan, proses, dan pekerjaan yang kami tangani.
          </p>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 md:grid-cols-2">
          {visibleFaqs.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-2xl border border-gray-200 bg-gray-50 transition hover:border-green-300 hover:bg-green-50/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-extrabold text-gray-900 sm:px-6 sm:py-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-700 transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>

              <div className="px-5 pb-5 sm:px-6">
                <p className="border-t border-gray-200 pt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

        {/* LIHAT SELENGKAPNYA */}
        {faqs.length > 4 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-full border border-green-700 px-5 py-2.5 text-sm font-extrabold text-green-800 transition hover:bg-green-700 hover:text-white sm:text-base"
            >
              {showAll ? "Tampilkan lebih sedikit ↑" : "Lihat selengkapnya →"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}