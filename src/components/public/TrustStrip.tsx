import {
  Compass,
  Layers,
  MessageSquareHeart,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

const SPECIFICATIONS = [
  {
    icon: Layers,
    title: "Modular per bab",
    desc: "Pilih Bab 1, Bab 2, atau Bab 3 sesuai progres skripsimu.",
    tone: "bg-paper-3 text-accent",
  },
  {
    icon: MessageSquareHeart,
    title: "Diskusi 1-on-1",
    desc: "Bukan kelas massal. Sesi fokus membedah topik risetmu.",
    tone: "bg-[var(--color-peach-soft)] text-ink",
  },
  {
    icon: Compass,
    title: "Khusus kualitatif",
    desc: "Fokus Public Relations dan seluruh rumpun Ilmu Komunikasi.",
    tone: "bg-paper-3 text-accent",
  },
  {
    icon: ShieldCheck,
    title: "Etika akademik",
    desc: "Pendampingan menyusun logika riset, bukan jasa joki.",
    tone: "bg-[var(--color-peach-soft)] text-ink",
  },
  {
    icon: ReceiptText,
    title: "Tarif flat Bandung",
    desc: "Satu harga transparan untuk semua kampus plus opsi DP 50%.",
    tone: "bg-paper-3 text-accent",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Keunggulan layanan TelisikRiset"
      className="border-y border-rule bg-paper-2 py-8 sm:py-10"
    >
      <div className="container">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {SPECIFICATIONS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[12px] border border-rule bg-paper p-4"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ${item.tone}`}
              >
                <item.icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-ink">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
