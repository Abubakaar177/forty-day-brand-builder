import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  { name: "Custom Brand Name & Logo", starter: true, growth: true },
  { name: "Premium Packaging Design", starter: true, growth: true },
  { name: "Product Bottles with Printing", starter: true, growth: true },
  { name: "Shopify Store (Fully Built)", starter: true, growth: true },
  { name: "Product Photography", starter: true, growth: true },
  { name: "Launch Ad Video", starter: true, growth: true },
  { name: "Social Media Setup", starter: true, growth: true },
  { name: "Facebook Ads + Pixel", starter: true, growth: true },
  { name: "COD Courier Setup", starter: true, growth: true },
  { name: "Payment Gateway Setup", starter: true, growth: true },
  { name: "1-on-1 Launch Guidance", starter: true, growth: true },
  { name: "Service Charges", starter: "Rs. 250,000", growth: "Rs. 0" },
  { name: "Minimum Product Order", starter: "100 units", growth: "1,000 units" },
];

const PricingTableSection = () => {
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
          Transparent Pricing — No Hidden Charges
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl overflow-hidden max-w-4xl mx-auto"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 md:p-6 font-outfit text-lg">Feature</th>
                <th className="text-center p-4 md:p-6 font-outfit text-lg">Starter</th>
                <th className="text-center p-4 md:p-6 font-outfit text-lg gold-text">Growth</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={feature.name} className={index % 2 === 0 ? "bg-secondary/10" : ""}>
                  <td className="p-4 md:p-6 text-foreground">{feature.name}</td>
                  <td className="text-center p-4 md:p-6">
                    {typeof feature.starter === "boolean" ? (
                      feature.starter ? (
                        <Check className="w-5 h-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )
                    ) : (
                      <span className="text-foreground font-medium">{feature.starter}</span>
                    )}
                  </td>
                  <td className="text-center p-4 md:p-6">
                    {typeof feature.growth === "boolean" ? (
                      feature.growth ? (
                        <Check className="w-5 h-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )
                    ) : (
                      <span className="gold-text font-medium">{feature.growth}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  );
};

export default PricingTableSection;