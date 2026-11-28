"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, MessageCircleQuestion, Sparkles } from "lucide-react";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface ThesisFlowDiagramProps {
  onJumpToChapter: (chapterIndex: number) => void;
}

const FLOW_NODES = [
  {
    id: "bab-1",
    step: "01",
    title: "Bab 1: Fenomena & Judul",
    short: "Bab 1",
    chapterIndex: 0,
    studentBubble: "Judulku sering dibilang terlalu umum sama dosen pembimbing…",
    mentorBubble: "Kita kerucutkan fenomena komunikasinya dan siapkan 2 opsi judul tajam.",
    chips: ["2 Opsi Judul Kualitatif", "Rumusan Masalah", "Mini Outline 1 Halaman"],
  },
  {
    id: "bab-2",
    step: "02",
    title: "Bab 2: Teori & Research Gap",
    short: "Bab 2",
    chapterIndex: 1,
    studentBubble: "Sudah ada grand theory, tapi bingung mencari celah penelitiannya.",
    mentorBubble: "Kita petakan matriks riset terdahulu supaya posisi studimu terlihat jelas.",
    chips: ["Matriks Riset Terdahulu", "Research Gap", "Bagan Kerangka Konsep"],
  },
  {
    id: "bab-3",
    step: "03",
    title: "Bab 3: Desain Kualitatif",
    short: "Bab 3",
    chapterIndex: 2,
    studentBubble: "Masih ragu memilih studi kasus, fenomenologi, atau semiotika.",
    mentorBubble: "Kita kunci paradigma, kriteria informan, kisi wawancara, dan triangulasi.",
    chips: ["Kisi Wawancara", "Unit Analisis", "Strategi Triangulasi"],
  },
  {
    id: "sidang",
    step: "04",
    title: "Output Akhir: Siap Bimbingan",
    short: "Siap Bimbingan",
    chapterIndex: 0,
    studentBubble: "Takut blank pas ditanya alasan memilih teori dan metode penelitian.",
    mentorBubble: "Diskusi 1-on-1 bikin kamu menguasai logika risetmu sendiri sebelum maju.",
    chips: ["Paham Logika Riset", "Rencana Tindak Lanjut", "Bonus Follow-up FKS"],
  },
];

export function ThesisFlowDiagram({ onJumpToChapter }: ThesisFlowDiagramProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FLOW_NODES[activeIdx];

  return (
    <section
      id="peta-riset"
      aria-label="Peta jalan penyusunan skripsi interaktif"
      className="scroll-mt-20 bg-paper-3 py-16 sm:py-24"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-bold text-[var(--color-peach-ink)]">
              Peta Riset Interaktif
            </span>
            <h2 className="mt-3 font-display text-ink">
              Mulai dari bingung sampai siap bimbingan.
            </h2>
            <p className="mt-2 max-w-[46ch] text-base text-ink-2">
              Pilih tahap yang paling menggambarkan posisimu sekarang untuk melihat arah
              diskusi dan outputnya.
            </p>
          </div>
        </div>

        {/* Connected Interactive Flowchart Nodes */}
        <div className="relative mt-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 right-0 top-11 hidden h-10 w-full lg:block"
          >
            <line
              x1="120"
              y1="20"
              x2="1080"
              y2="20"
              stroke="var(--color-rule)"
              strokeWidth="3"
              strokeDasharray="8 8"
            />
            <motion.line
              x1="120"
              y1="20"
              x2={120 + activeIdx * 320}
              y2="20"
              stroke="var(--color-accent)"
              strokeWidth="4"
              transition={APPLE_SPRING}
            />
          </svg>

          <div className="relative z-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FLOW_NODES.map((node, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx <= activeIdx;
              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  whileTap={{ scale: 0.985 }}
                  transition={APPLE_BUBBLE_SPRING}
                  className={`flex flex-col justify-between rounded-[20px] border p-5 text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "border-accent bg-paper-2 shadow-[var(--shadow-accent)]"
                      : "border-rule bg-paper-2/85 hover:border-accent/50 hover:bg-paper-2"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`num inline-flex h-9 w-9 items-center justify-center rounded-[12px] text-sm font-extrabold transition-colors duration-200 ${
                        isPassed
                          ? "bg-accent text-accent-ink"
                          : "bg-paper-3 text-ink-2"
                      }`}
                    >
                      {node.step}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isActive
                          ? "bg-[var(--color-peach)] text-[var(--color-peach-ink)]"
                          : "bg-paper-3 text-ink-2"
                      }`}
                    >
                      {node.short}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {node.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                      {node.studentBubble}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Dialogue & Outputs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.985, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.99, y: -6 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="surface-elevated mt-6 grid gap-6 border border-rule p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-3 lg:col-span-7">
              <div className="inline-flex max-w-xl items-start gap-2.5 rounded-[16px] bg-paper p-3.5 text-sm text-ink-2">
                <MessageCircleQuestion
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{current.studentBubble}</span>
              </div>

              <div className="flex max-w-xl items-start gap-2.5 rounded-[16px] bg-paper-3 p-3.5 text-sm font-semibold text-ink sm:ml-6">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{current.mentorBubble}</span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {current.chips.map((chip, cIdx) => (
                  <motion.span
                    key={chip}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      ...APPLE_BUBBLE_SPRING,
                      delay: 0.05 + cIdx * 0.04,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-paper-3 px-3.5 py-2 text-xs font-bold text-ink"
                  >
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {chip}
                  </motion.span>
                ))}
              </div>

              <a
                href="#layanan"
                onClick={() => onJumpToChapter(current.chapterIndex)}
                className="btn-primary text-sm"
              >
                Petakan Ide Skripsimu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
