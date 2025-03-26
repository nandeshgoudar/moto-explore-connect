
import { Users } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const CommunitySection = () => {
  const communityFeatures = [
    {
      title: "Group Rides",
      description: "Join scheduled group rides with fellow motorcycle enthusiasts across diverse terrains and locations."
    },
    {
      title: "Annual Meetups",
      description: "Participate in our annual gatherings where riders from around the world come together to share experiences."
    },
    {
      title: "Digital Community",
      description: "Connect with our global community online through forums, social media groups, and virtual events."
    },
    {
      title: "Rider Workshops",
      description: "Improve your skills with workshops covering everything from off-road techniques to motorcycle maintenance."
    }
  ];

  return (
    <section id="community" className="section bg-community-pattern bg-cover bg-center">
      <div className="relative z-10 container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Our Community</span>
            <h2 className="mt-2 mb-6 text-white">Connect With Fellow Riders</h2>
            <p className="text-white/80 text-lg">
              Beyond organized trips, we foster a vibrant community of motorcycle enthusiasts who share a passion for exploration and adventure.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-8">
          {communityFeatures.map((feature, index) => (
            <MotionWrapper key={feature.title} delay={index * 150 + 300}>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <h3 className="text-white text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={800}>
          <div className="mt-16 bg-motoAccent/95 backdrop-blur-md rounded-xl p-8 md:p-12 shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <Users className="w-12 h-12 text-white mb-4" />
                <h3 className="text-white mb-4">Join Our Growing Community</h3>
                <p className="text-white/90 mb-6">
                  Whether you're a seasoned rider or just starting out, our community welcomes you. Connect with like-minded adventurers, share stories, and plan your next journey together.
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

export default CommunitySection;
