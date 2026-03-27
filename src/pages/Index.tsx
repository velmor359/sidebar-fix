import { useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SidebarMenu from "@/components/SidebarMenu";
import FeaturedSection from "@/components/FeaturedSection";
import VerifiedSection from "@/components/VerifiedSection";
import SplitSection from "@/components/SplitSection";
import SocialFloating from "@/components/SocialFloating";

type SidebarCategory = "women" | "men";

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SidebarCategory>("women");

  const openSidebar = (category: SidebarCategory) => {
    setActiveCategory(category);
    setMenuOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {/* Mobile: hamburger menu */}
        <button
          onClick={() => openSidebar("women")}
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Open menu"
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>

        {/* Desktop: WOMEN / MEN buttons */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => openSidebar("women")}
            className="font-sans-modern text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Women
          </button>
          <button
            onClick={() => openSidebar("men")}
            className="font-sans-modern text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Men
          </button>
        </div>

        <span className="font-serif-display text-sm tracking-[0.3em] text-gradient-silver">
          VELMOR
        </span>

        <div className="w-[22px] md:w-[120px]" /> {/* Spacer for symmetry */}
      </motion.header>

      <SidebarMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <SocialFloating />

      <main>
        <HeroSection />

        <div className="gothic-separator mx-auto max-w-2xl" />

        <FeaturedSection />

        <div className="gothic-separator mx-auto max-w-2xl" />

        <VerifiedSection />

        <SplitSection />

        {/* Footer */}
        <footer className="py-16 px-6 text-center">
          <div className="gothic-separator mx-auto max-w-xs mb-12" />
          <p className="font-sans-modern text-xs tracking-[0.4em] uppercase text-muted-foreground">
            © 2026 VELMOR — All rights reserved
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
