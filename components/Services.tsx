import React from 'react';
import { Sparkles, Diamond, ScanFace, Spline } from 'lucide-react';

const services = [
  {
    icon: <Diamond size={32} />,
    title: "Porcelain Veneers",
    description: "Hand-crafted, ultra-thin porcelain shells designed to transform the shape, shade, and alignment of your smile flawlessly."
  },
  {
    icon: <Sparkles size={32} />,
    title: "Laser Whitening",
    description: "Advanced whitening technology that lifts years of staining in a single session, revealing a radiant, youthful brilliance."
  },
  {
    icon: <ScanFace size={32} />,
    title: "Full Mouth Reconstruction",
    description: "A comprehensive approach combining science and art to restore full function and aesthetics for complex dental cases."
  },
  {
    icon: <Spline size={32} />,
    title: "Invisalign® Elite",
    description: "Discreet, clear aligners planned with 3D precision to perfect your bite and alignment without compromising your lifestyle."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-luxury-charcoal relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-900/40 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl md:text-5xl text-zinc-100 mb-6">
              Curated <span className="italic text-gold-300">Treatments</span>
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              We do not simply fix teeth. We engineer confidence through a suite of 
              premium aesthetic solutions tailored to your unique facial architecture.
            </p>
          </div>
          <div className="hidden md:block">
            <a href="#" className="text-gold-400 hover:text-white transition-colors border-b border-gold-400/30 pb-1 uppercase text-xs tracking-widest">
              View All Services
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-luxury-charcoal p-10 hover:bg-zinc-900 transition-colors duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gold-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              
              <div className="text-gold-400 mb-8 opacity-70 group-hover:opacity-100 transition-opacity">
                {service.icon}
              </div>
              
              <h3 className="font-serif text-2xl text-zinc-200 mb-4 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              
              <p className="text-sm text-zinc-500 font-light leading-relaxed group-hover:text-zinc-400 transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;