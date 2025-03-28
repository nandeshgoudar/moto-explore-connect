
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
                <img 
                  src="/lovable-uploads/860be3ac-0696-4f45-9f2c-e0b4ee4a3753.png" 
                  alt="Peregrine Adventures" 
                  className="h-12"
                />
                <span className="text-xl font-display font-bold text-white">
                  Peregrine<span className="text-motoAccent">Adventures</span>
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
                <a href="#home" className="text-white/70 hover:text-motoAccent transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/70 hover:text-motoAccent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-white/70 hover:text-motoAccent transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#community" className="text-white/70 hover:text-motoAccent transition-colors">
                  Community
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-motoAccent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Trips</h4>
            <ul className="space-y-3">
              <li>
                <a href="/mae-hong-son-loop" className="text-white/70 hover:text-motoAccent transition-colors">
                  Mae Hong Son Loop
                </a>
              </li>
              <li>
                <a href="/golden-triangle" className="text-white/70 hover:text-motoAccent transition-colors">
                  Golden Triangle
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
                className="bg-white/10 text-white rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-motoAccent flex-grow"
              />
              <button
                type="submit"
                className="bg-motoAccent text-white px-4 py-2 rounded-r-md hover:bg-motoAccent/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm mb-4 md:mb-0">
            © {currentYear} Peregrine Adventures. All rights reserved.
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
              className="p-3 bg-motoAccent/20 rounded-full text-motoAccent hover:bg-motoAccent hover:text-white transition-colors"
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
