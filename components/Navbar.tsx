import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button';

interface NavbarProps {
  onBookClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'The Doctor', href: '#doctor' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-white/0 
      ${isScrolled ? 'bg-luxury-black/90 backdrop-blur-md border-white/5 py-4' : 'bg-transparent py-8'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" onClick={scrollToTop} className="flex flex-col group cursor-pointer">
          <span className="font-serif text-2xl md:text-3xl text-gold-200 tracking-wider group-hover:text-white transition-colors">AURUM</span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-zinc-400 text-center group-hover:text-gold-400 transition-colors">Dental Aesthetics</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm uppercase tracking-widest text-zinc-300 hover:text-gold-300 transition-colors font-light relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-gold-400 after:transition-all hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
          <Button variant="outline" size="sm" onClick={onBookClick}>
            Book Consultation
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-luxury-black border-b border-white/10 py-8 px-6 flex flex-col space-y-6 animate-fade-in-down h-screen z-50">
           {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-serif text-zinc-300 hover:text-gold-300 transition-colors border-b border-white/5 pb-4"
            >
              {link.name}
            </a>
          ))}
           <Button variant="primary" className="w-full mt-4" onClick={() => { setMobileMenuOpen(false); onBookClick(); }}>
            Request Appointment
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;