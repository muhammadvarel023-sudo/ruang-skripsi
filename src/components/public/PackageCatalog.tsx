"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock } from "lucide-react";
import type { CategoryDTO, PackageDTO } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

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
            <h2 className="font-display text-ink">
              Pilih paket sesuai progres skripsimu.
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-base leading-relaxed text-ink-2">
              Tarif flat untuk seluruh kampus di Bandung. Langsung pilih bab
              kualitatif yang sedang kamu kerjakan.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMatcher}
            className="btn-quiet self-start whitespace-nowrap md:self-auto"
          >
            Bingung pilih yang mana?
          </button>
        </div>

        {/* Clean Architectural Chapter Tab Bar */}
        <div
          role="tablist"
          aria-label="Pilih bab pendampingan"
          className="mt-8 grid grid-cols-3 border-b border-rule"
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
                className={`relative flex items-baseline justify-between gap-2 px-3 py-4 text-left transition-colors duration-150 sm:px-5 cursor-pointer ${
                  isActive
                    ? "text-ink"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`block text-xs font-semibold ${
                      isActive ? "text-accent" : "text-muted"
                    }`}
                  >
                    {cat.shortLabel}
                  </span>
                  <span className="mt-0.5 block truncate font-display text-base font-semibold sm:text-lg">
                    {cat.name.replace(/^BAB\s*\d+\.\s*/i, "")}
                  </span>
                </div>
                <span className="num hidden text-xs font-medium text-muted sm:inline-block">
                  {cat.packages.length} paket
                </span>

                {isActive && (
                  <motion.span
                    layoutId="activeChapterTab"
                    transition={APPLE_SPRING}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Category Context Line */}
        <div className="mt-6 flex flex-col justify-between gap-3 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-xl font-semibold text-ink">
              {activeCategory.name}
            </p>
            <p className="mt-1 max-w-[66ch] text-sm leading-relaxed text-ink-2">
              {activeCategory.description}
            </p>
          </div>
          <p className="shrink-0 text-xs font-semibold text-accent">
            Tersedia skema DP 50% untuk mengunci jadwal
          </p>
        </div>

        {/* Package Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="mt-8"
          >
            <div
              className={`grid gap-6 ${
                activeCategory.packages.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {activeCategory.packages.map((pkg) => {
                const hasDiscount =
                  pkg.discountPrice !== null && pkg.discountPrice < pkg.price;
                const finalPrice = hasDiscount ? pkg.discountPrice! : pkg.price;
                const dpPrice = Math.ceil(finalPrice / 2);
                const isHighlighted = highlightedPackageId === pkg.id;
                const isFeatured = pkg.isFeatured || isHighlighted;

                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-[12px] border bg-paper-2 transition-colors duration-150 ${
                      isHighlighted
                        ? "border-accent ring-2 ring-accent/20"
                        : isFeatured
                          ? "border-accent"
                          : "border-rule hover:border-accent/60"
                    }`}
                  >
                    {/* Crisp architectural top accent rule for featured/recommended */}
                    <div
                      className={`h-[3px] w-full ${
                        isFeatured ? "bg-accent" : "bg-transparent"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        {(isHighlighted || pkg.badge || isFeatured) && (
                          <p className="text-xs font-semibold text-accent">
                            {isHighlighted
                              ? "Rekomendasi sesuai progresmu"
                              : pkg.badge || "Pilihan lengkap"}
                          </p>
                        )}

                        <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                          {pkg.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                          {pkg.shortDescription}
                        </p>

                        {/* Fit Condition: editorial left-border callout (no nested card) */}
                        <div className="mt-5 border-l-2 border-accent/60 pl-3.5 text-xs leading-relaxed text-ink-2">
                          <span className="font-semibold text-ink">
                            Cocok untuk kamu:
                          </span>{" "}
                          {pkg.studentCondition}
                        </div>

                        {/* Outputs */}
                        <div className="mt-6 border-t border-rule pt-5">
                          <p className="text-xs font-semibold text-muted">
                            Yang kamu dapatkan
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {pkg.outputs.map((output, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                                  strokeWidth={2.4}
                                  aria-hidden="true"
                                />
                                <span>{output}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Pricing Footer + CTA */}
                      <div className="mt-7 border-t border-rule pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                          {pkg.durationLabel && (
                            <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
                              <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                              {pkg.durationLabel}
                            </span>
                          )}
                          <span>
                            Sesi ekstra +{formatRupiah(addonSessionPrice)}
                          </span>
                        </div>

                        <div className="mt-3.5 flex items-baseline justify-between gap-2">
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
                          <span className="num text-xs font-semibold text-accent">
                            DP {formatRupiah(dpPrice)}
                          </span>
                        </div>

                        <motion.button
                          type="button"
                          onClick={() => onSelectPackage(pkg, activeCategory)}
                          whileTap={{ scale: 0.985 }}
                          transition={APPLE_SPRING}
                          className={`mt-5 w-full justify-center ${
                            isFeatured ? "btn-primary" : "btn-quiet"
                          }`}
                        >
                          Pilih Paket Ini
                        </motion.button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
