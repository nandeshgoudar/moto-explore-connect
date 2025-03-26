
import MotionWrapper from "./MotionWrapper";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&auto=format&fit=crop&q=80",
      quote: "The Alpine tour exceeded all my expectations. The routes were perfectly planned, the accommodations were excellent, and our guide was incredibly knowledgeable. I've made friends I'll keep for life!",
      trip: "Alpine Adventure"
    },
    {
      name: "Michael Chen",
      location: "Toronto",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&auto=format&fit=crop&q=80",
      quote: "This was my third trip with MotoExplore and each one gets better. The Desert Odyssey through Morocco provided the perfect balance of challenge and comfort. Unforgettable experience!",
      trip: "Desert Odyssey"
    },
    {
      name: "Emma Rodriguez",
      location: "Barcelona",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&auto=format&fit=crop&q=80",
      quote: "The Pacific Coast Highway trip was a dream come true. Beautiful roads, stunning landscapes, and the group dynamics made it special. I'm already planning my next adventure!",
      trip: "Coastal Expedition"
    }
  ];

  return (
    <section className="section bg-motoSlate text-white">
      <div className="container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Rider Stories</span>
            <h2 className="mt-2 mb-6 text-white">Hear From Our Community</h2>
            <p className="text-white/80 text-lg">
              Our riders are our best advocates. Here's what they have to say about their experiences with us.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <MotionWrapper key={testimonial.name} delay={index * 200 + 300}>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 shadow-lg h-full hover:bg-white/15 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-white/70 text-sm">{testimonial.location}</p>
                  </div>
                </div>
                <blockquote className="italic text-white/90 mb-4">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-auto">
                  <p className="text-motoBlue font-medium">
                    {testimonial.trip}
                  </p>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
