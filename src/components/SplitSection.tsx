import { motion } from "framer-motion";
import classicImg from "@/assets/classic-fashion.jpg";
import streetImg from "@/assets/street-fashion.png";

const SplitSection = () => {
  return (
    <section id="split-section" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {/* Classic side */}
          <motion.div
            className="relative group overflow-hidden bg-background"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={classicImg}
                alt="Classic tailored fashion"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="font-sans-modern text-xs tracking-[0.4em] uppercase text-white/70 mb-3">
                The Heritage
              </p>
              <h3 className="font-serif-display text-5xl md:text-7xl font-light text-white">
                Classique
              </h3>
            </div>
          </motion.div>

          {/* Street side */}
          <motion.div
            className="relative group overflow-hidden bg-background"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={streetImg}
                alt="Gothic streetwear fashion"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="font-sans-modern text-xs tracking-[0.4em] uppercase text-white/70 mb-3">
                The Edge
              </p>
              <h3 className="font-serif-display text-5xl md:text-7xl font-light text-white italic">
                Streetwear
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SplitSection;
