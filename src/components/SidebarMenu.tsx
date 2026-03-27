import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import streetwearTitle from "@/assets/streetwear-title.png";

type SidebarCategory = "women" | "men";

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: SidebarCategory;
  onCategoryChange: (cat: SidebarCategory) => void;
}

const womenItems = {
  classique: ["Dresses", "Skirts", "Trench Coats", "Sweaters", "Linen", "Signature Leather"],
  streetwear: ["T-Shirts", "Jeans", "Hoodies", "Sneakers", "La Playa"],
};

const menItems = {
  classique: ["Jackets", "Shirts", "Polo Shirts", "Trousers", "Signature Leather"],
  streetwear: ["T-Shirts", "Hoodies", "Bermuda", "Sneakers", "La Playa"],
};

const SidebarMenu = ({ isOpen, onClose, activeCategory, onCategoryChange }: SidebarMenuProps) => {
  const items = activeCategory === "women" ? womenItems : menItems;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.nav
            className="fixed top-0 left-0 h-full w-full md:w-1/2 bg-card z-50 flex flex-col overflow-y-auto"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
          >
            {/* Top: Category tabs + Close */}
            <div className="flex items-center justify-between px-8 pt-8 pb-4">
              <div className="flex items-center gap-6">
                <button
                  onClick={() => onCategoryChange("women")}
                  className={`font-sans-modern text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                    activeCategory === "women" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Women
                </button>
                <button
                  onClick={() => onCategoryChange("men")}
                  className={`font-sans-modern text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                    activeCategory === "men" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Men
                </button>
              </div>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="gothic-separator mx-8" />

            {/* Menu content - two columns */}
            <div className="grid grid-cols-2 gap-8 px-8 py-8">
              {/* CLASSIQUE */}
              <div>
                <span className="font-sans-modern text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-4 block">
                  Classique
                </span>
                <div className="flex flex-col gap-1.5">
                  {items.classique.map((item, i) => (
                    <motion.a
                      key={item}
                      href="#"
                      className="font-sans-modern text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                    >
                      {item}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* STREETWEAR */}
              <div>
                <span className="font-sans-modern text-sm md:text-base tracking-[0.25em] uppercase text-foreground mb-4 block">
                  Streetwear
                </span>
                <div className="flex flex-col gap-1.5">
                  {items.streetwear.map((item, i) => (
                    <motion.a
                      key={item}
                      href="#"
                      className="font-sans-modern text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.05 }}
                    >
                      {item}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
};

export default SidebarMenu;
