
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-motoSlate text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="mb-6">
              <a href="#home" className="flex items-center space-x-2">
                <span className="text-2xl font-display font-bold text-white">
                  Moto<span className="text-motoBlue">Explore</span>
                </span>
              </a>
            </div>
            <p className="text-white/70 mb-6">
              Connecting riders with breathtaking destinations and like-minded adventurers since 2010.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-white/70 hover:text-motoBlue transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/70 hover:text-motoBlue transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#community" className="text-white/70 hover:text-motoBlue transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-motoBlue transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Trips</h4>
            <ul className="space-y-3">
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Alpine Adventure
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Coastal Expedition
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Desert Odyssey
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Jungle Explorer
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoBlue transition-colors">
                  Mountain Pass Tour
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Subscribe</h4>
            <p className="text-white/70 mb-4">
              Join our newsletter to receive updates on new trips and community events.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/10 text-white rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-motoBlue flex-grow"
              />
              <button
                type="submit"
                className="bg-motoBlue text-white px-4 py-2 rounded-r-md hover:bg-motoBlue/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm mb-4 md:mb-0">
            © {currentYear} MotoExplore. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <button
              onClick={scrollToTop}
              className="p-3 bg-motoBlue/20 rounded-full text-motoBlue hover:bg-motoBlue hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
