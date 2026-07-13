import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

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

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Areas We Serve", path: "/areas" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-brand-border py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Best Moving & Dumping Logo"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-102 ${
                isScrolled ? "h-16" : "h-[120px]"
              }`}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const isDarkThemePage = location.pathname !== "/";
              
              let textColor = "text-brand-navy hover:text-brand-orange";
              if (isActive) {
                textColor = "text-brand-orange";
              } else if (!isScrolled && isDarkThemePage) {
                textColor = "text-white hover:text-brand-orange";
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 ${textColor}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-orange"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:4039215240"
              className={`flex items-center gap-2 font-semibold text-sm transition-colors duration-200 ${
                !isScrolled && location.pathname !== "/"
                  ? "text-white hover:text-brand-orange"
                  : "text-brand-navy hover:text-brand-orange"
              }`}
            >
              <div className={`p-2 rounded-full border transition-all ${
                !isScrolled && location.pathname !== "/"
                  ? "bg-white/10 border-white/20 hover:bg-white/20"
                  : "bg-brand-light border-brand-border hover:bg-brand-orange/10"
              }`}>
                <Phone className="w-4 h-4 text-brand-orange" />
              </div>
              <span>(403) 921-5240</span>
            </a>
            <Link
              to="/contact"
              className="bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Actions (Phone & Hamburger) */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="tel:4039215240"
              className={`p-2.5 rounded-full transition-all border ${
                !isScrolled && location.pathname !== "/"
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-brand-light border-brand-border text-brand-navy"
              }`}
              aria-label="Call Best Moving & Dumping"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full bg-brand-navy text-white hover:bg-brand-navy/95 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Over Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white z-50 p-8 shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <img
                    src="/logo.png"
                    alt="Best Moving & Dumping Logo"
                    className="h-8 w-auto object-contain"
                  />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-brand-light text-brand-navy"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        className={`text-lg font-semibold tracking-wide py-1 border-b border-brand-border/60 pb-2 ${
                          isActive ? "text-brand-orange" : "text-brand-navy"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Mobile CTA Footer */}
              <div className="flex flex-col gap-4 mt-8">
                <a
                  href="tel:4039215240"
                  className="w-full flex items-center justify-center gap-3 border border-brand-border hover:bg-brand-light text-brand-navy py-4 rounded-xl font-bold text-center transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <span>Call (403) 921-5240</span>
                </a>
                <Link
                  to="/contact"
                  className="w-full block bg-brand-orange hover:bg-brand-orange/95 text-white py-4 rounded-xl font-bold text-center shadow-md transition-colors"
                >
                  Get Free Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
