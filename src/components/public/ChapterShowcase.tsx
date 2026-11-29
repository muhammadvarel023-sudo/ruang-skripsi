"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface ChapterShowcaseProps {
  onJumpToChapter: (chapterIndex: number) => void;
}

const METHODS = [
  {
    id: "studi-kasus",
    label: "Studi Kasus",
    shortDesc:
      "Menggali satu kasus atau peristiwa komunikasi secara mendalam dan kontekstual.",
    chapterIndex: 2,
    focus:
      "Dinamika peristiwa, strategi, atau fenomena komunikasi pada satu objek kasus nyata.",
    data: "Wawancara informan kunci, dokumen internal, dan observasi lapangan.",
    output:
      "Batasan kasus jelas, proposisi riset, dan strategi triangulasi sumber.",
  },
  {
    id: "fenomenologi",
    label: "Fenomenologi",
    shortDesc:
      "Memahami pengalaman sadar serta pemaknaan personal informan terhadap sebuah realitas.",
    chapterIndex: 2,
    focus:
      "Makna subjektif dan pengalaman hidup informan dalam konteks komunikasi.",
    data: "Wawancara mendalam terbuka dan refleksi pengalaman informan.",
    output:
      "Kriteria informan relevan, konsep bracketing, dan alur reduksi makna.",
  },
  {
    id: "semiotika",
    label: "Semiotika",
    shortDesc:
      "Membaca tanda, simbol visual, pesan tersembunyi, dan mitos budaya pada teks media.",
    chapterIndex: 2,
    focus:
      "Representasi makna melalui tanda verbal maupun visual dalam produk media.",
    data: "Potongan adegan film, iklan, poster, atau konten media digital terpilih.",
    output:
      "Unit analisis visual terstruktur (Barthes, Peirce, atau Saussure).",
  },
  {
    id: "wacana",
    label: "Analisis Wacana",
    shortDesc:
      "Membongkar ideologi, relasi kuasa, atau pembingkaian narasi di media massa dan digital.",
    chapterIndex: 2,
    focus:
      "Cara bahasa dan teks membentuk konstruksi sosial serta sudut pandang publik.",
    data: "Artikel berita, naskah pidato, atau utas percakapan media sosial berpola.",
    output:
      "Matriks teks, kognisi sosial, dan konteks (Van Dijk, Fairclough, atau Entman).",
  },
  {
    id: "netnografi",
    label: "Netnografi",
    shortDesc:
      "Meneliti interaksi budaya, norma, dan perilaku komunitas yang hidup di ruang digital.",
    chapterIndex: 2,
    focus:
      "Pola interaksi simbolik, identitas, dan budaya partisipatif di platform daring.",
    data: "Arsip percakapan komunitas, observasi digital, dan wawancara anggota.",
    output:
      "Pemetaan komunitas digital, etika observasi, dan kategorisasi temuan.",
  },
  {
    id: "deskriptif",
    label: "Deskriptif Kualitatif",
    shortDesc:
      "Memetakan alur strategi komunikasi, kampanye PR, atau implementasi program secara utuh.",
    chapterIndex: 2,
    focus:
      "Gambaran menyeluruh mengenai perencanaan, pelaksanaan, dan evaluasi komunikasi.",
    data: "Wawancara tim pelaksana, arsip program, dan dokumentasi kampanye.",
    output:
      "Kategorisasi tema yang rapi dan selaras langsung dengan rumusan masalah.",
  },
];

export function ChapterShowcase({ onJumpToChapter }: ChapterShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = METHODS[activeIndex];

  return (
    <section
      id="eksplorasi"
      className="scroll-mt-20 border-t border-rule bg-paper py-16 sm:py-24"
    >
      <div className="container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Intro & Editorial Method Index */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-ink">
              Enam pendekatan kualitatif yang bisa kita bedah.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">
              Pilih tradisi yang paling dekat dengan topik komunikasimu untuk
              melihat fokus kajian, sumber data, dan hasil sesinya.
            </p>

            <div
              role="tablist"
              aria-label="Pilihan pendekatan kualitatif"
              className="mt-7 divide-y divide-rule border-y border-rule"
            >
              {METHODS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative flex w-full items-center justify-between py-3.5 pl-4 pr-2 text-left text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      active
                        ? "text-accent"
                        : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="methodActiveBar"
                        transition={APPLE_SPRING}
                        className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-accent"
                      />
                    )}
                    <span>{item.label}</span>
                    <span
                      className={`text-xs font-normal ${
                        active ? "text-accent" : "text-muted"
                      }`}
                    >
                      {active ? "Dipilih" : "Lihat"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Single-Surface Editorial Specimen Sheet (zero nested colored cards) */}
          <div className="lg:col-span-7">
            <div className="surface-card overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: APPLE_EASE }}
                >
                  <div className="border-b border-rule px-6 py-6 sm:px-8">
                    <p className="text-xs font-semibold text-accent">
                      Tradisi penelitian kualitatif
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-semibold text-ink">
                      {current.label}
                    </h3>
                    <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-ink-2">
                      {current.shortDesc}
                    </p>
                  </div>

                  <dl className="divide-y divide-rule px-6 sm:px-8">
                    <div className="grid gap-2 py-5 sm:grid-cols-12">
                      <dt className="text-xs font-semibold text-ink sm:col-span-4">
                        Fokus utama
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-2 sm:col-span-8">
                        {current.focus}
                      </dd>
                    </div>

                    <div className="grid gap-2 py-5 sm:grid-cols-12">
                      <dt className="text-xs font-semibold text-ink sm:col-span-4">
                        Sumber data
                      </dt>
                      <dd className="text-sm leading-relaxed text-ink-2 sm:col-span-8">
                        {current.data}
                      </dd>
                    </div>

                    <div className="grid gap-2 py-5 sm:grid-cols-12">
                      <dt className="text-xs font-semibold text-accent sm:col-span-4">
                        Output sesi
                      </dt>
                      <dd className="text-sm font-medium leading-relaxed text-ink sm:col-span-8">
                        {current.output}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule bg-paper-3/50 px-6 py-5 sm:px-8">
                    <p className="text-xs text-ink-2">
                      Masih bingung menentukan pendekatan yang paling pas dengan datamu?
                    </p>
                    <a
                      href="#layanan"
                      onClick={() => onJumpToChapter(current.chapterIndex)}
                      className="btn-primary text-sm"
                    >
                      Lihat Paket Bab 3
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
