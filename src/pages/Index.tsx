import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import QuoteSection from "@/components/QuoteSection";
import BrandSection from "@/components/BrandSection";
import ServicesSection from "@/components/ServicesSection";
import PerceptionSection from "@/components/PerceptionSection";
import FounderSection from "@/components/FounderSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <QuoteSection />
      <BrandSection />
      <ServicesSection />
      <PerceptionSection />
      <FounderSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
