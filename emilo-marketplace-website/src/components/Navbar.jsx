import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Gift } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Product', 'Solutions', 'Resources', 'Pricing'];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 glass shadow-sm' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" data-cursor="open">
          <img src="/EMILO-LOGO-WEB-RGB-PNG.png" alt="eMILO Logo" className="h-16 w-auto object-contain" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-brand-dark/70 hover:text-brand-dark transition-colors"
              data-cursor="open"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right Nav */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="bg-brand-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-primaryHover transition-colors" data-cursor="open">
            Login
          </Link>
          <Link to="/signup" data-cursor="open">
            <MagneticButton 
              className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-primaryHover transition-colors duration-300"
            >
              Start Free Trial
            </MagneticButton>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 p-2" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-lg font-medium text-brand-dark"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <div className="h-px bg-gray-100 my-2" />
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="bg-brand-primary text-white px-6 py-3 rounded-full text-lg font-medium mt-2 text-center hover:bg-brand-primaryHover transition-colors">Login</Link>
            <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="bg-brand-primary text-white px-6 py-3 rounded-full text-lg font-medium mt-2 text-center hover:bg-brand-primaryHover transition-colors">
              Start Free Trial
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
