import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Daily Orders" },
  { value: "5 Crore+", label: "Monthly Revenue" },
  { value: "150k+", label: "Happy Customers" },
  { value: "2 Years", label: "to Scale" },
];

const SuccessStorySection = () => {
  return (
    <section className="section-container py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-outfit mb-4">
          Our Success Story: <span className="gold-text">Elyscents</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Using the same system, Elyscents grew into one of Pakistan's leading online perfume brands.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 text-center"
          >
            <div className="text-3xl md:text-4xl font-bold font-outfit gold-text mb-2">
              {stat.value}
            </div>
            <div className="text-muted-foreground text-sm md:text-base">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl p-8 max-w-3xl mx-auto"
      >
        <p className="text-lg italic text-muted-foreground text-center mb-6">
          "Starting from zero, we built Elyscents into a brand that now ships 500+ orders daily. 
          The same proven system is now available to you."
        </p>
        <div className="text-center">
          <p className="text-xl font-semibold font-outfit">From Startup to Market Leader</p>
        </div>
      </motion.div>
    </section>
  );
};

export default SuccessStorySection;