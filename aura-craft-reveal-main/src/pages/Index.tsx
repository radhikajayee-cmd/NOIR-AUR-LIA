import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VideoShowcase from "@/components/VideoShowcase";
import ScrollScenes from "@/components/ScrollScenes";
import CollectionSection from "@/components/CollectionSection";
import CraftsmanshipSection from "@/components/CraftsmanshipSection";
import FeaturesSection from "@/components/FeaturesSection";
import LookbookSection from "@/components/LookbookSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <VideoShowcase />
    <ScrollScenes />
    <CollectionSection />
    <CraftsmanshipSection />
    <FeaturesSection />
    <LookbookSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
