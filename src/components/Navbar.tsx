import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Our Work", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 sm:space-x-4 group select-none">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.8, ease: "anticipate" }}
              className="w-10 h-10 sm:w-14 sm:h-14 bg-slate-900 flex items-center justify-center rounded-[0.8rem] sm:rounded-[1.2rem] shadow-2xl relative overflow-hidden group border border-white/10"
            >
              <div className="absolute inset-0 bg-linear-to-tr from-primary via-indigo-400 to-secondary opacity-30 group-hover:opacity-60 transition-opacity"></div>
              <span className="text-white font-black text-xl sm:text-3xl tracking-tighter italic relative z-10 font-serif translate-x-[-1px]">Z</span>
            </motion.div>
            <div className="flex flex-col">
               <span className="text-2xl sm:text-3xl font-black tracking-[-0.08em] uppercase italic leading-none group-hover:opacity-80 transition-opacity">
                Zen<span className="logo-gradient">tro</span>
              </span>
              <span className="text-[7px] sm:text-[9px] font-bold uppercase tracking-[0.4em] text-slate-400 leading-none mt-0.5 sm:mt-1 pl-0.5 sm:pl-1">Digital Arts</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[14px] font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-brand-text"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all btn-primary-shadow"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-indigo-600 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-100 overflow-hidden shadow-2xl"
        >
          <div className="px-4 pt-4 pb-8 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-4 rounded-2xl text-lg font-black uppercase italic tracking-tighter transition-all ${
                  location.pathname === link.path
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "text-brand-text hover:bg-slate-50"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-slate-900 text-white px-4 py-4 rounded-2xl font-black text-center uppercase italic tracking-tighter shadow-xl mt-6"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
