import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";

interface FormData {
  fullName: string;
  email: string;
  whatsapp: string;
  businessTimeline: string;
  hasInvestment: string;
  seenElyscents: string;
  categories: string[];
}

const ThankYouPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    whatsapp: "",
    businessTimeline: "",
    hasInvestment: "",
    seenElyscents: "",
    categories: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCategoryChange = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.whatsapp) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call - ready for Supabase integration
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Form Data (ready for Supabase):", formData);
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "🎉 Booking Confirmed!",
      description: "We'll contact you within 24 hours.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="gradient-background min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-lg"
        >
          <div className="w-20 h-20 rounded-full bg-success flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-success-foreground" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-outfit mb-4">
            Your Slot is Locked! 🔒
          </h2>
          <p className="text-muted-foreground text-lg">
            Our team will reach out to you within the next 24 hours to schedule your strategy call.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="gradient-background min-h-screen py-12 md:py-20 px-4">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit mb-4">
            Book Your 1-on-1 Brand Strategy Call
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get personalized guidance and discover how to launch your ecommerce brand in 30–60 days.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-6 md:p-10 max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="input-field w-full px-4 py-3 rounded-xl"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address <span className="text-destructive">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="input-field w-full px-4 py-3 rounded-xl"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                WhatsApp Number <span className="text-destructive">*</span>
              </label>
              <input
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleInputChange}
                className="input-field w-full px-4 py-3 rounded-xl"
                placeholder="+92 300 1234567"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                How soon are you willing to open your ecommerce business?
              </label>
              <div className="flex flex-wrap gap-3">
                {["Now", "Later", "Never"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleRadioChange("businessTimeline", option)}
                    className={`px-5 py-2 rounded-full border transition-all ${
                      formData.businessTimeline === option
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Do you have investment ready?
              </label>
              <div className="flex gap-3">
                {["Yes", "No"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleRadioChange("hasInvestment", option)}
                    className={`px-5 py-2 rounded-full border transition-all ${
                      formData.hasInvestment === option
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Have you seen Elyscents perfume brand?
              </label>
              <div className="flex gap-3">
                {["Yes", "No"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleRadioChange("seenElyscents", option)}
                    className={`px-5 py-2 rounded-full border transition-all ${
                      formData.seenElyscents === option
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Interested category (select all that apply)
              </label>
              <div className="flex flex-wrap gap-3">
                {["Perfume", "Beard Oil", "Pain Relief Oils"].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-5 py-2 rounded-full border transition-all ${
                      formData.categories.includes(category)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full purple-button py-4 rounded-xl text-lg font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Processing..." : "Confirm Booking & Lock My Slot"}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ThankYouPage;