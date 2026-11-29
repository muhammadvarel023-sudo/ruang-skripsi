"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  Database,
  Eye,
  FileText,
  Globe,
  Layers,
  MessageSquare,
  SearchCheck,
  Target,
} from "lucide-react";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface ChapterShowcaseProps {
  onJumpToChapter: (chapterIndex: number) => void;
}

const METHODS = [
  {
    id: "studi-kasus",
    label: "Studi Kasus",
    icon: SearchCheck,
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
    icon: MessageSquare,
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
    icon: Eye,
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
    icon: FileText,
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
    icon: Globe,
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
    icon: Layers,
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
          {/* Left Intro & Tactile Method Buttons */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-paper-3 px-3 py-1 text-xs font-semibold text-accent">
              Pendekatan Riset Kualitatif
            </span>
            <h2 className="mt-3 font-display text-ink">
              Enam pendekatan yang bisa kita diskusikan.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">
              Pilih pendekatan yang sesuai dengan topik komunikasimu untuk melihat
              fokus, sumber data, dan output sesinya.
            </p>

            <div
              role="tablist"
              aria-label="Pilihan pendekatan kualitatif"
              className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2"
            >
              {METHODS.map((item, idx) => {
                const active = idx === activeIndex;
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    whileTap={{ scale: 0.97 }}
                    transition={APPLE_BUBBLE_SPRING}
                    className={`relative flex items-center gap-2 rounded-[12px] border px-3.5 py-3 text-left text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      active
                        ? "border-accent text-accent-ink"
                        : "border-rule bg-paper-2 text-ink hover:border-accent/50"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="methodPill"
                        transition={APPLE_SPRING}
                        className="absolute inset-0 rounded-[11px] bg-accent"
                      />
                    )}
                    <Icon
                      className="relative z-10 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="relative z-10 truncate">{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Rich Method Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: APPLE_EASE }}
                className="surface-elevated p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {current.label}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-ink-2">
                      {current.shortDesc}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-semibold text-ink">
                    Metode Kualitatif
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      icon: Target,
                      label: "Fokus Utama",
                      body: current.focus,
                      bg: "bg-paper-3",
                    },
                    {
                      icon: Database,
                      label: "Sumber Data",
                      body: current.data,
                      bg: "bg-paper",
                    },
                    {
                      icon: BookOpenCheck,
                      label: "Output Sesi",
                      body: current.output,
                      bg: "bg-[var(--color-peach-soft)]",
                    },
                  ].map((box, bIdx) => (
                    <motion.div
                      key={box.label}
                      initial={{ opacity: 0, scale: 0.97, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ ...APPLE_BUBBLE_SPRING, delay: bIdx * 0.04 }}
                      className={`rounded-[12px] p-4 ${box.bg}`}
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                        <box.icon
                          className="h-4 w-4 text-accent"
                          aria-hidden="true"
                        />
                        <span>{box.label}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-2">
                        {box.body}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                  <p className="text-xs font-medium text-muted">
                    Masih bingung menentukan metode yang cocok dengan datamu?
                  </p>
                  <a
                    href="#layanan"
                    onClick={() => onJumpToChapter(current.chapterIndex)}
                    className="btn-primary text-sm"
                  >
                    <span>Diskusikan Risetmu</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
