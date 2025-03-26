
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import DestinationsSection from "../components/DestinationsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CommunitySection from "../components/CommunitySection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const Index = () => {
  // Removing the unnecessary animation logic since we're now handling it in the MotionWrapper component
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <DestinationsSection />
      <TestimonialsSection />
      <CommunitySection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
