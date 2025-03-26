import { MapPin } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import { Link } from "react-router-dom";

const DestinationsSection = () => {
  const destinations = [
    {
      title: "Alpine Adventure",
      location: "Swiss Alps",
      description: "Conquer winding mountain passes and breathtaking vistas across the Swiss Alps.",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
      tags: ["Mountain", "Scenic", "Advanced"],
      link: "/alps-ride"
    },
    {
      title: "Coastal Expedition",
      location: "Pacific Coast Highway",
      description: "Experience the iconic Pacific Coast Highway with spectacular ocean views.",
      image: "https://images.unsplash.com/photo-1465379944081-7f47de8d74ac",
      tags: ["Coastal", "Relaxed", "Intermediate"],
      link: "/coastal-expedition"
    },
    {
      title: "Desert Odyssey",
      location: "Morocco",
      description: "Journey through the mesmerizing landscapes of Morocco's deserts and ancient cities.",
      image: "https://images.unsplash.com/photo-1482881497185-d4a9ddbe4151",
      tags: ["Desert", "Cultural", "Challenging"],
      link: "/desert-odyssey"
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
                  <Link
                    to={destination.link}
                    className="inline-block mt-2 text-motoBlue hover:text-motoBlue/80 font-medium transition-colors"
                  >
                    Learn more →
                  </Link>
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
