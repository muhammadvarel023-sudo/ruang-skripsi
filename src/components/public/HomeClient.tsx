"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { CategoryDTO, PackageDTO, SiteSettings } from "@/lib/types";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { TrustStrip } from "./TrustStrip";
import { ThesisFlowDiagram } from "./ThesisFlowDiagram";
import { PackageCatalog } from "./PackageCatalog";
import { ChapterShowcase } from "./ChapterShowcase";
import { HowItWorks } from "./HowItWorks";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { QuickMatcherModal } from "./QuickMatcherModal";
import { OrderDrawer } from "./OrderDrawer";

interface HomeClientProps {
  categories: CategoryDTO[];
  settings: SiteSettings;
}

export function HomeClient({ categories, settings }: HomeClientProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id ?? ""
  );
  const [highlightedPackageId, setHighlightedPackageId] = useState<string | null>(
    null
  );
  const [matcherOpen, setMatcherOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<{
    pkg: PackageDTO;
    category: CategoryDTO;
  } | null>(null);

  const jumpToChapter = (chapterIndex: number) => {
    const target = categories[chapterIndex];
    if (target) {
      setActiveCategoryId(target.id);
      setHighlightedPackageId(null);
    }
    const el = document.getElementById("layanan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleRecommend = (categoryId: string, packageId: string) => {
    setActiveCategoryId(categoryId);
    setHighlightedPackageId(packageId);
    setMatcherOpen(false);
    const el = document.getElementById("layanan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <Navbar
          brandName={settings.brand_name}
          onOpenMatcher={() => setMatcherOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero
            categories={categories}
            onOpenMatcher={() => setMatcherOpen(true)}
            onSelectChapterFromHero={jumpToChapter}
          />

          <TrustStrip />

          <ThesisFlowDiagram onJumpToChapter={jumpToChapter} />

          <PackageCatalog
            categories={categories}
            activeCategoryId={activeCategoryId}
            addonSessionPrice={settings.addon_session_price}
            highlightedPackageId={highlightedPackageId}
            onSelectCategory={(id) => {
              setActiveCategoryId(id);
              setHighlightedPackageId(null);
            }}
            onSelectPackage={(pkg, category) => setSelectedOrder({ pkg, category })}
            onOpenMatcher={() => setMatcherOpen(true)}
          />

          <ChapterShowcase onJumpToChapter={jumpToChapter} />

          <HowItWorks />
          <FaqSection />
        </main>

        <Footer brandName={settings.brand_name} />

        <QuickMatcherModal
          open={matcherOpen}
          categories={categories}
          onClose={() => setMatcherOpen(false)}
          onRecommend={handleRecommend}
        />

        <OrderDrawer
          selected={selectedOrder}
          settings={settings}
          onClose={() => setSelectedOrder(null)}
        />
      </div>
    </MotionConfig>
  );
}
