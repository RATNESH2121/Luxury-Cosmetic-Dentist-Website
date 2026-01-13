import React from 'react';
import { Award, Star, ShieldCheck } from 'lucide-react';

const TrustStrip: React.FC = () => {
    return (
        <div className="bg-luxury-charcoal border-y border-white/5 py-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center justify-center gap-3">
                    <div className="p-3 bg-gold-900/20 rounded-full border border-gold-500/20">
                        <Award className="text-gold-400" size={24} />
                    </div>
                    <div>
                        <p className="text-zinc-200 font-serif text-lg">15+ Years Experience</p>
                        <p className="text-zinc-500 text-sm">Mastery in Cosmetic Dentistry</p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-3">
                    <div className="p-3 bg-gold-900/20 rounded-full border border-gold-500/20">
                        <Star className="text-gold-400" size={24} />
                    </div>
                    <div>
                        <p className="text-zinc-200 font-serif text-lg">5-Star Rated</p>
                        <p className="text-zinc-500 text-sm">Trusted by 5000+ Patients</p>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-3">
                    <div className="p-3 bg-gold-900/20 rounded-full border border-gold-500/20">
                        <ShieldCheck className="text-gold-400" size={24} />
                    </div>
                    <div>
                        <p className="text-zinc-200 font-serif text-lg">ISO 9001:2015</p>
                        <p className="text-zinc-500 text-sm">International Sterilization Standards</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrustStrip;
