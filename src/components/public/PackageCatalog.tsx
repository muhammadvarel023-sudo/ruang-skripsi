"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  Clock,
  Sparkles,
  Compass,
  GraduationCap,
  Building2,
} from "lucide-react";
import type { CampusType, CategoryDTO, PackageDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface PackageCatalogProps {
  categories: CategoryDTO[];
  activeCategoryId: string;
  campusType: CampusType;
  nonTelkomSurcharge: number;
  addonSessionPrice: number;
  highlightedPackageId: string | null;
  onChangeCampusType: (type: CampusType) => void;
  onSelectCategory: (id: string) => void;
  onSelectPackage: (pkg: PackageDTO, category: CategoryDTO) => void;
  onOpenMatcher: () => void;
}

export function PackageCatalog({
  categories,
  activeCategoryId,
  campusType,
  nonTelkomSurcharge,
  addonSessionPrice,
  highlightedPackageId,
  onChangeCampusType,
  onSelectCategory,
  onSelectPackage,
  onOpenMatcher,
}: PackageCatalogProps) {
  const activeIndex = Math.max(
    0,
    categories.findIndex((c) => c.id === activeCategoryId)
  );
  const activeCategory = categories[activeIndex] ?? categories[0];

  if (!activeCategory) {
    return null;
  }

  const surcharge = campusType === "NON_TELKOM" ? nonTelkomSurcharge : 0;

  return (
    <section
      id="layanan"
      className="scroll-mt-20 border-t border-rule bg-paper-2 py-16 sm:py-24"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-peach-soft)] px-3 py-1 text-xs font-bold text-ink">
              Tarif &amp; Paket Pendampingan
            </span>
            <h2 className="mt-3 font-display text-ink">
              Pilih paket sesuai progres skripsimu.
            </h2>
            <p className="mt-2 max-w-[46ch] text-base text-ink-2">
              Atur asal kampus untuk melihat tarif berlaku, lalu pilih bab yang sedang
              kamu kerjakan.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMatcher}
            className="btn-quiet self-start whitespace-nowrap md:self-auto"
          >
            <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
            Bantu Pilih Paket
          </button>
        </div>

        {/* Tariff Simulator + Chapter Tabs */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="surface-cream flex flex-col justify-between gap-3 p-4 lg:col-span-5 sm:flex-row sm:items-center">
            <span className="text-sm font-bold text-ink">Asal Kampus:</span>
            <div
              role="group"
              aria-label="Pilih kategori kampus"
              className="flex gap-1.5 rounded-[14px] bg-paper-3 p-1"
            >
              <button
                type="button"
                onClick={() => onChangeCampusType("TELKOM_FKS")}
                aria-pressed={campusType === "TELKOM_FKS"}
                className={`relative flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-xs font-bold transition-colors duration-200 cursor-pointer ${campusType === "TELKOM_FKS"
                  ? "text-accent-ink"
                  : "text-ink-2 hover:text-ink"
                  }`}
              >
                {campusType === "TELKOM_FKS" && (
                  <motion.span
                    layoutId="campusTogglePill"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-[10px] bg-accent"
                  />
                )}
                <GraduationCap className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10 whitespace-nowrap">Tel-U FKS</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeCampusType("NON_TELKOM")}
                aria-pressed={campusType === "NON_TELKOM"}
                className={`relative flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-xs font-bold transition-colors duration-200 cursor-pointer ${campusType === "NON_TELKOM"
                  ? "text-accent-ink"
                  : "text-ink-2 hover:text-ink"
                  }`}
              >
                {campusType === "NON_TELKOM" && (
                  <motion.span
                    layoutId="campusTogglePill"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-[10px] bg-accent"
                  />
                )}
                <Building2 className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10 whitespace-nowrap">
                  PTS Bandung (+{formatRupiah(nonTelkomSurcharge)})
                </span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Pilih bab pendampingan"
            className="grid grid-cols-3 gap-1.5 rounded-[20px] border border-rule bg-paper-3 p-1.5 lg:col-span-7"
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`relative flex items-center justify-between gap-2 rounded-[14px] px-4 py-3 text-left transition-colors duration-200 cursor-pointer ${isActive ? "text-accent-ink" : "text-ink-2 hover:text-ink"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeChapterTab"
                      transition={APPLE_SPRING}
                      className="absolute inset-0 rounded-[14px] bg-accent shadow-sm"
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span className="block text-xs font-bold opacity-80">
                      {cat.shortLabel}
                    </span>
                    <span className="block truncate font-display text-sm sm:text-base">
                      {cat.name.replace(/^BAB\s*\d+\.\s*/i, "")}
                    </span>
                  </div>
                  <span
                    className={`num relative z-10 hidden rounded-full px-2.5 py-0.5 text-xs font-bold sm:inline-block ${isActive
                      ? "bg-paper-2/20 text-accent-ink"
                      : "bg-paper-2 text-ink"
                      }`}
                  >
                    {cat.packages.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Context Line */}
        <div className="mt-6 flex flex-col justify-between gap-2 rounded-[16px] bg-paper p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-ink">
              {activeCategory.name}
            </p>
            <p className="mt-0.5 max-w-[65ch] text-xs leading-relaxed text-ink-2">
              {activeCategory.description}
            </p>
          </div>
          <span className="shrink-0 text-xs font-bold text-accent">
            Tersedia skema DP 50%
          </span>
        </div>

        {/* Package Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, scale: 0.99, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.99, y: -6 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="mt-6"
          >
            <div
              className={`grid gap-6 ${activeCategory.packages.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
                }`}
            >
              {activeCategory.packages.map((pkg, idx) => {
                const hasDiscount =
                  pkg.discountPrice !== null && pkg.discountPrice < pkg.price;
                const basePrice = hasDiscount ? pkg.discountPrice! : pkg.price;
                const finalPrice = basePrice + surcharge;
                const originalWithSurcharge = pkg.price + surcharge;
                const dpPrice = Math.ceil(finalPrice / 2);
                const isHighlighted = highlightedPackageId === pkg.id;
                const isFeatured = pkg.isFeatured || isHighlighted;

                return (
                  <motion.article
                    key={pkg.id}
                    initial={false}
                    animate={{ y: 0 }}
                    transition={{ ...APPLE_BUBBLE_SPRING, delay: idx * 0.04 }}
                    className={`flex flex-col justify-between rounded-[20px] p-6 sm:p-7 transition-colors duration-200 ${isHighlighted
                      ? "border-2 border-accent bg-paper-2 ring-4 ring-paper-3 shadow-[var(--shadow-accent)]"
                      : isFeatured
                        ? "border-2 border-accent bg-paper-2 shadow-[var(--shadow-accent)]"
                        : "border border-rule bg-paper-2 hover:border-accent/50"
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="num text-xs font-bold text-muted">
                          Paket 0{idx + 1}
                        </span>
                        {isHighlighted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            Rekomendasi Untukmu
                          </span>
                        ) : pkg.badge ? (
                          <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-bold text-[var(--color-peach-ink)]">
                            {pkg.badge}
                          </span>
                        ) : isFeatured ? (
                          <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-bold text-[var(--color-peach-ink)]">
                            Pilihan Lengkap
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-ink">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">
                        {pkg.shortDescription}
                      </p>

                      {/* Fit Condition */}
                      <div className="mt-4 rounded-[14px] bg-paper p-3.5 text-xs leading-relaxed text-ink-2">
                        <strong className="text-accent">Cocok untuk kamu:</strong>{" "}
                        {pkg.studentCondition}
                      </div>

                      {/* Outputs */}
                      <div className="mt-5">
                        <p className="text-xs font-bold text-muted">
                          Yang kamu dapatkan:
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {pkg.outputs.map((output, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>{output}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Transparent Pricing Footer + CTA */}
                    <div className="mt-6 border-t border-rule pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                        <span className="text-accent">
                          {campusType === "TELKOM_FKS"
                            ? "Bonus 1x sesi follow-up (FKS)"
                            : `PTS Bandung (+${formatRupiah(addonSessionPrice)}/sesi)`}
                        </span>
                        {pkg.durationLabel && (
                          <span className="inline-flex items-center gap-1 text-muted">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {pkg.durationLabel}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <motion.span
                            key={`${pkg.id}-${campusType}`}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, ease: APPLE_EASE }}
                            className="num font-display text-3xl font-extrabold text-ink"
                          >
                            {formatRupiah(finalPrice)}
                          </motion.span>
                          {hasDiscount && (
                            <span className="num text-sm text-muted line-through">
                              {formatRupiah(originalWithSurcharge)}
                            </span>
                          )}
                        </div>
                        <span className="num rounded-lg bg-paper-3 px-2.5 py-1 text-xs font-bold text-ink">
                          DP {formatRupiah(dpPrice)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg, activeCategory)}
                        className={`mt-4 w-full justify-center ${isFeatured ? "btn-primary" : "btn-quiet"
                          }`}
                      >
                        Pilih Paket Pendampingan
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
