import {
  Layers,
  MessageSquareHeart,
  Compass,
  ShieldCheck,
  ReceiptText,
} from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Layers,
    title: "Modular per Bab",
    desc: "Pilih Bab 1, 2, atau 3 saja sesuai progresmu.",
  },
  {
    icon: MessageSquareHeart,
    title: "Diskusi 1-on-1",
    desc: "Bukan kelas massal, fokus pada risetmu.",
  },
  {
    icon: Compass,
    title: "Spesialis Kualitatif",
    desc: "Fokus Public Relations & rumpun Ilmu Komunikasi.",
  },
  {
    icon: ShieldCheck,
    title: "Etika Akademik",
    desc: "Pendampingan berpikir, bukan jasa joki.",
  },
  {
    icon: ReceiptText,
    title: "Tarif Flat Transparan",
    desc: "Satu harga per paket & opsi DP 50% jelas.",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Keunggulan layanan TelisikRiset"
      className="border-y border-rule bg-paper-2 py-8 sm:py-10"
    >
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[16px] bg-paper p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-paper-3 text-accent">
                <item.icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-ink">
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
