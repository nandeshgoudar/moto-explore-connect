import { Bike, Mountain } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const AdventureSection = () => {
  const motorcyclingFeatures = [
    {
      title: "Group Rides",
      description: "Join scheduled group rides with fellow motorcycle enthusiasts across diverse terrains and locations."
    },
    {
      title: "Annual Meetups",
      description: "Participate in our annual gatherings where riders from around the world come together to share experiences."
    }
  ];

  const snowboardingFeatures = [
    {
      title: "Winter Camps",
      description: "Experience world-class snowboarding destinations with expert instructors and breathtaking mountain terrain."
    },
    {
      title: "Skills Development",
      description: "Improve your technique with professional coaching and workshops for all skill levels."
    }
  ];

  return (
    <section id="adventure" className="section bg-community-pattern bg-cover bg-center">
      <div className="relative z-10 container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Our Adventures</span>
            <h2 className="mt-2 mb-6 text-white">Explore Your Passion</h2>
            <p className="text-white/80 text-lg">
              Beyond organized trips, we foster a vibrant adventure community spanning motorcycling and snowboarding enthusiasts who share a passion for exploration.
            </p>
          </div>
        </MotionWrapper>

        {/* Motorcycling Section */}
        <MotionWrapper delay={200}>
          <div className="mb-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Bike className="w-8 h-8 text-white" />
              <h3 className="text-white text-2xl font-bold">Motorcycling</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {motorcyclingFeatures.map((feature, index) => (
                <MotionWrapper key={feature.title} delay={index * 150 + 400}>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <h4 className="text-white text-xl font-semibold mb-4">{feature.title}</h4>
                    <p className="text-white/80">{feature.description}</p>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Snowboarding Section */}
        <MotionWrapper delay={600}>
          <div className="mb-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Mountain className="w-8 h-8 text-white" />
              <h3 className="text-white text-2xl font-bold">Snowboarding</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {snowboardingFeatures.map((feature, index) => (
                <MotionWrapper key={feature.title} delay={index * 150 + 800}>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                    <h4 className="text-white text-xl font-semibold mb-4">{feature.title}</h4>
                    <p className="text-white/80">{feature.description}</p>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={1000}>
          <div className="mt-16 bg-motoAccent/95 backdrop-blur-md rounded-xl p-8 md:p-12 shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <div className="flex gap-4 mb-4">
                  <Bike className="w-12 h-12 text-white" />
                  <Mountain className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white mb-4">Join Our Growing Adventure Community</h3>
                <p className="text-white/90 mb-6">
                  Whether you're into motorcycling or snowboarding, our adventure community welcomes you. Connect with like-minded adventurers, share stories, and plan your next journey together.
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <a href="#contact" className="btn-primary bg-white text-motoAccent hover:bg-white/90">
                  Join Now
                </a>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default AdventureSection;
