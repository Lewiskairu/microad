import HeroSection from "./components/HeroSection";
import AuthorityTicker from "./components/AuthorityTicker";
import ExecutionSteps from "./components/ExecutionSteps";
import ServicesSection from "./components/ServicesSection";
import WhyMicroAD from "./components/WhyMicroAD";
import IndustriesSection from "./components/IndustriesSection";
import FounderStatement from "./components/FounderStatement";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactCTA from "./components/ContactCTA";

export default function HomePage() {
  return (
    <div className="bg-navy-primary text-text-primary">
      <HeroSection />
      <AuthorityTicker />
      <ExecutionSteps />
      <ServicesSection />
      <WhyMicroAD />
      <IndustriesSection />
      <FounderStatement />
      <TestimonialsSection />
      <ContactCTA />
      
    </div>
  );
}
