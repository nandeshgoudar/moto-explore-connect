
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import DestinationsSection from "../components/DestinationsSection";
import AdventureSection from "../components/AdventureSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import FoundersSection from "../components/FoundersSection";

const Index = () => {
  const galleryImages = [
    {
      src: "/assests/21600869-53d3-4cd6-b853-76c9b378d567.png",
      alt: "Motorcycle with red helmet and Peregrine Adventures flag in Thailand"
    },
    {
      src: "/assests/acbb138b-6c0f-4f8b-b6bb-e2064d840555.png",
      alt: "Group of riders posing at the famous White Temple in Chiang Rai"
    },
    {
      src: "/assests/b89685d5-ac92-4817-bbde-c7c90730b1a5.png",
      alt: "Adventure riders at the highest spot in Thailand sign"
    },
    {
      src: "/assests/abd471a9-d958-4a7e-a447-57f7e903f6c9.png",
      alt: "Motorcycle rider at the highest spot in Thailand"
    },
    {
      src: "/assests/241fa1b2-5862-4211-ba83-93f8daf12620.png",
      alt: "Motorcycle with Peregrine Adventures gear bag"
    },
    {
      src: "/assests/6db7f27c-4660-4b6e-ac55-f442d05ae4c5.png",
      alt: "Adventure riders at motorcycle rental shop in Thailand"
    },
    {
      src: "/assests/eaeb8f0e-ad44-40dc-80de-e398ea132c7d.png",
      alt: "Group of riders inside motorcycle rental facility"
    },
    {
      src: "/assests/c0d0c9a5-81af-4a4e-a685-b6b3d0003517.png",
      alt: "Beautiful White Temple architecture with reflection pool"
    },
    {
      src: "/assests/79d9fb7a-5d78-44d9-96cf-6bc873b7cb93.png",
      alt: "Group of riders with motorcycles at Thailand's highest spot"
    },
    {
      src: "/assests/27e598cc-1b33-4dcb-b507-515c694e96c8.png",
      alt: "Solo rider at Golden Triangle landmark"
    },
    {
      src: "/assests/cb3d06df-5de1-4fed-8321-f95b71548f56.png",
      alt: "Group celebrating with blue paint during Holi festival"
    },
    {
      src: "/assests/sapa-1.jpg",
      alt: "Sapa journey - waterfall bridge with mountain village"
    },
    {
      src: "/assests/sapa-2.jpeg",
      alt: "Sapa journey - scenic mountain road"
    },
    {
      src: "/assests/sapa-3.jpeg",
      alt: "Sapa journey - riding through mountain landscapes"
    },
    {
      src: "/assests/sapa-4.jpeg",
      alt: "Sapa journey - mountain pass views"
    },
    {
      src: "/assests/sapa-5.jpeg",
      alt: "Sapa journey - traditional village architecture"
    },
    {
      src: "/assests/sapa-6.jpeg",
      alt: "Sapa journey - mountain vistas"
    },
    {
      src: "/assests/sapa-7.jpeg",
      alt: "Sapa journey - cultural experiences"
    },
    {
      src: "/assests/sapa-8.jpeg",
      alt: "Sapa journey - scenic stops"
    },
    {
      src: "/assests/sapa-9.jpeg",
      alt: "Sapa journey - mountain adventures"
    },
    {
      src: "/assests/sapa-10.jpeg",
      alt: "Sapa journey - waterfall bridge and mountains"
    },
    {
      src: "/assests/sapa-11.jpeg",
      alt: "Sapa journey - traditional mountain house over stream"
    },
    {
      src: "/assests/sapa-12.jpeg",
      alt: "Sapa journey - terraced rice fields and mountain views"
    },
    {
      src: "/assests/sapa-13.jpeg",
      alt: "Sapa journey - mountain lake with dramatic skies"
    },
    {
      src: "/assests/sapa-14.jpeg",
      alt: "Sapa journey - Fansipan Legend clock tower"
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
      <FoundersSection />
      <AdventureSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
