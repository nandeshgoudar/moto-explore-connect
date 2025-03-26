
import { MapPin, Mail, Phone } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-motoBlue" />,
      title: "Location",
      details: "123 Adventure Road, Motorcycle Haven, CA 94103"
    },
    {
      icon: <Mail className="w-6 h-6 text-motoBlue" />,
      title: "Email",
      details: "info@motoexplore.com"
    },
    {
      icon: <Phone className="w-6 h-6 text-motoBlue" />,
      title: "Phone",
      details: "+1 (555) 123-4567"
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
                    href="#" 
                    className="w-10 h-10 rounded-full bg-motoLight flex items-center justify-center text-motoSlate hover:bg-motoBlue hover:text-white transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.77,7.46H14.5v-1.9c0-0.9,0.6-1.1,1-1.1h3V0.5h-4.33c-3.28,0-5.37,1.69-5.37,4.77v2.19H6v4.1h2.8v9.44h4.7v-9.44h2.97L18.77,7.46z" />
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-motoLight flex items-center justify-center text-motoSlate hover:bg-motoBlue hover:text-white transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12,2.163c3.204,0,3.584,0.012,4.85,0.07c3.252,0.148,4.771,1.691,4.919,4.919c0.058,1.265,0.069,1.645,0.069,4.849c0,3.205-0.012,3.584-0.069,4.849c-0.149,3.225-1.664,4.771-4.919,4.919c-1.266,0.058-1.644,0.07-4.85,0.07c-3.204,0-3.584-0.012-4.849-0.07c-3.26-0.149-4.771-1.699-4.919-4.92c-0.058-1.265-0.07-1.644-0.07-4.849c0-3.204,0.013-3.583,0.07-4.849c0.149-3.227,1.664-4.771,4.919-4.919C8.416,2.175,8.796,2.163,12,2.163z M12,0C8.741,0,8.333,0.014,7.053,0.072c-4.358,0.2-6.78,2.618-6.98,6.98C0.014,8.333,0,8.741,0,12s0.014,3.668,0.072,4.948c0.2,4.358,2.618,6.78,6.98,6.98C8.333,23.986,8.741,24,12,24s3.668-0.014,4.948-0.072c4.354-0.2,6.782-2.618,6.979-6.98C23.986,15.668,24,15.259,24,12s-0.014-3.667-0.072-4.947c-0.196-4.354-2.617-6.78-6.979-6.98C15.668,0.014,15.259,0,12,0z M12,5.838c-3.403,0-6.162,2.759-6.162,6.162S8.597,18.163,12,18.163s6.162-2.759,6.162-6.163C18.162,8.597,15.403,5.838,12,5.838z M12,16c-2.209,0-4-1.79-4-4c0-2.209,1.791-4,4-4s4,1.791,4,4C16,14.21,14.209,16,12,16z" />
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-motoLight flex items-center justify-center text-motoSlate hover:bg-motoBlue hover:text-white transition-colors duration-300"
                    aria-label="Twitter"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.954,4.569c-0.885,0.389-1.83,0.654-2.825,0.775c1.014-0.611,1.794-1.574,2.163-2.723c-0.951,0.555-2.005,0.959-3.127,1.184c-0.896-0.959-2.173-1.559-3.591-1.559c-2.717,0-4.92,2.203-4.92,4.917c0,0.39,0.045,0.765,0.127,1.124C7.691,8.094,4.066,6.13,1.64,3.161c-0.427,0.722-0.666,1.561-0.666,2.475c0,1.71,0.87,3.213,2.188,4.096c-0.807-0.026-1.566-0.248-2.228-0.616v0.061c0,2.385,1.693,4.374,3.946,4.827c-0.413,0.111-0.849,0.171-1.296,0.171c-0.314,0-0.615-0.03-0.916-0.086c0.631,1.953,2.445,3.377,4.604,3.417c-1.68,1.319-3.809,2.105-6.102,2.105c-0.39,0-0.779-0.023-1.17-0.067c2.189,1.394,4.768,2.209,7.557,2.209c9.054,0,14-7.503,14-14c0-0.21-0.007-0.422-0.018-0.632C22.505,6.411,23.34,5.544,23.954,4.569z" />
                    </svg>
                  </a>
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-motoLight flex items-center justify-center text-motoSlate hover:bg-motoBlue hover:text-white transition-colors duration-300"
                    aria-label="YouTube"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.8,7.2c0,0-0.2-1.7-1-2.4c-0.9-1-1.9-1-2.4-1C17,3.6,12,3.6,12,3.6h0c0,0-5,0-8.4,0.2c-0.5,0.1-1.5,0.1-2.4,1c-0.7,0.7-1,2.4-1,2.4S0,9.1,0,11.1v1.8c0,1.9,0.2,3.9,0.2,3.9s0.2,1.7,1,2.4c0.9,1,2.1,0.9,2.6,1c1.9,0.2,8.2,0.2,8.2,0.2s5,0,8.4-0.3c0.5-0.1,1.5-0.1,2.4-1c0.7-0.7,1-2.4,1-2.4s0.2-1.9,0.2-3.9v-1.8C24,9.1,23.8,7.2,23.8,7.2z M9.5,15.1V8.4l6.5,3.4L9.5,15.1z" />
                    </svg>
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
