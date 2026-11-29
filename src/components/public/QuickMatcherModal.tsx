"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, X } from "lucide-react";
import type { CategoryDTO } from "@/lib/types";
import { APPLE_EASE } from "@/lib/motion";

interface QuickMatcherModalProps {
  open: boolean;
  categories: CategoryDTO[];
  onClose: () => void;
  onRecommend: (categoryId: string, packageId: string) => void;
}

const DIAGNOSTIC_OPTIONS = [
  {
    id: "idea-title",
    chapter: "Bab 1",
    title: "Masih bingung topik atau judul dan butuh pegangan ACC dosen",
    desc: "2 opsi judul kualitatif, rumusan masalah, dan mini outline 1 halaman.",
    targetSlug: "bab-1-pondasi-judul-rumusan",
  },
  {
    id: "bab1-full",
    chapter: "Bab 1",
    title: "Ingin menyusun Bab 1 utuh sampai siap bimbingan",
    desc: "Alur latar belakang, fokus riset, manfaat, dan review draft.",
    targetSlug: "bab-1-pendahuluan-terstruktur",
  },
  {
    id: "bab2-review",
    chapter: "Bab 2",
    title: "Sudah punya teori dan kerangka, butuh review Bab 2",
    desc: "Cek relevansi teori, riset terdahulu, dan alur konsep.",
    targetSlug: "bab-2-basic-research-framework",
  },
  {
    id: "bab2-develop",
    chapter: "Bab 2",
    title: "Sudah punya grand theory, belum ada research gap",
    desc: "Matriks penelitian terdahulu dan bagan kerangka pemikiran.",
    targetSlug: "bab-2-theory-development",
  },
  {
    id: "bab2-from-zero",
    chapter: "Bab 2",
    title: "Belum punya teori, referensi, maupun kerangka Bab 2",
    desc: "Pemetaan konsep bertahap hingga kurasi literatur.",
    targetSlug: "bab-2-comprehensive-literature-research",
  },
  {
    id: "bab3-review",
    chapter: "Bab 3",
    title: "Sudah punya rancangan metodologi, ingin diaudit",
    desc: "Sinkronisasi metode dan teknik analisis dengan rumusan masalah.",
    targetSlug: "bab-3-methodology-review",
  },
  {
    id: "bab3-develop",
    chapter: "Bab 3",
    title: "Masih bingung menentukan metode kualitatif Bab 3",
    desc: "Merancang desain studi, informan, kisi wawancara, dan triangulasi.",
    targetSlug: "bab-3-methodology-development",
  },
];

export function QuickMatcherModal({
  open,
  categories,
  onClose,
  onRecommend,
}: QuickMatcherModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handlePick = (targetSlug: string) => {
    for (const cat of categories) {
      const found = cat.packages.find((p) => p.slug === targetSlug);
      if (found) {
        onRecommend(cat.id, found.id);
        return;
      }
    }
    if (categories[0]?.packages[0]) {
      onRecommend(categories[0].id, categories[0].packages[0].id);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: APPLE_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="matcher-title"
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="surface-elevated relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden"
          >
            <div className="flex items-start justify-between border-b border-rule bg-paper-3 px-6 py-5 text-ink">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-ink">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="matcher-title"
                    className="font-display text-lg font-semibold text-ink"
                  >
                    Bantu Pilih Paket yang Tepat
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-2">
                    Pilih satu kondisi yang paling menggambarkan progres
                    skripsimu saat ini.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-rule bg-paper-2 text-ink transition-colors duration-150 hover:bg-accent hover:text-accent-ink active:translate-y-px cursor-pointer"
                aria-label="Tutup dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto bg-paper p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                {DIAGNOSTIC_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handlePick(opt.targetSlug)}
                    className="group flex flex-col justify-between rounded-[14px] border border-rule bg-paper-2 p-4 text-left transition-colors duration-150 hover:border-accent active:translate-y-px cursor-pointer"
                  >
                    <div>
                      <span className="inline-block rounded-[6px] bg-paper-3 px-2 py-0.5 text-xs font-semibold text-accent">
                        {opt.chapter}
                      </span>
                      <p className="mt-2 font-display text-base font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-accent">
                        {opt.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                        {opt.desc}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <span>Lihat rekomendasi</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
