import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const VerifiedSection = () => {
  return (
    <section className="py-24 px-6">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <ShieldCheck className="mx-auto mb-6 text-muted-foreground" size={40} strokeWidth={1} />

        <h2 className="font-serif-display text-3xl md:text-4xl font-light text-gradient-silver mb-6">
          Verified Only
        </h2>

        <p className="font-sans-modern text-sm leading-relaxed text-muted-foreground max-w-xl mx-auto">
          Every piece on VELMOR is authenticated and verified. We partner exclusively with trusted
          ateliers and verified sellers. No exceptions.
        </p>

        <div className="gothic-separator mt-16 mx-auto max-w-xs" />
      </motion.div>
    </section>
  );
};

export default VerifiedSection;
