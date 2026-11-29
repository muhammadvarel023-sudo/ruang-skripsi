"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { APPLE_EASE, APPLE_TRANSITION } from "@/lib/motion";

interface NavbarProps {
  brandName: string;
  onOpenMatcher: () => void;
}

const NAV_LINKS = [
  { href: "#peta-riset", label: "Peta Riset" },
  { href: "#layanan", label: "Paket" },
  { href: "#eksplorasi", label: "Metode" },
  { href: "#cara-kerja", label: "Alur" },
  { href: "#prinsip", label: "Etika" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ brandName, onOpenMatcher }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-[300] border-b border-rule transition-colors duration-200 ${
        scrolled ? "bg-paper-2/95 backdrop-blur-md" : "bg-paper-2"
      }`}
    >
      <div className="container flex h-[68px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${brandName} beranda`}
          className="group flex items-center gap-2.5 whitespace-nowrap"
        >
          <BrandLogo
            size={32}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            {brandName}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-ink-2 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2 transition-colors duration-150 hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenMatcher}
            className="btn-primary min-h-[40px] px-4 text-sm"
          >
            Mulai Konsultasi
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-rule bg-paper-2 text-ink transition-colors duration-150 hover:border-accent hover:text-accent active:translate-y-px lg:hidden cursor-pointer"
          aria-label="Menu navigasi"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* GPU-accelerated reading progress rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-accent"
      />

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...APPLE_TRANSITION, duration: 0.2, ease: APPLE_EASE }}
          className="border-t border-rule bg-paper-2 px-4 py-5 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 text-sm font-medium text-ink">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-[8px] px-3 py-2.5 transition-colors duration-150 hover:bg-paper-3 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-rule pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMatcher();
              }}
              className="btn-primary w-full justify-center"
            >
              Mulai Konsultasi
            </button>
            <a
              href="#layanan"
              onClick={() => setMobileOpen(false)}
              className="btn-quiet w-full justify-center"
            >
              Lihat Paket Pendampingan
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
