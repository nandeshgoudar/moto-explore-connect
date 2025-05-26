
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import DestinationsSection from "../components/DestinationsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CommunitySection from "../components/CommunitySection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";

const Index = () => {
  const galleryImages = [
    {
      src: "/lovable-uploads/941ecf41-0523-494c-8385-b72916011494.png",
      alt: "Motorcycle riders on the Mae Hong Son Loop",
      fit: "contain" as const
    },
    {
      src: "/lovable-uploads/6cd1a378-9a3e-4e12-8dcd-2bc9475ca129.png",
      alt: "Group of adventure riders during Mae Hong Son Loop trip"
    },
    {
      src: "/lovable-uploads/21600869-53d3-4cd6-b853-76c9b378d567.png",
      alt: "Motorcycle with red helmet and Peregrine Adventures flag in Thailand"
    },
    {
      src: "/lovable-uploads/acbb138b-6c0f-4f8b-b6bb-e2064d840555.png",
      alt: "Group of riders posing at the famous White Temple in Chiang Rai"
    },
    {
      src: "/lovable-uploads/b89685d5-ac92-4817-bbde-c7c90730b1a5.png",
      alt: "Adventure riders at the highest spot in Thailand sign"
    },
    {
      src: "/lovable-uploads/92a4ee85-9086-4c14-84ca-b310219f20bb.png",
      alt: "Solo rider with motorcycle at Thailand's highest point"
    },
    {
      src: "/lovable-uploads/abd471a9-d958-4a7e-a447-57f7e903f6c9.png",
      alt: "Motorcycle rider at the highest spot in Thailand"
    },
    {
      src: "/lovable-uploads/47f8f837-1bb0-47c2-92f6-8369368c7ea4.png",
      alt: "Rider's perspective view from motorcycle helmet on the road"
    },
    {
      src: "/lovable-uploads/241fa1b2-5862-4211-ba83-93f8daf12620.png",
      alt: "Motorcycle with Peregrine Adventures gear bag"
    },
    {
      src: "/lovable-uploads/6db7f27c-4660-4b6e-ac55-f442d05ae4c5.png",
      alt: "Adventure riders at motorcycle rental shop in Thailand"
    },
    {
      src: "/lovable-uploads/eaeb8f0e-ad44-40dc-80de-e398ea132c7d.png",
      alt: "Group of riders inside motorcycle rental facility"
    },
    {
      src: "/lovable-uploads/5f6eda8c-d3dd-469d-b39f-97e306798798.png",
      alt: "Adventure riders group photo at White Temple"
    },
    {
      src: "/lovable-uploads/c0d0c9a5-81af-4a4e-a685-b6b3d0003517.png",
      alt: "Beautiful White Temple architecture with reflection pool"
    },
    {
      src: "/lovable-uploads/79d9fb7a-5d78-44d9-96cf-6bc873b7cb93.png",
      alt: "Group of riders with motorcycles at Thailand's highest spot"
    },
    {
      src: "/lovable-uploads/31085da2-e177-427d-a115-d3e1db9eed71.png",
      alt: "Adventure riders with sport motorcycles at mountain peak"
    },
    {
      src: "/lovable-uploads/27e598cc-1b33-4dcb-b507-515c694e96c8.png",
      alt: "Solo rider at Golden Triangle landmark"
    },
    {
      src: "/lovable-uploads/cb3d06df-5de1-4fed-8321-f95b71548f56.png",
      alt: "Group celebrating with blue paint during Holi festival"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <DestinationsSection />
      <Gallery 
        title="Adventure Gallery"
        subtitle="Captured Moments"
        images={galleryImages}
      />
      <TestimonialsSection />
      <CommunitySection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
