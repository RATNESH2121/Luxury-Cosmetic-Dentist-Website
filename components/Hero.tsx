import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import Button from './ui/Button';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop" 
          alt="Luxury Dental Clinic Interior" 
          className="w-full h-full object-cover object-center scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/70 via-luxury-black/40 to-luxury-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="block text-gold-400 tracking-[0.4em] text-xs md:text-sm uppercase mb-6 animate-fade-in-up">
          Excellence in Cosmetic Dentistry
        </span>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-zinc-100 leading-tight mb-8 animate-fade-in-up animation-delay-200">
          The Art of <br />
          <span className="italic text-gold-gradient">The Smile</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-300 font-light leading-relaxed mb-12 animate-fade-in-up animation-delay-400">
          Redefining confidence through precision artistry and world-class dental care. 
          Experience the pinnacle of aesthetic dentistry.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-fade-in-up animation-delay-600">
          <Button variant="primary" size="lg" icon={<ArrowRight size={18} />} onClick={onBookClick}>
            Begin Your Journey
          </Button>
          <Button variant="outline" size="lg" onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>
            View Our Portfolio
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-zinc-500">
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default Hero;