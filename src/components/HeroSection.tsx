import { motion } from "framer-motion";
import VelmorLogo from "./VelmorLogo";
import gothicOrnament from "@/assets/gothic-ornament.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Gothic background ornament */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={gothicOrnament}
          alt=""
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-100"
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        <VelmorLogo size="lg" />

        <motion.p
          className="font-sans-modern text-sm md:text-base tracking-[0.4em] uppercase text-silver"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Not for everyone.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Button
            variant="outline"
            className="mt-4 px-10 py-6 text-xs tracking-[0.3em] uppercase border-silver bg-transparent text-foreground hover:bg-foreground hover:text-background transition-all duration-500"
            onClick={() => document.getElementById("split-section")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore the Collection
          </Button>
        </motion.div>
      </div>

      {/* Bottom fade indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-muted-foreground to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
