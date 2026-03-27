import { motion } from "framer-motion";

interface VelmorLogoProps {
  size?: "sm" | "lg";
}

const VelmorLogo = ({ size = "lg" }: VelmorLogoProps) => {
  const textSize = size === "lg" ? "text-6xl md:text-8xl lg:text-9xl" : "text-2xl";
  const tracking = size === "lg" ? "tracking-[0.3em]" : "tracking-[0.2em]";

  return (
    <motion.div
      className={`flex items-center justify-center ${tracking}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* Classic serif half */}
      <span className={`${textSize} font-serif-display font-light text-gradient-silver`}>
        VEL
      </span>
      <span className={`${textSize} font-serif-display font-light text-gradient-silver`}>
        MOR
      </span>
    </motion.div>
  );
};

export default VelmorLogo;
