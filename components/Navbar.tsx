import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SectionId } from '../types';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'About', id: SectionId.ABOUT },
    { label: 'Services', id: SectionId.SERVICES },
    { label: 'Results', id: SectionId.RESULTS },
    { label: 'Contact', id: SectionId.CONTACT },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-[#F5F3EF]/95 backdrop-blur-md shadow-sm py-4' : 'bg-[#F5F3EF] py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="cursor-pointer group"
          onClick={() => scrollToSection(SectionId.HERO)}
        >
          <h1 className="text-3xl font-sans font-bold tracking-tight text-black leading-none">
            THE SOCIAL<span className="text-olive-600">.</span>
          </h1>
          <p className="text-[10px] tracking-[0.2em] font-medium text-gray-500 mt-1 uppercase group-hover:text-olive-600 transition-colors">
            We Run Your Digital Media
          </p>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.id)}
              className="text-xs font-semibold text-gray-800 hover:text-olive-600 transition-colors uppercase tracking-widest"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection(SectionId.CONTACT)}
            className="px-6 py-2.5 bg-olive-900 text-white text-xs font-bold tracking-wider uppercase rounded-full hover:bg-olive-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Work With Us
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-olive-900 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F5F3EF] border-t border-gray-100 shadow-xl md:hidden h-screen">
          <div className="flex flex-col items-center py-12 space-y-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="text-xl font-serif text-olive-900"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection(SectionId.CONTACT)}
              className="px-10 py-4 bg-olive-900 text-white rounded-full uppercase tracking-widest text-sm"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};