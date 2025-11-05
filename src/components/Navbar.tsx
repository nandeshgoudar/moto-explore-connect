import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Navigation links
  const navLinks = [
    { title: "Home", href: "/", sectionId: null },
    { title: "About", href: "/#about", sectionId: "about" },
    { title: "Destinations", href: "/#destinations", sectionId: "destinations" },
    { title: "Community", href: "/#community", sectionId: "community" },
    { title: "Contact", href: "/#contact", sectionId: "contact" },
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

  // Handle navigation link click with smooth scrolling
  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string | null) => {
    e.preventDefault();

    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }

    if (!sectionId) {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!isHomePage) {
      // Navigate to home first, then scroll
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      // Already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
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
          <Link to="/" className="flex items-center space-x-2">
            <img
              src="/assests/logo.png"
              alt="Peregrine Adventures India"
              className="h-12"
            />
            <span className="text-xl font-display font-bold text-foreground">
              Peregrine<span className="text-motoBlue">Adventures</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.sectionId)}
                  className="text-foreground hover:text-motoBlue transition-colors font-medium relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:-bottom-1 after:left-0 after:bg-motoBlue after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"
                >
                  {link.title}
                </a>
              ))}
            </div>
            <a
              href="/#contact"
              onClick={(e) => handleNavLinkClick(e, "contact")}
              className="btn-primary cursor-pointer"
            >
              Book a Trip
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-motoBlue transition-colors"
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
              onClick={(e) => handleNavLinkClick(e, link.sectionId)}
              className="text-foreground hover:text-motoBlue transition-colors text-lg font-medium py-2 cursor-pointer"
            >
              {link.title}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={(e) => handleNavLinkClick(e, "contact")}
            className="btn-primary self-start cursor-pointer"
          >
            Book a Trip
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

