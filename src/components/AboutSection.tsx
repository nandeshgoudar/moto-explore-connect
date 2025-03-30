
import { Bike, Mountain, Users, Image } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const AboutSection = () => {
  const features = [
    {
      icon: <Bike className="w-10 h-10 text-motoBlue" />,
      title: "Curated Routes",
      description: "Expertly designed motorcycle routes that showcase the most stunning landscapes and hidden gems.",
    },
    {
      icon: <Users className="w-10 h-10 text-motoBlue" />,
      title: "Community Connection",
      description: "Connect with like-minded riders from around the world and forge lasting friendships.",
    },
    {
      icon: <Mountain className="w-10 h-10 text-motoBlue" />,
      title: "Unique Experiences",
      description: "Immerse yourself in local cultures, cuisines, and traditions for a truly authentic adventure.",
    },
  ];

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
      alt: "Mountain landscape with sun rays"
    },
    {
      src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9",
      alt: "Pine trees in a forest"
    },
    {
      src: "https://images.unsplash.com/photo-1500673922987-e212871fec22",
      alt: "Lake surrounded by trees"
    }
  ];

  return (
    <section id="about" className="section bg-motoLight">
      <div className="container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">About Us</span>
            <h2 className="mt-2 mb-6">Your Journey, Our Passion</h2>
            <p className="text-motoGray text-lg">
              We believe that motorcycle travel offers a unique perspective on the world—one that can't be experienced from inside a car or on a guided tour bus. Our mission is to help riders discover their dream destinations while fostering connections and community.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <MotionWrapper direction="left" delay={300}>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86" 
                  alt="Low angle photography of trees at daytime" 
                  className="w-full h-full object-cover"
                  loading="lazy" 
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-motoAccent rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-motoBlue rounded-2xl -z-10"></div>
            </div>
          </MotionWrapper>

          <MotionWrapper direction="right" delay={400}>
            <div className="space-y-6">
              <h3>Crafting Unforgettable Motorcycle Adventures Since 2025</h3>
              <p className="text-motoGray">
                We started with a simple idea: to share our love of motorcycle travel with others. Today, we organize both private and group trips to breathtaking destinations worldwide, creating experiences that balance adventure, comfort, and authentic cultural immersion.
              </p>
              <div className="pt-4 space-y-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{feature.title}</h4>
                      <p className="text-motoGray">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MotionWrapper>
        </div>

        {/* Picture Gallery Section */}
        <div className="mt-24">
          <MotionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-motoBlue font-medium">Photo Gallery</span>
              <h2 className="mt-2 mb-6">Moments from the Road</h2>
              <p className="text-motoGray text-lg">
                Experience the beauty and adventure of motorcycle travel through these snapshots from our journeys around the world.
              </p>
            </div>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <MotionWrapper key={index} direction="up" delay={index * 200}>
                <div className="rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.alt} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy" 
                    />
                    <div className="absolute inset-0 bg-motoBlue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white/90 p-2 rounded-full">
                        <Image className="w-6 h-6 text-motoBlue" />
                      </div>
                    </div>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
