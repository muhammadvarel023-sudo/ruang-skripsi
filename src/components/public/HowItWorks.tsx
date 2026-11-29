"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { APPLE_SPRING } from "@/lib/motion";

const STEPS = [
  {
    num: "01",
    title: "Pilih Bab & Paket",
    desc: "Tentukan paket Bab 1, Bab 2, atau Bab 3 sesuai titik progres skripsimu.",
  },
  {
    num: "02",
    title: "Isi Form Singkat",
    desc: "Tulis nama, kampus, konsentrasi, pendekatan riset, serta topik atau kendala utamamu.",
  },
  {
    num: "03",
    title: "Konfirmasi Chat",
    desc: "Kode pesanan dan rincian pembayaran otomatis siap dikirim ke admin via Telegram atau LINE.",
  },
  {
    num: "04",
    title: "Diskusi 1-on-1",
    desc: "Brainstorming, bedah draft, dan susun rencana tindak lanjut bimbingan.",
  },
];

const INTEGRITY_PILLARS = [
  {
    title: "Diskusi Berbasis Literatur",
    desc: "Rekomendasi teori dan metode berangkat dari rujukan ilmiah yang dapat ditelusuri.",
  },
  {
    title: "Mentoring Kolaboratif 1-on-1",
    desc: "Setiap keputusan judul, kerangka konsep, dan desain riset didiskusikan dua arah.",
  },
  {
    title: "Memahami Riset Sendiri",
    desc: "Membantumu menguasai logika penelitian agar percaya diri saat bimbingan dan sidang.",
  },
  {
    title: "Tanggung Jawab Akademik",
    desc: "Kami mendampingi proses berpikirmu, bukan menggantikan hak dan tugas menulismu.",
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* How It Works: Sequential 4-Step Editorial Rail */}
      <section
        id="cara-kerja"
        className="scroll-mt-20 border-t border-rule bg-paper-2 py-16 sm:py-24"
      >
        <div className="container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-ink">
                Empat langkah ringkas untuk mulai berdiskusi.
              </h2>
              <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-ink-2">
                Dari memilih paket sampai menyepakati jadwal sesi pertama bersama
                mentor.
              </p>
            </div>
            <a href="#layanan" className="btn-quiet self-start md:self-auto">
              Lihat Daftar Paket
            </a>
          </div>

          <ol className="mt-10 grid divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <li key={step.num} className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveStep(i)}
                    onMouseEnter={() => setActiveStep(i)}
                    className={`flex h-full w-full flex-col justify-between px-4 py-6 text-left transition-colors duration-150 sm:px-6 sm:py-7 cursor-pointer ${
                      isActive ? "bg-paper-3/50" : "bg-transparent hover:bg-paper"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeStepRule"
                        transition={APPLE_SPRING}
                        className="absolute inset-x-0 top-0 h-[2px] bg-accent"
                      />
                    )}
                    <span
                      className={`num font-display text-2xl font-semibold ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {step.num}
                    </span>

                    <div className="mt-6">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">
                        {step.desc}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Academic Integrity: High-Contrast Dark Ink Manifesto Band */}
      <section
        id="prinsip"
        className="scroll-mt-20 bg-ink py-16 text-paper-2 sm:py-24"
      >
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-paper-2">
                Mendampingi berpikir, bukan menggantikanmu.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper-2/80">
                TelisikRiset hadir sebagai teman diskusi dan brainstorming
                akademik. Kamu tetap menjadi penulis dan pemilik penuh atas
                skripsimu, dengan arahan yang membantumu memahami setiap bagiannya.
              </p>

              <div className="mt-7 border-l-2 border-[var(--color-peach)] pl-4">
                <p className="font-display text-base font-semibold text-paper-2">
                  Bukan jasa pembuatan skripsi (joki)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-paper-2/75">
                  Keputusan akhir persetujuan judul, draft, dan kelulusan tetap
                  berada di tangan dosen pembimbing serta hasil kerjamu sendiri.
                </p>
              </div>
            </div>

            <div className="grid border-t border-paper-2/15 sm:grid-cols-2 lg:col-span-7 lg:border-t-0">
              {INTEGRITY_PILLARS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`border-b border-paper-2/15 py-6 sm:px-6 ${
                    idx % 2 === 1 ? "sm:border-l" : "sm:pl-0"
                  }`}
                >
                  <h3 className="font-display text-lg font-semibold text-paper-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper-2/75">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
