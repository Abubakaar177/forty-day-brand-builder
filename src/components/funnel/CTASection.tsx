import { motion } from "framer-motion";
import { Target, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="section-container py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-outfit mb-4">
          🚀 Get Started — Book Your Free Strategy Call
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          Launching 20–30 brands every month
        </p>

        <motion.button
          onClick={() => navigate("/thank-you")}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="gold-button px-10 py-5 rounded-2xl text-xl font-bold inline-flex items-center gap-3 animate-glow-pulse"
        >
          <Target className="w-6 h-6" />
          Get My Free Strategy Call
        </motion.button>

        <div className="flex items-center justify-center gap-2 mt-6 text-success">
          <Shield className="w-5 h-5" />
          <span className="text-sm">No spam. Your data is 100% secure.</span>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;