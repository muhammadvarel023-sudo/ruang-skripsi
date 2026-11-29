"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  FileSearch,
  GitBranch,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { CategoryDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface HeroProps {
  categories: CategoryDTO[];
  onOpenMatcher: () => void;
  onSelectChapterFromHero: (chapterIndex: number) => void;
}

const DRAFT_EXAMPLES = [
  {
    id: "bab-1",
    tabLabel: "Bab 1: Ide & Judul",
    icon: Lightbulb,
    chapterIndex: 0,
    context: "Public Relations",
    draftBefore: "Strategi Public Relations brand lokal di media sosial.",
    draftAfter:
      "Strategi komunikasi krisis Public Relations brand lokal menghadapi boikot di TikTok melalui pendekatan studi kasus.",
    mentorNote:
      "Topik awal terlalu lebar. Kita kerucutkan ke satu kasus nyata supaya rumusan masalahmu langsung siap diajukan ACC.",
    deliverables: [
      "2 opsi judul kualitatif siap ajukan",
      "Rumusan masalah terfokus",
      "Mini outline 1 halaman",
    ],
  },
  {
    id: "bab-2",
    tabLabel: "Bab 2: Teori & Gap",
    icon: FileSearch,
    chapterIndex: 1,
    context: "Pemetaan Literatur",
    draftBefore:
      "Menggunakan teori komunikasi organisasi dengan ringkasan jurnal yang berdiri sendiri.",
    draftAfter:
      "Memetakan Situational Crisis Communication Theory bersama matriks 5 jurnal terbaru untuk menunjukkan celah penelitian.",
    mentorNote:
      "Tinjauan pustaka bukan sekadar menumpuk definisi. Kita sambungkan grand theory, riset terdahulu, dan alur kerangka pemikiran.",
    deliverables: [
      "Matriks riset terdahulu",
      "Identifikasi research gap jelas",
      "Bagan kerangka pemikiran",
    ],
  },
  {
    id: "bab-3",
    tabLabel: "Bab 3: Metode",
    icon: GitBranch,
    chapterIndex: 2,
    context: "Desain Kualitatif",
    draftBefore:
      "Penelitian deskriptif kualitatif dengan wawancara beberapa narasumber.",
    draftAfter:
      "Studi kasus konstruktivis dengan kriteria informan kunci (PR Manager dan publik terdampak), kisi wawancara, serta triangulasi sumber.",
    mentorNote:
      "Paradigma, tradisi kualitatif, unit analisis, dan keabsahan data harus saling mengunci dengan rumusan masalah Bab 1.",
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
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left copy + clear focus + strong CTAs */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-[var(--color-peach-soft)] px-3.5 py-1.5 text-xs font-semibold text-ink">
              <BookOpenCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Mentoring 1-on-1 Ilmu Komunikasi Kualitatif</span>
            </div>

            <h1 className="mt-5 font-display text-ink">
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
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Bantu Pilih Paket</span>
              </motion.button>

              <a href="#layanan" className="btn-quiet px-5">
                <span>Lihat Daftar Harga</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule pt-5 text-xs text-ink-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Modular Bab 1, 2, dan 3</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Tarif flat kampus Bandung</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Bisa DP 50% dulu</span>
              </span>
            </div>
          </div>

          {/* Right Signature Stage with Dot-Grid Backdrop & High-Contrast Studio Card */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="bg-notebook-dots absolute -inset-3 -z-0 rounded-[24px] opacity-75 sm:-inset-5"
            />

            <div
              className="surface-elevated relative z-10 overflow-hidden"
              aria-label="Contoh lembar bedah draft skripsi kualitatif"
            >
              {/* High-contrast dark ink studio bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-4 text-paper-2 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--color-peach)] text-[var(--color-peach-ink)]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-paper-2">
                      Lembar Bedah Draft 1-on-1
                    </p>
                    <p className="text-xs text-paper-2/70">
                      Simulasi bagaimana draft mentah dipertajam saat sesi
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-paper-2/15 px-3 py-1 text-xs font-semibold text-[var(--color-peach)]">
                  {current.context}
                </span>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="border-b border-rule bg-paper px-4 py-3 sm:px-6">
                <div
                  role="tablist"
                  aria-label="Tahap contoh bedah draft"
                  className="grid grid-cols-3 gap-1.5 rounded-[10px] bg-paper-3 p-1"
                >
                  {DRAFT_EXAMPLES.map((item, idx) => {
                    const active = idx === stepIdx;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStepIdx(idx)}
                        className={`relative flex items-center justify-center gap-1.5 rounded-[8px] px-2.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                          active
                            ? "text-accent-ink"
                            : "text-ink-2 hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroManuscriptTab"
                            transition={APPLE_SPRING}
                            className="absolute inset-0 rounded-[8px] bg-accent"
                          />
                        )}
                        <Icon
                          className="relative z-10 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="relative z-10 whitespace-nowrap">
                          {item.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Revision Content */}
              <div className="px-5 py-5 sm:px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: APPLE_EASE }}
                    className="space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-12">
                      <div className="rounded-[12px] border border-rule bg-paper p-4 sm:col-span-5">
                        <span className="inline-block rounded-[6px] bg-paper-3 px-2 py-0.5 text-xs font-semibold text-ink-2">
                          Draft awal
                        </span>
                        <p className="mt-2 text-xs leading-relaxed text-ink-2 line-through decoration-muted/60">
                          &ldquo;{current.draftBefore}&rdquo;
                        </p>
                      </div>

                      <div className="rounded-[12px] border border-accent/25 bg-paper-3/65 p-4 sm:col-span-7">
                        <span className="inline-block rounded-[6px] bg-[var(--color-peach)] px-2 py-0.5 text-xs font-semibold text-ink">
                          Setelah diskusi 1-on-1
                        </span>
                        <p className="mt-2 font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                          <span className="highlighter-mark">
                            &ldquo;{current.draftAfter}&rdquo;
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 border-t border-rule pt-4 sm:grid-cols-12 sm:items-center">
                      <div className="border-l-2 border-accent pl-3.5 sm:col-span-6">
                        <p className="text-xs font-semibold text-ink">
                          Catatan mentor
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-2">
                          {current.mentorNote}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 sm:col-span-6 sm:justify-end">
                        {current.deliverables.map((item, dIdx) => (
                          <motion.span
                            key={item}
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              ...APPLE_BUBBLE_SPRING,
                              delay: dIdx * 0.04,
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer Price Strip */}
              <div className="flex flex-col justify-between gap-3 border-t border-rule bg-paper px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <div>
                  <p className="text-xs font-medium text-muted">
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
                  <span>Lihat Paket {currentCat?.shortLabel ?? "Bab"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
