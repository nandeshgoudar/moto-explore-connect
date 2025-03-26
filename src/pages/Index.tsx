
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
  useEffect(() => {
    const initAnimations = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const animateClass = entry.target.getAttribute("data-animate");
              if (animateClass) {
                entry.target.classList.add(animateClass);
              }
            }
          });
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0.1,
        }
      );

      document.querySelectorAll("[data-animate]").forEach((element) => {
        observer.observe(element);
      });

      return observer;
    };

    const observer = initAnimations();

    return () => {
      if (observer) {
        document.querySelectorAll("[data-animate]").forEach((element) => {
          observer.unobserve(element);
        });
      }
    };
  }, []);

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
