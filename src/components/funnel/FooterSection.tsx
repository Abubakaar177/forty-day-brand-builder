import { motion } from "framer-motion";

const FooterSection = () => {
  return (
    <footer className="section-container py-16 md:py-20 border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center space-y-6"
      >
        <p className="text-xl md:text-2xl font-outfit font-semibold">
          You're not just launching a product — you're stepping into a new identity:{" "}
          <span className="gold-text">Brand Owner.</span>
        </p>

        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Your vision + our team = fully launched business in 40–60 days.
        </p>

        <div className="inline-block glass-card rounded-full px-6 py-3">
          <p className="text-primary font-semibold">
            ⚡ Limited to 20 clients per month
          </p>
        </div>

        <div className="pt-8 text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} XYZ. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
};

export default FooterSection;