"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileSearch,
  GitBranch,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { CampusType, CategoryDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface HeroProps {
  categories: CategoryDTO[];
  campusType: CampusType;
  nonTelkomSurcharge: number;
  onChangeCampusType: (type: CampusType) => void;
  onOpenMatcher: () => void;
  onSelectChapterFromHero: (chapterIndex: number) => void;
}

const WORKSPACE_STEPS = [
  {
    id: "ide",
    label: "Ide Awal",
    icon: Lightbulb,
    chapterIndex: 0,
    before: "Topik masih lebar & bingung mulai dari mana",
    after: "2 opsi judul kualitatif + rumusan masalah tajam",
    tags: ["Fenomena Komunikasi", "Mini Outline 1 Halaman"],
  },
  {
    id: "teori",
    label: "Teori & Gap",
    icon: FileSearch,
    chapterIndex: 1,
    before: "Teori terasa numpuk dan belum nyambung",
    after: "Matriks riset terdahulu + bagan kerangka konsep",
    tags: ["Grand Theory", "Research Gap Jelas"],
  },
  {
    id: "metode",
    label: "Desain Riset",
    icon: GitBranch,
    chapterIndex: 2,
    before: "Ragu memilih studi kasus, fenomenologi, atau semiotika",
    after: "Desain metodologi + kisi wawancara + triangulasi",
    tags: ["Unit Analisis", "Teknik Keabsahan Data"],
  },
];

export function Hero({
  categories,
  campusType,
  nonTelkomSurcharge,
  onChangeCampusType,
  onOpenMatcher,
  onSelectChapterFromHero,
}: HeroProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = WORKSPACE_STEPS[stepIdx];
  const currentCat = categories[currentStep.chapterIndex] ?? categories[0];
  const surcharge = campusType === "NON_TELKOM" ? nonTelkomSurcharge : 0;

  const lowestPrice = currentCat?.packages.length
    ? Math.min(
        ...currentCat.packages.map((p) =>
          (p.discountPrice && p.discountPrice < p.price
            ? p.discountPrice
            : p.price) + surcharge
        )
      )
    : 0;

  return (
    <section className="relative overflow-x-clip bg-paper pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left emotional & conversion-focused hero copy */}
          <motion.div
            initial={false}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: APPLE_EASE }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-peach-soft)] px-3.5 py-1.5 text-xs font-bold text-ink">
              <span className="h-2 w-2 rounded-full bg-[var(--color-peach)]" aria-hidden="true" />
              <span>Mentoring 1-on-1 Ilmu Komunikasi Kualitatif</span>
            </div>

            <h1 className="mt-5 font-display text-ink">
              Skripsi Nggak Harus Kamu Hadapi Sendirian.
            </h1>

            <p className="lead mt-5 text-ink-2">
              Temukan arah penelitianmu melalui diskusi, brainstorming, dan pendampingan
              1-on-1 yang membantumu memahami risetmu sendiri.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenMatcher}
                className="btn-primary px-6 text-sm shadow-[var(--shadow-accent)]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Mulai Konsultasi
              </button>

              <a href="#layanan" className="btn-quiet px-5 text-sm">
                Lihat Paket Pendampingan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-xs font-medium text-muted">
              Pendampingan akademik modular per bab (bukan jasa joki skripsi). Tersedia
              skema DP 50% untuk mengunci jadwal sesi pertama.
            </p>
          </motion.div>

          {/* Right Interactive Idea-to-Research Workspace Card */}
          <div className="lg:col-span-6">
            <div
              className="surface-elevated border border-rule p-5 sm:p-6"
              aria-label="Simulasi transformasi ide menjadi riset terstruktur"
            >
              {/* Workspace Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-paper-3 text-accent">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      Peta Ide ke Riset Terarah
                    </p>
                    <p className="text-xs text-muted">
                      Pilih tahap yang sedang bikin kamu bingung
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-bold text-[var(--color-peach-ink)]">
                  {currentCat?.shortLabel ?? "Bab 1"}
                </span>
              </div>

              {/* Interactive Stage Switcher */}
              <div
                role="tablist"
                aria-label="Tahap pendampingan riset"
                className="mt-4 grid grid-cols-3 gap-2 rounded-[16px] bg-paper-3 p-1.5"
              >
                {WORKSPACE_STEPS.map((item, idx) => {
                  const active = idx === stepIdx;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStepIdx(idx)}
                      className={`relative flex items-center justify-center gap-1.5 rounded-[12px] px-2.5 py-2.5 text-xs font-bold transition-colors duration-200 cursor-pointer ${
                        active ? "text-accent-ink" : "text-ink-2 hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroWorkspaceTab"
                          transition={APPLE_SPRING}
                          className="absolute inset-0 rounded-[12px] bg-accent"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Transformation View */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.99 }}
                  transition={{ duration: 0.26, ease: APPLE_EASE }}
                  className="mt-4 space-y-3"
                >
                  <div className="rounded-[16px] bg-paper p-4">
                    <p className="text-xs font-semibold text-muted">Titik Awal</p>
                    <p className="mt-1 text-sm font-medium text-ink-2">
                      {currentStep.before}
                    </p>
                  </div>

                  <div className="rounded-[16px] bg-paper-3 p-4">
                    <p className="text-xs font-bold text-accent">
                      Hasil Diskusi 1-on-1
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-ink">
                      {currentStep.after}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {currentStep.tags.map((tag, idx) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ ...APPLE_BUBBLE_SPRING, delay: idx * 0.05 }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-ink"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick Campus & Price Strip inside Workspace */}
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-rule pt-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onChangeCampusType("TELKOM_FKS")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${
                        campusType === "TELKOM_FKS"
                          ? "bg-ink text-paper-2"
                          : "bg-paper-3 text-ink-2 hover:text-ink"
                      }`}
                    >
                      Tel-U FKS
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeCampusType("NON_TELKOM")}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${
                        campusType === "NON_TELKOM"
                          ? "bg-ink text-paper-2"
                          : "bg-paper-3 text-ink-2 hover:text-ink"
                      }`}
                    >
                      PTS Bandung
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-muted">
                    Mulai dari{" "}
                    <strong className="num font-display text-base text-ink">
                      {formatRupiah(lowestPrice)}
                    </strong>
                  </p>
                </div>

                <a
                  href="#layanan"
                  onClick={() => onSelectChapterFromHero(currentStep.chapterIndex)}
                  className="btn-ink min-h-[44px] px-4 text-xs"
                >
                  Lihat Paket {currentCat?.shortLabel ?? "Bab"}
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
