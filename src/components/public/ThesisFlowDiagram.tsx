"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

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
    studentBubble: "Judulku sering dibilang terlalu umum sama dosen pembimbing.",
    mentorBubble:
      "Kita kerucutkan fenomena komunikasinya dan siapkan 2 opsi judul yang tajam.",
    outputs: [
      "2 opsi judul kualitatif",
      "Rumusan masalah terfokus",
      "Mini outline 1 halaman",
    ],
  },
  {
    id: "bab-2",
    step: "02",
    title: "Bab 2: Teori & Research Gap",
    short: "Bab 2",
    chapterIndex: 1,
    studentBubble:
      "Sudah ada grand theory, tapi bingung mencari celah penelitiannya.",
    mentorBubble:
      "Kita petakan matriks riset terdahulu supaya posisi studimu terlihat jelas.",
    outputs: [
      "Matriks riset terdahulu",
      "Identifikasi research gap",
      "Bagan kerangka konsep",
    ],
  },
  {
    id: "bab-3",
    step: "03",
    title: "Bab 3: Desain Kualitatif",
    short: "Bab 3",
    chapterIndex: 2,
    studentBubble:
      "Masih ragu memilih studi kasus, fenomenologi, atau semiotika.",
    mentorBubble:
      "Kita kunci paradigma, kriteria informan, kisi wawancara, dan triangulasi.",
    outputs: [
      "Kisi panduan wawancara",
      "Kriteria informan & unit analisis",
      "Strategi triangulasi data",
    ],
  },
  {
    id: "sidang",
    step: "04",
    title: "Siap Bimbingan & Diskusi",
    short: "Siap Bimbingan",
    chapterIndex: 0,
    studentBubble:
      "Takut blank pas ditanya alasan memilih teori dan metode penelitian.",
    mentorBubble:
      "Diskusi 1-on-1 bikin kamu menguasai logika risetmu sendiri sebelum maju.",
    outputs: [
      "Paham logika penelitian sendiri",
      "Rencana tindak lanjut bimbingan",
      "Bonus 1x follow-up chat",
    ],
  },
];

export function ThesisFlowDiagram({ onJumpToChapter }: ThesisFlowDiagramProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FLOW_NODES[activeIdx];
  const progressScale = (activeIdx + 1) / FLOW_NODES.length;

  return (
    <section
      id="peta-riset"
      aria-label="Peta jalan penyusunan skripsi interaktif"
      className="scroll-mt-20 bg-paper-3/65 py-16 sm:py-24"
    >
      <div className="container">
        <div className="max-w-2xl">
          <h2 className="font-display text-ink">
            Mulai dari bingung sampai siap bimbingan.
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-2">
            Pilih tahap yang paling menggambarkan posisimu sekarang untuk melihat
            arah diskusi dan hasil konkret tiap sesinya.
          </p>
        </div>

        {/* Sequential Progress Track + Interactive Stage Strip */}
        <div className="mt-10 overflow-hidden rounded-[12px] border border-rule bg-paper-2">
          {/* GPU-accelerated progress rail */}
          <div className="h-[3px] w-full bg-paper-3" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-accent"
              animate={{ scaleX: progressScale }}
              transition={APPLE_SPRING}
            />
          </div>

          <div
            role="tablist"
            aria-label="Urutan tahap penyusunan skripsi"
            className="grid divide-y divide-rule md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
          >
            {FLOW_NODES.map((node, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx <= activeIdx;
              return (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative flex flex-col justify-between p-5 text-left transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? "bg-paper-3/55"
                      : "bg-paper-2 hover:bg-paper"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`num font-display text-lg font-semibold ${
                        isPassed ? "text-accent" : "text-muted"
                      }`}
                    >
                      {node.step}
                    </span>
                    <span className="text-xs font-medium text-muted">
                      {node.short}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {node.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                      {node.studentBubble}
                    </p>
                  </div>

                  {isActive && (
                    <motion.span
                      layoutId="activeFlowUnderline"
                      transition={APPLE_SPRING}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Dialogue & Outputs (Flat hairline-divided panel, zero card-in-card) */}
          <div className="border-t border-rule bg-paper px-5 py-6 sm:px-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: APPLE_EASE }}
                className="grid gap-6 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      Kendala yang sering muncul
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">
                      &ldquo;{current.studentBubble}&rdquo;
                    </p>
                  </div>

                  <div className="border-l-2 border-accent pl-4">
                    <p className="text-xs font-semibold text-accent">
                      Arah pendampingan 1-on-1
                    </p>
                    <p className="mt-1 font-display text-lg font-medium leading-snug text-ink">
                      {current.mentorBubble}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t border-rule pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      Hasil konkret tahap ini
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {current.outputs.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm font-medium text-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <a
                      href="#layanan"
                      onClick={() => onJumpToChapter(current.chapterIndex)}
                      className="btn-primary text-sm"
                    >
                      Lihat Paket Terkait
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
