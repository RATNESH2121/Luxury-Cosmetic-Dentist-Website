import React from 'react';
import BeforeAfterSlider from './ui/BeforeAfterSlider';

const Gallery: React.FC = () => {
  const cases = [
    {
      id: 1,
      title: "Signature Whitening",
      procedure: "Laser Illumination",
      // Using a high-quality close-up smile. 
      // The 'beforeFilter' simulates the pre-treatment look (slightly yellow/dim) on the same image for perfect alignment.
      before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2000&auto=format&fit=crop", 
      after: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2000&auto=format&fit=crop",
      filter: "sepia(0.25) brightness(0.9) contrast(0.95)" 
    },
    {
      id: 2,
      title: "Smile Design #089",
      procedure: "Porcelain Veneers",
      // Using a different high-quality smile image
      before: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2000&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2000&auto=format&fit=crop",
      filter: "saturate(0.5) brightness(0.9) blur(0.5px)"
    }
  ];

  return (
    <section id="gallery" className="py-32 bg-luxury-black text-center relative">
       {/* Decorative Background Element */}
       <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <span className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4 block">Transformation Gallery</span>
        <h2 className="font-serif text-4xl md:text-6xl text-zinc-100 mb-6">
          Real Results, <br/> <span className="italic text-zinc-500">Unreal Artistry</span>
        </h2>
        <p className="text-zinc-400 font-light mb-20 max-w-2xl mx-auto">
            Slide to reveal the Aurum difference. Each case represents a unique journey to confidence.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {cases.map((item) => (
            <div key={item.id} className="group flex flex-col">
              <div className="bg-zinc-900 border border-white/5 shadow-2xl transition-transform duration-500 hover:shadow-gold-500/10">
                 <BeforeAfterSlider 
                    before={item.before} 
                    after={item.after} 
                    alt={item.title}
                    beforeFilter={item.filter}
                 />
              </div>
              
              <div className="mt-8 text-left border-t border-zinc-800 pt-6">
                <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-2xl text-zinc-200">{item.title}</h3>
                    <span className="text-gold-400 text-[10px] uppercase tracking-wider border border-gold-500/30 px-2 py-1 rounded-sm">Verified Patient</span>
                </div>
                <p className="text-zinc-500 text-sm mt-2 uppercase tracking-wider">{item.procedure}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;