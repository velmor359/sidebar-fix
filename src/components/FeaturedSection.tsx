import { motion } from "framer-motion";

const brands = ["BALENCIAGA", "RICK OWENS", "CHROME HEARTS", "GIVENCHY", "VETEMENTS", "JULIUS"];

const FeaturedSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans-modern text-xs tracking-[0.5em] uppercase text-muted-foreground mb-4">
            Curated Selection
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl font-light text-gradient-silver">
            Featured Brands
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
          {brands.map((brand, i) => (
            <motion.div
              key={brand}
              className="bg-background flex items-center justify-center py-16 px-8 group cursor-pointer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <span className="font-sans-modern text-xs md:text-sm tracking-[0.4em] text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
