import React from 'react';
import Button from './ui/Button';

const Doctor: React.FC = () => {
    return (
        <section id="doctor" className="py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-zinc-900/30 -skew-x-12 transform translate-x-1/4 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 order-1">
                        <div className="relative group">
                            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-500/30 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                            <img
                                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2000&auto=format&fit=crop"
                                alt="Dr. Aryan Sharma"
                                className="w-full h-[500px] lg:h-[600px] object-cover grayscale contrast-125 shadow-2xl"
                            />
                            <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/10 max-w-xs shadow-xl">
                                <p className="font-script text-4xl text-gold-300">Aryan Sharma</p>
                            </div>
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="w-full lg:w-1/2 text-left order-2">
                        <span className="text-gold-500 font-bold text-xs tracking-[0.3em] uppercase mb-4 block">Meet The Specialist</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">
                            Dr. Aryan Sharma, <span className="text-zinc-500 text-3xl block mt-2">BDS, MDS (Ortho), FAGE</span>
                        </h2>

                        <p className="text-zinc-400 font-light leading-loose text-lg mb-8">
                            With over two decades of experience sculpting smiles for public figures and discerning professionals, Dr. Sharma approaches dentistry not as a procedure, but as fine art.
                        </p>

                        <p className="text-zinc-500 font-light leading-relaxed mb-10">
                            A member of the Indian Orthodontic Society and a pioneer in minimally invasive veneers, his philosophy is simple: nature is the ultimate blueprint. He works tirelessly to ensure every restoration is indistinguishable from natural perfection.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-12 border-t border-zinc-800 pt-8">
                            <div>
                                <span className="block text-3xl font-serif text-gold-200 mb-1">20+</span>
                                <span className="text-xs uppercase tracking-widest text-zinc-500">Years Experience</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-serif text-gold-200 mb-1">5k+</span>
                                <span className="text-xs uppercase tracking-widest text-zinc-500">Smiles Crafted</span>
                            </div>
                        </div>

                        <Button variant="outline">Read Full Bio</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Doctor;