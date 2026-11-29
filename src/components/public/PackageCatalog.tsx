"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Clock, Compass, Sparkles } from "lucide-react";
import type { CategoryDTO, PackageDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_BUBBLE_SPRING, APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface PackageCatalogProps {
  categories: CategoryDTO[];
  activeCategoryId: string;
  addonSessionPrice: number;
  highlightedPackageId: string | null;
  onSelectCategory: (id: string) => void;
  onSelectPackage: (pkg: PackageDTO, category: CategoryDTO) => void;
  onOpenMatcher: () => void;
}

export function PackageCatalog({
  categories,
  activeCategoryId,
  addonSessionPrice,
  highlightedPackageId,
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

  return (
    <section
      id="layanan"
      className="scroll-mt-20 border-t border-rule bg-paper-2 py-16 sm:py-24"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[var(--color-peach-soft)] px-3 py-1 text-xs font-semibold text-ink">
              Tarif &amp; Paket Pendampingan
            </span>
            <h2 className="mt-3 font-display text-ink">
              Pilih paket sesuai progres skripsimu.
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-ink-2">
              Tarif flat untuk seluruh kampus di Bandung. Langsung pilih bab
              kualitatif yang sedang kamu kerjakan.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMatcher}
            className="btn-quiet self-start whitespace-nowrap md:self-auto"
          >
            <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Bantu Pilih Paket</span>
          </button>
        </div>

        {/* Vibrant Segmented Chapter Tabs */}
        <div
          role="tablist"
          aria-label="Pilih bab pendampingan"
          className="mt-8 grid grid-cols-3 gap-1.5 rounded-[16px] border border-rule bg-paper-3 p-1.5"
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
                className={`relative flex items-center justify-between gap-2 rounded-[12px] px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                  isActive ? "text-accent-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeChapterTab"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-[12px] bg-accent shadow-sm"
                  />
                )}
                <div className="relative z-10 min-w-0">
                  <span className="block text-xs font-semibold opacity-85">
                    {cat.shortLabel}
                  </span>
                  <span className="block truncate font-display text-sm font-semibold sm:text-base">
                    {cat.name.replace(/^BAB\s*\d+\.\s*/i, "")}
                  </span>
                </div>
                <span
                  className={`num relative z-10 hidden rounded-full px-2.5 py-0.5 text-xs font-semibold sm:inline-block ${
                    isActive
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

        {/* Category Context Line */}
        <div className="mt-6 flex flex-col justify-between gap-2 rounded-[14px] border border-rule bg-paper p-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              {activeCategory.name}
            </p>
            <p className="mt-0.5 max-w-[66ch] text-xs leading-relaxed text-ink-2">
              {activeCategory.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[var(--color-peach-soft)] px-3 py-1 text-xs font-semibold text-ink">
            Tersedia skema DP 50%
          </span>
        </div>

        {/* Package Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="mt-6"
          >
            <div
              className={`grid gap-6 ${
                activeCategory.packages.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {activeCategory.packages.map((pkg, idx) => {
                const hasDiscount =
                  pkg.discountPrice !== null && pkg.discountPrice < pkg.price;
                const finalPrice = hasDiscount ? pkg.discountPrice! : pkg.price;
                const dpPrice = Math.ceil(finalPrice / 2);
                const isHighlighted = highlightedPackageId === pkg.id;
                const isFeatured = pkg.isFeatured || isHighlighted;

                return (
                  <motion.article
                    key={pkg.id}
                    initial={false}
                    animate={{ y: 0 }}
                    transition={{ ...APPLE_BUBBLE_SPRING, delay: idx * 0.04 }}
                    className={`flex flex-col justify-between overflow-hidden rounded-[16px] bg-paper-2 transition-colors duration-150 ${
                      isHighlighted
                        ? "border-2 border-accent ring-4 ring-paper-3 shadow-[var(--shadow-accent)]"
                        : isFeatured
                          ? "border-2 border-accent shadow-[var(--shadow-accent)]"
                          : "border border-rule shadow-[var(--shadow-card)] hover:border-accent/60"
                    }`}
                  >
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-muted">
                          {activeCategory.shortLabel}
                        </span>
                        {isHighlighted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-ink">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            <span>Rekomendasi Untukmu</span>
                          </span>
                        ) : pkg.badge ? (
                          <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-semibold text-ink">
                            {pkg.badge}
                          </span>
                        ) : isFeatured ? (
                          <span className="rounded-full bg-[var(--color-peach)] px-3 py-1 text-xs font-semibold text-ink">
                            Pilihan Lengkap
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">
                        {pkg.shortDescription}
                      </p>

                      {/* Fit Condition */}
                      <div className="mt-4 border-l-2 border-accent bg-paper px-3.5 py-2.5 text-xs leading-relaxed text-ink-2">
                        <strong className="text-accent">Cocok untuk kamu:</strong>{" "}
                        {pkg.studentCondition}
                      </div>

                      {/* Outputs */}
                      <div className="mt-5">
                        <p className="text-xs font-semibold text-muted">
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
                    <div className="border-t border-rule bg-paper/60 px-6 py-5 sm:px-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                        <span className="text-accent">
                          Tarif flat Bandung (Add-on +{formatRupiah(addonSessionPrice)}/sesi)
                        </span>
                        {pkg.durationLabel && (
                          <span className="inline-flex items-center gap-1 text-muted">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{pkg.durationLabel}</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="num font-display text-3xl font-semibold text-ink">
                            {formatRupiah(finalPrice)}
                          </span>
                          {hasDiscount && (
                            <span className="num text-sm text-muted line-through">
                              {formatRupiah(pkg.price)}
                            </span>
                          )}
                        </div>
                        <span className="num rounded-[8px] bg-paper-3 px-2.5 py-1 text-xs font-semibold text-ink">
                          DP {formatRupiah(dpPrice)}
                        </span>
                      </div>

                      <motion.button
                        type="button"
                        onClick={() => onSelectPackage(pkg, activeCategory)}
                        whileTap={{ scale: 0.985 }}
                        transition={APPLE_SPRING}
                        className={`mt-4 w-full justify-center ${
                          isFeatured ? "btn-primary" : "btn-quiet"
                        }`}
                      >
                        <span>Pilih Paket Pendampingan</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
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
