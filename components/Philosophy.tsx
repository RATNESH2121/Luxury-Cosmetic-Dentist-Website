import React from 'react';
import Button from './ui/Button';

interface PhilosophyProps {
  onBookClick: () => void;
}

const Philosophy: React.FC<PhilosophyProps> = ({ onBookClick }) => {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      {/* Ambient Light Effect */}
      <div className="absolute top-1/2 left-0 w-full h-full bg-gradient-radial from-gold-900/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-6 block">Our Philosophy</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-zinc-100 mb-8 leading-tight">
              Where <span className="italic text-gold-300">Precision</span> Meets <br/>
              Uncompromising Beauty
            </h2>
            
            <div className="space-y-6 text-zinc-400 font-light text-lg leading-relaxed">
              <p>
                At Aurum, we believe a smile is the most powerful signature of one's personality. 
                Our approach transcends traditional dentistry, entering the realm of facial architecture and artistic expression.
              </p>
              <p>
                Every treatment is a collaboration. We analyze not just your teeth, but your facial features, skin tone, and personality to design a smile that feels authentically yours—only better.
              </p>
            </div>

            <div className="mt-10 flex gap-6">
              <div className="pl-6 border-l border-gold-500/30">
                <p className="font-serif text-2xl text-white mb-1">Bespoke</p>
                <p className="text-xs uppercase tracking-wider text-zinc-500">Custom Crafted</p>
              </div>
              <div className="pl-6 border-l border-gold-500/30">
                <p className="font-serif text-2xl text-white mb-1">Private</p>
                <p className="text-xs uppercase tracking-wider text-zinc-500">VIP Suites</p>
              </div>
            </div>

            <div className="mt-12">
               <Button variant="outline" onClick={onBookClick}>Experience Aurum</Button>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
             <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?q=80&w=2000&auto=format&fit=crop" 
                  alt="Artistic Dental Macro" 
                  className="w-full h-full object-cover grayscale opacity-80 hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none"></div>
                <div className="absolute bottom-10 -left-10 bg-luxury-charcoal p-6 max-w-xs shadow-2xl border border-gold-500/10 hidden md:block">
                  <p className="font-serif italic text-gold-200 text-xl">"The details are not the details. They make the design."</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;