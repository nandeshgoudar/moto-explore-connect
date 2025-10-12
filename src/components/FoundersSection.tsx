import MotionWrapper from "./MotionWrapper";

const FoundersSection = () => {
  const founders = [
    {
      name: "Akshaj Bhagat",
      role: "The Adventurer Who Never Stops Exploring",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "A skydiver, motorcyclist, and lifelong thrill seeker, Akshaj Bhagat is the spirit of adventure personified. Having explored some of the world's most breathtaking routes on two wheels, from the mountains of Thailand to the high roads of Vietnam, Akshaj believes that travel is not just about places, it's about the people, the stories, and the moments that change you. As the youngest Indian BASE jumper, Akshaj has always lived on the edge but with purpose. His vision for Peregrine Adventures is to create a community that celebrates freedom, courage, and the joy of discovering the world differently. Blending his passion for exploration with a deep sense of connection, Akshaj leads every experience with authenticity, energy, and an unshakable belief that adventure should be for everyone."
    },
    {
      name: "Brigadier Deep Bhagat (Retd.)",
      role: "The Strategist and the Soul of Discipline",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&auto=format&fit=crop&q=80",
      bio: "With decades of leadership experience in the Indian Army, Brig. Deep Bhagat brings structure, wisdom, and an unwavering commitment to safety and excellence to Peregrine Adventures. A man who has spent his life navigating both the chaos of the battlefield and the calm of the mountains, he understands what it truly means to lead with courage, clarity, and compassion. A passionate traveler himself, he has trekked through the Himalayas, explored remote landscapes, and lived by the values of resilience and preparation values that now form the foundation of every Peregrine expedition. His presence ensures that every journey is not just thrilling but thoughtfully designed, safe, and purposeful."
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
