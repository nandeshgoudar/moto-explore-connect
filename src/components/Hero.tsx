import { ArrowDown } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-20 bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(26, 31, 44, 0.6), rgba(26, 31, 44, 0.3)), url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05')"
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-motoSlate/40 to-motoSlate/20"></div>
      
      <div className="container-custom relative z-10 py-20 md:py-32">
        <div className="max-w-2xl">
          <MotionWrapper delay={300}>
            <div className="flex items-center gap-4 mb-6">
              <img 
                src="/lovable-uploads/860be3ac-0696-4f45-9f2c-e0b4ee4a3753.png" 
                alt="Peregrine Adventures" 
                className="h-16"
              />
              <span className="bg-motoBlue text-white px-4 py-1 rounded-full text-sm font-medium inline-block">
                Explore, Ride, Connect
              </span>
            </div>
          </MotionWrapper>
          
          <MotionWrapper delay={600}>
            <h1 className="text-white mb-6">
              Discover the World on Two Wheels
            </h1>
          </MotionWrapper>
          
          <MotionWrapper delay={900}>
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-xl">
              Experience breathtaking landscapes, forge meaningful connections, and create unforgettable memories on our guided motorcycle adventures.
            </p>
          </MotionWrapper>
          
          <MotionWrapper delay={1200}>
            <div className="flex flex-wrap gap-4">
              <a href="#destinations" className="btn-secondary">
                Explore Destinations
              </a>
              <a href="#about" className="btn-outline border-white text-white hover:bg-white/20">
                Learn More
              </a>
            </div>
          </MotionWrapper>
        </div>
      </div>
      
      <a 
        href="#about" 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white hover:text-motoBlue transition-colors duration-300 animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={32} />
      </a>
    </section>
  );
};

export default Hero;
