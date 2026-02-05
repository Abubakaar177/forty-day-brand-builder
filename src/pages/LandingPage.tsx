import HeroSection from "@/components/funnel/HeroSection";
import ServicesSection from "@/components/funnel/ServicesSection";
import SuccessStorySection from "@/components/funnel/SuccessStorySection";
import PricingSection from "@/components/funnel/PricingSection";
import CTASection from "@/components/funnel/CTASection";
import PricingTableSection from "@/components/funnel/PricingTableSection";
import FooterSection from "@/components/funnel/FooterSection";

const LandingPage = () => {
  return (
    <div className="gradient-background">
      <HeroSection />
      <ServicesSection />
      <SuccessStorySection />
      <PricingSection />
      <CTASection />
      <PricingTableSection />
      <FooterSection />
    </div>
  );
};

export default LandingPage;