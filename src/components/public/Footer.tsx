import Link from "next/link";
import { Lock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

interface FooterProps {
  brandName: string;
}

export function Footer({ brandName }: FooterProps) {
  return (
    <footer className="border-t border-paper-2/15 bg-ink py-14 text-paper-2/85">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 border-b border-paper-2/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo size={34} variant="light" />
              <p className="font-display text-2xl font-semibold text-paper-2 sm:text-3xl">
                {brandName}
              </p>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-paper-2/75">
              Platform pendampingan, brainstorming, dan konsultasi metodologi
              penelitian skripsi kualitatif Ilmu Komunikasi (fokus PR dan
              peminatan komunikasi lainnya) secara 1-on-1.
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-paper-2"
          >
            <a
              href="#peta-riset"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              Peta Riset
            </a>
            <a
              href="#layanan"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              Paket
            </a>
            <a
              href="#eksplorasi"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              Metode
            </a>
            <a
              href="#cara-kerja"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              Alur
            </a>
            <a
              href="#prinsip"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              Etika
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-peach)]"
            >
              FAQ
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-[8px] border border-paper-2/25 bg-paper-2/10 px-3.5 py-2 text-xs font-semibold text-paper-2 transition-colors duration-150 hover:border-accent hover:bg-accent whitespace-nowrap"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Dashboard Admin
            </Link>
          </nav>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-paper-2/65">
          {brandName}: Mendampingi mahasiswa memahami, mengeksplorasi, dan
          mengembangkan penelitiannya sendiri.
        </p>
      </div>
    </footer>
  );
}
