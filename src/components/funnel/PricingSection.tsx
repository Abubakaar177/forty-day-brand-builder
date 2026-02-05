import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const packages = [
  {
    name: "Starter Package",
    serviceCharge: "Rs. 250,000",
    productCost: "Rs. 100,000",
    details: "100 perfumes @ Rs. 1,000",
    tagline: "Perfect for testing the market with lower investment",
  },
  {
    name: "Growth Package",
    serviceCharge: "Rs. 0",
    productCost: "MOQ: 1,000 units",
    details: null,
    tagline: "Best value for serious entrepreneurs",
    featured: true,
  },
];

const PricingSection = () => {
  const navigate = useNavigate();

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
          💼 Choose Your Brand Launch Package
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`pricing-card p-8 ${pkg.featured ? "ring-2 ring-primary" : ""}`}
          >
            {pkg.featured && (
              <div className="gold-text font-semibold text-sm mb-4">MOST POPULAR</div>
            )}
            <h3 className="text-2xl font-bold font-outfit mb-6">{pkg.name}</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Service Charges:</span>
                <span className={`font-semibold text-lg ${pkg.serviceCharge === "Rs. 0" ? "gold-text" : ""}`}>
                  {pkg.serviceCharge}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Product Cost:</span>
                <span className="font-semibold">{pkg.productCost}</span>
              </div>
              {pkg.details && (
                <div className="text-sm text-muted-foreground text-center pt-2">
                  {pkg.details}
                </div>
              )}
            </div>

            <p className="text-muted-foreground text-sm text-center mb-6">{pkg.tagline}</p>

            <button
              onClick={() => navigate("/thank-you")}
              className={`w-full py-3 rounded-xl font-semibold transition-all ${
                pkg.featured ? "gold-button" : "purple-button"
              }`}
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;