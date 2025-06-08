import { MapPin, Mail, Phone, Instagram } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-motoBlue" />,
      title: "Location",
      details: "Maharashtra, India"
    },
    {
      icon: <Mail className="w-6 h-6 text-motoBlue" />,
      title: "Email",
      details: "akshajbhagat1@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6 text-motoBlue" />,
      title: "Phone",
      details: "+91 7063064213"
    }
  ];

  return (
    <section id="contact" className="section">
      <div className="container-custom">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-motoBlue font-medium">Get In Touch</span>
            <h2 className="mt-2 mb-6">Start Your Adventure</h2>
            <p className="text-motoGray text-lg">
              Ready to embark on the motorcycle journey of a lifetime? Contact us today to discuss your dream destination or join one of our upcoming group trips.
            </p>
          </div>
        </MotionWrapper>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <MotionWrapper direction="left" delay={300}>
            <div>
              <h3 className="mb-6">Contact Information</h3>
              <div className="space-y-8">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-motoGray">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h3 className="mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a 
                    href="https://www.instagram.com/peregrineadventuresindia/profilecard/?igsh=MTcyd2Z3eGZ0dzA0ZQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-motoLight flex items-center justify-center text-motoSlate hover:bg-motoBlue hover:text-white transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </MotionWrapper>

          <MotionWrapper direction="right" delay={500}>
            <div className="bg-white shadow-xl rounded-xl p-8">
              <h3 className="mb-6">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-motoGray mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-motoBlue focus:outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-motoGray mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-motoBlue focus:outline-none transition-all"
                      placeholder="Your email"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="trip" className="block text-sm font-medium text-motoGray mb-1">
                    Interested Trip
                  </label>
                  <select
                    id="trip"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-motoBlue focus:outline-none transition-all"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a trip
                    </option>
                    <option value="alpine">Alpine Adventure</option>
                    <option value="coastal">Coastal Expedition</option>
                    <option value="desert">Desert Odyssey</option>
                    <option value="custom">Custom Trip</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-motoGray mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-motoBlue focus:outline-none transition-all"
                    placeholder="Tell us about your dream adventure..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full flex justify-center items-center"
                >
                  Send Message
                </button>
              </form>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
