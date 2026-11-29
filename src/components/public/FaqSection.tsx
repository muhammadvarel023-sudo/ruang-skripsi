"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { APPLE_EASE } from "@/lib/motion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Bidang ilmu dan metode penelitian apa saja yang bisa didampingi?",
      a: "Fokus utama TelisikRiset adalah konsentrasi Public Relations (PR), namun kami juga sangat terbuka untuk peminatan lain yang masih dalam lingkup Ilmu Komunikasi (Marketing Communication, Media, Komunikasi Digital, Broadcasting, Jurnalistik, dsb.). Untuk metodenya, saat ini kami khusus mendampingi penelitian Kualitatif saja (studi kasus, fenomenologi, semiotika, analisis wacana/framing, etnografi/netnografi, dan deskriptif kualitatif), dan belum menerima penelitian kuantitatif atau olah statistik.",
    },
    {
      q: "Kampus mana saja yang dilayani dan apakah tarifnya berbeda?",
      a: "Tidak ada perbedaan tarif. Semua paket menggunakan tarif flat yang sama tanpa biaya tambahan untuk seluruh kampus di wilayah Bandung, termasuk Universitas Telkom, UNPAD, UPI, UNISBA, UNPAS, UNIKOM, Widyatama, UNPAR, Maranatha, dan kampus Bandung lainnya.",
    },
    {
      q: "Apakah TelisikRiset menerima jasa pembuatan skripsi penuh (joki)?",
      a: "Tidak. TelisikRiset berfokus pada konsultasi, brainstorming, pemetaan teori komunikasi, evaluasi metodologi kualitatif, dan pendampingan penyusunan agar kamu memahami dan mampu mempertanggungjawabkan penelitianmu sendiri.",
    },
    {
      q: "Apakah saya harus memesan semua bab sekaligus?",
      a: "Tidak perlu. Sistem paket kami dibuat modular per bab. Kamu bisa memilih hanya Bab 1, Bab 2, atau Bab 3 sesuai titik progres skripsimu saat ini.",
    },
    {
      q: "Bagaimana ketentuan pembatalan, reschedule, dan pengembalian dana (refund)?",
      a: "Reschedule jadwal gratis 1x jika diinformasikan minimal H-1 (24 jam sebelumnya). Pembatalan sepihak sebelum sesi dimulai membuat DP 50% hangus sebagai kompensasi slot dan persiapan (atau refund maks. 50% jika sudah bayar lunas). Untuk sesi yang sudah berjalan, dana tidak dapat dikembalikan (non-refundable), namun jika mengambil skema DP 50% dan merasa tidak cocok setelah Sesi 1, kamu bebas tidak melanjutkan Sesi 2 tanpa perlu melunasi sisa 50%. Jika pembatalan berasal dari pihak mentor tanpa jadwal pengganti, dana dikembalikan 100%.",
    },
    {
      q: "Kapan saya harus melakukan pembayaran?",
      a: "Setelah mengisi formulir pemesanan dan memilih skema DP 50% atau bayar lunas, kamu langsung menerima kode pesanan serta detail pembayaran (QRIS atau transfer bank), lalu mengonfirmasi bukti dan jadwal sesi via Telegram atau LINE.",
    },
  ];

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-rule bg-paper py-16 sm:py-24"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full bg-paper-3 px-3 py-1 text-xs font-semibold text-accent">
              Pertanyaan Umum
            </span>
            <h2 className="mt-3 font-display text-ink">
              Hal yang sering ditanyakan mahasiswa.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">
              Jawaban jujur seputar cakupan riset kualitatif, tarif flat, dan
              ketentuan sesi pendampingan.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[16px] border transition-colors duration-150 ${
                    isOpen
                      ? "border-accent bg-paper-2 shadow-[var(--shadow-card)]"
                      : "border-rule bg-paper-2/85 hover:border-accent/45"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span
                      className={`font-display text-lg font-semibold ${
                        isOpen ? "text-accent" : "text-ink"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] transition-colors duration-150 ${
                        isOpen
                          ? "bg-accent text-accent-ink"
                          : "bg-paper-3 text-accent"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: APPLE_EASE }}
                      >
                        <div className="border-t border-rule px-5 py-4 sm:px-6">
                          <p className="max-w-[65ch] text-sm leading-relaxed text-ink-2">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
