import MotionWrapper from "./MotionWrapper";
import { Instagram } from "lucide-react";

const FoundersSection = () => {
  const founders = [
    {
      name: "Akshaj Bhagat",
      role: "The Spirit of Adventure",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "A skydiver, motorcyclist, and the youngest Indian BASE jumper, Akshaj Bhagat lives and breathes adventure. From riding through the mountains of Thailand to skydiving across borders, he's built his life around exploring the world differently. Through Peregrine Adventures, he aims to create a community that celebrates freedom, courage, and authentic travel experiences where every journey tells a story.",
      instagram: "https://www.instagram.com/awwwkshaj?igsh=bDZvZzh3a3VqZzNq&utm_source=qr"
    },
    {
      name: "Brigadier Deep Bhagat (Retd.)",
      role: "The Guiding Force",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "With decades of leadership in the Indian Army, Brig. Deep Bhagat brings unmatched experience, discipline, and a deep respect for the spirit of exploration. A passionate traveler himself, he ensures that every Peregrine journey is not just thrilling but thoughtfully crafted, safe, and meaningful.",
      instagram: "https://www.instagram.com/awwwkshaj?igsh=bDZvZzh3a3VqZzNq&utm_source=qr"
    }
  ];

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Our Story</span>
            <h2 className="mt-2 mb-6">Know the Founders</h2>
            <p className="text-motoGray text-lg">
              Together, they combine youthful energy with seasoned wisdom turning every ride into an experience that's bold, soulful, and unforgettable.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {founders.map((founder, index) => (
            <MotionWrapper key={founder.name} direction={index === 0 ? "left" : "right"} delay={index * 200 + 300}>
              <div className="bg-motoLight rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">{founder.name}</h3>
                      <p className="text-motoBlue font-medium">{founder.role}</p>
                    </div>
                    <a 
                      href={founder.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-motoBlue hover:text-motoAccent transition-colors duration-300"
                      aria-label={`Follow ${founder.name} on Instagram`}
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                  </div>
                  <p className="text-motoGray leading-relaxed">{founder.bio}</p>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundersSection;
