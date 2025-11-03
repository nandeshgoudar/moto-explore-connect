import { MapPin } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { Link } from "react-router-dom";

const DestinationsSection = () => {
  const destinations = [
    {
      title: "Mae Hong Son Loop",
      location: "Northern Thailand",
      description: "Experience the legendary 600km mountain route with 1,864 curves through Thailand's northern mountains and valleys.",
      image: "https://images.unsplash.com/photo-1528181304800-259b08848526",
      tags: ["Mountain", "Scenic", "4 Days"],
      link: "/mae-hong-son-loop",
      price: "₹70,000"
    },
    {
      title: "Golden Triangle",
      location: "Thailand",
      description: "Explore the famous Golden Triangle where Thailand, Laos, and Myanmar meet in this cultural and scenic adventure.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      tags: ["Cultural", "Relaxed", "2 Days"],
      link: "/golden-triangle",
      price: "₹40,000"
    },
    {
      title: "Ha Giang Loop",
      location: "Northern Vietnam",
      description: "Conquer Vietnam's most spectacular mountain loop through dramatic karst landscapes and ethnic minority villages.",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
      tags: ["Adventure", "Mountain", "5 Days"],
      link: "/ha-giang-loop",
      price: "₹40,000"
    },
    {
      title: "Sapa Adventure",
      location: "Northern Vietnam",
      description: "Journey through Vietnam's stunning northwest from Hanoi to Sapa, exploring terraced rice fields and mountain villages.",
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482",
      tags: ["Scenic", "Cultural", "6 Days"],
      link: "/sapa",
      price: "₹84,999"
    },
    {
      title: "Kazakhstan Snowboarding Camp",
      location: "Almaty, Kazakhstan",
      description: "7-day intensive snowboarding camp in the spectacular Tian Shan Mountains with expert instruction.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256",
      tags: ["Snowboarding", "Winter", "7 Days"],
      link: "/kazakhstan",
      price: "₹65,999"
    }
  ];

  return (
    <section id="destinations" className="section">
      <div className="container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Popular Trips</span>
            <h2 className="mt-2 mb-6">Discover Our Destinations</h2>
            <p className="text-motoGray text-lg">
              From winding mountain roads to vast deserts and coastal highways, our curated motorcycle trips offer something for every rider's bucket list.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {destinations.map((destination, index) => (
            <MotionWrapper key={destination.title} delay={index * 200 + 300}>
              <div className="rounded-xl overflow-hidden shadow-lg h-full card-hover">
                <div className="relative aspect-[4/3]">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-motoSlate/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center text-white">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span className="font-medium">{destination.location}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">{destination.title}</h3>
                  <p className="text-motoGray mb-4">{destination.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-motoLight text-motoSlate text-sm px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg text-motoBlue">{destination.price}</span>
                    <Link
                      to={destination.link}
                      className="inline-block text-motoBlue hover:text-motoBlue/80 font-medium transition-colors"
                    >
                      Learn more →
                    </Link>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={800}>
          <div className="text-center mt-12">
            <Link to="#contact" className="btn-primary">
              View All Destinations
            </Link>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default DestinationsSection;
