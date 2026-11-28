"use client";

import { useState } from "react";
import {
  BookMarked,
  Users,
  MessageSquareText,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Pilih Bab & Paket",
    desc: "Pilih paket Bab 1, Bab 2, atau Bab 3 sesuai titik progres skripsimu.",
  },
  {
    num: "02",
    title: "Isi Form Singkat",
    desc: "Tulis nama, prodi, pendekatan riset, serta topik atau kendala utamamu.",
  },
  {
    num: "03",
    title: "Konfirmasi Chat",
    desc: "Kode pesanan otomatis siap dikirim ke admin via Telegram atau LINE.",
  },
  {
    num: "04",
    title: "Diskusi 1-on-1",
    desc: "Brainstorming, bedah draft, dan susun rencana tindak lanjut bimbingan.",
  },
];

const INTEGRITY_PILLARS = [
  {
    icon: BookMarked,
    title: "Diskusi Berbasis Literatur",
    desc: "Rekomendasi teori dan metode berangkat dari rujukan ilmiah yang dapat ditelusuri.",
  },
  {
    icon: Users,
    title: "Mentoring Kolaboratif 1-on-1",
    desc: "Setiap keputusan judul, kerangka konsep, dan desain riset didiskusikan dua arah.",
  },
  {
    icon: MessageSquareText,
    title: "Memahami Riset Sendiri",
    desc: "Membantumu menguasai logika penelitian agar percaya diri saat bimbingan dan sidang.",
  },
  {
    icon: ShieldCheck,
    title: "Tanggung Jawab Akademik",
    desc: "Kami mendampingi proses berpikirmu, bukan menggantikan hak dan tugas menulismu.",
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* How It Works: Connected 4-Step Visual Process Timeline */}
      <section
        id="cara-kerja"
        className="scroll-mt-20 border-t border-rule bg-paper-2 py-16 sm:py-24"
      >
        <div className="container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-3 px-3 py-1 text-xs font-bold text-accent">
                Alur Pemesanan &amp; Sesi
              </span>
              <h2 className="mt-3 font-display text-ink">
                Empat langkah mudah untuk mulai berdiskusi.
              </h2>
              <p className="mt-2 max-w-[46ch] text-base text-ink-2">
                Prosesnya ringkas dari memilih paket sampai menyepakati jadwal sesi
                bersama mentor.
              </p>
            </div>
            <a href="#layanan" className="btn-quiet self-start md:self-auto">
              Temukan Arah Penelitianmu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative mt-10">
            {/* Horizontal connector line on desktop */}
            <div
              aria-hidden="true"
              className="absolute left-8 right-8 top-10 hidden h-[2px] bg-rule lg:block"
            />

            <ol className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <li key={step.num}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      onMouseEnter={() => setActiveStep(i)}
                      className={`flex h-full w-full flex-col justify-between rounded-[20px] border p-6 text-left transition-colors duration-200 active:translate-y-px cursor-pointer ${
                        isActive
                          ? "border-accent bg-paper shadow-[var(--shadow-card)]"
                          : "border-rule bg-paper-2 hover:border-accent/50"
                      }`}
                    >
                      <span
                        className={`num inline-flex h-10 w-10 items-center justify-center rounded-[12px] text-sm font-extrabold transition-colors duration-200 ${
                          isActive
                            ? "bg-accent text-accent-ink"
                            : "bg-paper-3 text-accent"
                        }`}
                      >
                        {step.num}
                      </span>

                      <div className="mt-5">
                        <h3 className="font-display text-lg font-bold text-ink">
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
        </div>
      </section>

      {/* Academic Integrity: Warm Soft Lavender Credibility Section */}
      <section
        id="prinsip"
        className="scroll-mt-20 border-t border-rule bg-paper-3 py-16 sm:py-24"
      >
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-bold text-[var(--color-peach-ink)]">
                Komitmen Etika Akademik
              </span>
              <h2 className="mt-3 font-display text-ink">
                Mendampingi berpikir, bukan menggantikanmu.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-2">
                TelisikRiset hadir sebagai teman diskusi dan brainstorming akademik. Kamu
                tetap menjadi penulis dan pemilik penuh atas skripsimu, dengan arahan yang
                membantumu memahami setiap bagiannya.
              </p>

              <div className="mt-6 rounded-[18px] border border-rule bg-paper-2 p-5">
                <p className="font-display text-sm font-bold text-ink">
                  Bukan Jasa Pembuatan Skripsi (Joki)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                  Keputusan akhir persetujuan judul, draft, dan kelulusan tetap berada di
                  tangan dosen pembimbing serta hasil kerjamu sendiri.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {INTEGRITY_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="surface-card p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-paper-3 text-accent">
                    <item.icon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">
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
