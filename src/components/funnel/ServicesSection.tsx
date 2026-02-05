import { motion } from "framer-motion";
import { Check } from "lucide-react";

const services = [
  "Custom Brand Name & Logo",
  "Premium Packaging & Label Design",
  "Product Bottles with Printing",
  "Shopify Store (Fully Built)",
  "Product Photography + 1 Launch Ad Video",
  "Social Media Account Setup",
  "Facebook Ad Manager + Pixel Integration",
  "COD Courier + Payment Setup",
  "1-on-1 Guidance Till Launch",
];

const ServicesSection = () => {
  return (
    <section className="section-container py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="purple-card p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-outfit mb-4">
            🟣 What We'll Do For You — In Just 40 Days
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We don't just design logos or sell courses. We build your entire brand from scratch, ready to sell.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-success flex items-center justify-center">
                <Check className="w-4 h-4 text-success-foreground" />
              </div>
              <span className="text-foreground">{service}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ServicesSection;