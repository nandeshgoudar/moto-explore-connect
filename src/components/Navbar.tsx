
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation links
  const navLinks = [
    { title: "Home", href: "#home" },
    { title: "About", href: "#about" },
    { title: "Destinations", href: "#destinations" },
    { title: "Community", href: "#community" },
    { title: "Contact", href: "#contact" },
  ];

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle clicking a navigation link when mobile menu is open
  const handleNavLinkClick = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 glass-effect shadow-md"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2">
            <img 
              src="/lovable-uploads/860be3ac-0696-4f45-9f2c-e0b4ee4a3753.png" 
              alt="Peregrine Adventures" 
              className="h-12"
            />
            <span className="text-xl font-display font-bold text-foreground">
              Peregrine<span className="text-motoAccent">Adventures</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="text-foreground hover:text-motoAccent transition-colors font-medium relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:-bottom-1 after:left-0 after:bg-motoAccent after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  {link.title}
                </a>
              ))}
            </div>
            <a href="#contact" className="btn-secondary">
              Book a Trip
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-motoAccent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-[60px] bg-background z-40 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="container-custom py-8 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-foreground hover:text-motoAccent transition-colors text-lg font-medium py-2"
              onClick={handleNavLinkClick}
            >
              {link.title}
            </a>
          ))}
          <a 
            href="#contact" 
            className="btn-secondary self-start"
            onClick={handleNavLinkClick}
          >
            Book a Trip
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
