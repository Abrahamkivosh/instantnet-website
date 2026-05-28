import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import NavbarLogo from "./NavbarLogo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll event to add a slight shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile navigation drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Internet Packages", path: "/packages" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-brand-blue text-white ${
        isScrolled
          ? "py-3 shadow-lg border-b border-white/10"
          : "py-4.5 border-b border-brand-orange/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center focus:outline-none focus:ring-2 focus:ring-brand-orange/50 rounded-lg p-1">
            {/* Show white contrast text overlay logo */}
            <NavbarLogo />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-[11px] font-black tracking-widest uppercase transition-colors py-2 px-1 focus:outline-none focus:text-brand-orange ${
                    isActive
                      ? "text-brand-orange"
                      : "text-zinc-100 hover:text-brand-orange"
                  }`}
                >
                  <span>{link.name}</span>
                  
                  {/* Active Indicator Underline */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.75 bg-brand-orange rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA & Call button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:0757866131"
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:border-white/40 transition-all cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
              <span>0757-866-131</span>
            </a>
            
            <Link
               to="https://app.instantnet.co.ke/subscriber/login"
                  target="_blank"
                  rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-black uppercase tracking-widest text-white bg-brand-orange rounded-lg hover:bg-brand-orange/90 shadow-md hover:shadow-[#E3702D]/20 hover:-translate-y-0.5 transition-all"
            >
              Customer Portal
            </Link>
          </div>

          {/* Mobile Hamburg Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2.5 rounded-lg text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-brand-orange border border-white/10 transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={false}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-b border-black/10 bg-brand-blue/98 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2.5 sm:px-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-xs font-bold tracking-widest uppercase transition-all ${
                      isActive
                        ? "text-brand-orange bg-brand-blue-dark border-l-4 border-brand-orange pl-3"
                        : "text-zinc-100 hover:text-brand-orange hover:bg-brand-blue-dark/40 pl-4"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3 px-2">
                <a
                  href="tel:0757866131"
                  className="flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-bold text-center text-white bg-white/10 border border-white/20 rounded-lg"
                >
                  <PhoneCall className="w-4 h-4 text-brand-orange" />
                  <span>Call Support: 0757-866-131</span>
                </a>
                
                <Link
                  to="http://app.instantnet.co.ke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full px-4 py-3 text-xs font-black uppercase tracking-widest text-white bg-brand-orange rounded-lg shadow-lg hover:bg-brand-orange/90 transition-all "
                >
                  Customer Portal
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
