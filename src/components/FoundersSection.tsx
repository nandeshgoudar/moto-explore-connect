import MotionWrapper from "./MotionWrapper";

const FoundersSection = () => {
  const founders = [
    {
      name: "Founder Name 1",
      role: "Co-Founder & Lead Guide",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "Passionate about motorcycle adventures with over 15 years of riding experience across continents. Specializes in creating unforgettable journeys through Asia's most scenic routes."
    },
    {
      name: "Founder Name 2",
      role: "Co-Founder & Operations",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "Expert in adventure travel logistics and cultural experiences. Dedicated to ensuring every ride is safe, comfortable, and enriched with authentic local connections."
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
              Meet the passionate riders behind Peregrine Adventures who turned their love for motorcycle travel into unforgettable experiences for riders worldwide.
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
                  <h3 className="text-2xl font-semibold mb-2">{founder.name}</h3>
                  <p className="text-motoBlue font-medium mb-4">{founder.role}</p>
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
