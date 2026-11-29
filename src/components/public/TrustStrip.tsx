const SPECIFICATIONS = [
  {
    title: "Modular per bab",
    desc: "Pilih Bab 1, Bab 2, atau Bab 3 saja sesuai titik progres skripsimu.",
  },
  {
    title: "Diskusi 1-on-1",
    desc: "Bukan kelas massal. Seluruh sesi fokus membedah topik risetmu.",
  },
  {
    title: "Khusus kualitatif",
    desc: "Fokus Public Relations dan terbuka untuk seluruh rumpun Ilmu Komunikasi.",
  },
  {
    title: "Etika akademik",
    desc: "Pendampingan berpikir dan penyusunan logika, bukan jasa joki.",
  },
  {
    title: "Tarif flat Bandung",
    desc: "Satu harga transparan untuk semua kampus Bandung dengan opsi DP 50%.",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Spesifikasi layanan TelisikRiset"
      className="border-y border-rule bg-paper-2"
    >
      <div className="container">
        <dl className="grid divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {SPECIFICATIONS.map((item) => (
            <div
              key={item.title}
              className="py-5 sm:px-4 first:sm:pl-0 last:sm:pr-0 lg:py-6"
            >
              <dt className="font-display text-base font-semibold text-ink">
                {item.title}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-ink-2">
                {item.desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
