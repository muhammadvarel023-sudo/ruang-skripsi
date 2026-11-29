"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import type { CategoryDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface HeroProps {
  categories: CategoryDTO[];
  onOpenMatcher: () => void;
  onSelectChapterFromHero: (chapterIndex: number) => void;
}

const DRAFT_EXAMPLES = [
  {
    id: "bab-1",
    tabLabel: "Bab 1: Fenomena",
    chapterIndex: 0,
    context: "Contoh kasus Public Relations",
    draftBefore: "Strategi Public Relations brand lokal di media sosial.",
    draftAfter:
      "Strategi komunikasi krisis Public Relations brand lokal menghadapi boikot di TikTok melalui pendekatan studi kasus.",
    mentorNote:
      "Topik awal terlalu luas. Kita kerucutkan ke satu kasus krisis nyata agar rumusan masalah dan batasan riset langsung tajam saat pengajuan ACC.",
    deliverables: [
      "2 opsi judul kualitatif siap ajukan",
      "Rumusan masalah terfokus",
      "Mini outline 1 halaman",
    ],
  },
  {
    id: "bab-2",
    tabLabel: "Bab 2: Teori & Gap",
    chapterIndex: 1,
    context: "Pemetaan literatur komunikasi",
    draftBefore:
      "Menggunakan teori komunikasi organisasi dengan ringkasan jurnal yang berdiri sendiri.",
    draftAfter:
      "Memetakan Situational Crisis Communication Theory (SCCT) bersama matriks 5 jurnal terbaru untuk menunjukkan celah penelitian.",
    mentorNote:
      "Tinjauan pustaka bukan sekadar menumpuk definisi. Kita sambungkan grand theory, riset terdahulu, dan alur kerangka pemikiran secara runtut.",
    deliverables: [
      "Matriks riset terdahulu",
      "Identifikasi research gap jelas",
      "Bagan kerangka pemikiran",
    ],
  },
  {
    id: "bab-3",
    tabLabel: "Bab 3: Metode",
    chapterIndex: 2,
    context: "Rancangan desain kualitatif",
    draftBefore:
      "Penelitian deskriptif kualitatif dengan wawancara beberapa narasumber.",
    draftAfter:
      "Studi kasus konstruktivis dengan kriteria informan kunci (PR Manager dan publik terdampak), kisi wawancara, serta triangulasi sumber.",
    mentorNote:
      "Paradigma, tradisi kualitatif, unit analisis, dan teknik keabsahan data harus saling mengunci dengan rumusan masalah di Bab 1.",
    deliverables: [
      "Kisi panduan wawancara",
      "Kriteria informan & unit analisis",
      "Strategi triangulasi data",
    ],
  },
];

export function Hero({
  categories,
  onOpenMatcher,
  onSelectChapterFromHero,
}: HeroProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = DRAFT_EXAMPLES[stepIdx];
  const currentCat = categories[current.chapterIndex] ?? categories[0];

  const lowestPrice = currentCat?.packages.length
    ? Math.min(
        ...currentCat.packages.map((p) =>
          p.discountPrice && p.discountPrice < p.price
            ? p.discountPrice
            : p.price
        )
      )
    : 0;

  return (
    <section className="relative overflow-x-clip bg-paper pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left editorial headline & direct actions */}
          <div className="lg:col-span-5">
            <h1 className="font-display text-ink">
              Skripsi nggak harus kamu hadapi sendirian.
            </h1>

            <p className="lead mt-5 text-ink-2">
              Pendampingan 1-on-1 skripsi kualitatif Public Relations dan
              seluruh peminatan Ilmu Komunikasi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={onOpenMatcher}
                whileTap={{ scale: 0.985 }}
                transition={APPLE_SPRING}
                className="btn-primary px-6"
              >
                Bantu Pilih Paket
              </motion.button>

              <a href="#layanan" className="btn-quiet px-5">
                Lihat Daftar Harga
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              Pendampingan akademik modular per bab, bukan jasa joki. Tarif flat untuk
              seluruh kampus di Bandung dengan opsi DP 50%.
            </p>
          </div>

          {/* Right Signature Moment: Interactive Thesis Draft Annotator */}
          <div className="lg:col-span-7">
            <div
              className="surface-elevated overflow-hidden"
              aria-label="Contoh lembar bedah draft skripsi kualitatif"
            >
              {/* Manuscript Header + Tab Rail */}
              <div className="flex flex-col justify-between gap-3 border-b border-rule bg-paper-3/65 px-5 pt-4 sm:flex-row sm:items-end sm:px-6">
                <div className="pb-3">
                  <p className="text-xs font-semibold text-muted">
                    Lembar bedah draft 1-on-1
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">
                    Lihat bagaimana draft mentah dipertajam saat sesi
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Tahap contoh bedah draft"
                  className="flex gap-1"
                >
                  {DRAFT_EXAMPLES.map((item, idx) => {
                    const active = idx === stepIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStepIdx(idx)}
                        className={`relative whitespace-nowrap px-3 py-2.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                          active
                            ? "text-accent"
                            : "text-ink-2 hover:text-ink"
                        }`}
                      >
                        <span className="relative z-10">{item.tabLabel}</span>
                        {active && (
                          <motion.span
                            layoutId="heroManuscriptTab"
                            transition={APPLE_SPRING}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Revision Sheet */}
              <div className="px-5 py-5 sm:px-6 sm:py-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: APPLE_EASE }}
                    className="space-y-5"
                  >
                    {/* Before vs After Manuscript Comparison */}
                    <div className="grid gap-5 border-b border-rule pb-5 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <p className="text-xs font-semibold text-muted">
                          Draft awal mahasiswa
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-2 line-through decoration-muted/60">
                          &ldquo;{current.draftBefore}&rdquo;
                        </p>
                      </div>

                      <div className="border-t border-rule pt-4 sm:col-span-7 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                        <p className="text-xs font-semibold text-accent">
                          Arah setelah diskusi ({current.context})
                        </p>
                        <p className="mt-1.5 font-display text-lg font-medium leading-snug text-ink">
                          <span className="highlighter-mark">
                            &ldquo;{current.draftAfter}&rdquo;
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Mentor Margin Note + Deliverables */}
                    <div className="grid gap-5 sm:grid-cols-12">
                      <div className="border-l-2 border-accent pl-3.5 sm:col-span-7">
                        <p className="text-xs font-semibold text-ink">
                          Catatan diskusi mentor
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-2">
                          {current.mentorNote}
                        </p>
                      </div>

                      <div className="sm:col-span-5">
                        <p className="text-xs font-semibold text-muted">
                          Output yang dibawa pulang
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {current.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs font-medium text-ink"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                                strokeWidth={2.4}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer Strip: Flat Rate + Jump to Chapter */}
              <div className="flex flex-col justify-between gap-3 border-t border-rule bg-paper px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <div>
                  <p className="text-xs text-muted">
                    {currentCat?.shortLabel ?? "Bab 1"} tarif flat kampus Bandung
                  </p>
                  <p className="mt-0.5 text-sm text-ink-2">
                    Mulai dari{" "}
                    <strong className="num font-display text-xl font-semibold text-ink">
                      {formatRupiah(lowestPrice)}
                    </strong>
                  </p>
                </div>

                <a
                  href="#layanan"
                  onClick={() => onSelectChapterFromHero(current.chapterIndex)}
                  className="btn-ink min-h-[42px] px-4 text-xs"
                >
                  Lihat Paket {currentCat?.shortLabel ?? "Bab"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
