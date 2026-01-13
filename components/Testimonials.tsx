import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      text: "The level of detail and care at Veda is unmatched. Dr. Sharma didn't just fix my teeth; he gave me back the confidence I lost years ago. The VIP service is truly exceptional.",
      author: "Priya Kapoor",
      role: "Fashion Designer"
    },
    {
      text: "I flew in from Mumbai specifically for this clinic. The entire team operates with a level of professionalism and artistry that is rare to find. The results speak for themselves.",
      author: "Rajesh Iyer",
      role: "Architect"
    },
    {
      text: "An oasis of calm and luxury. From the concierge to the treatment suite, everything is designed for comfort. My veneers look incredibly natural.",
      author: "Ananya Singh",
      role: "Model & Actor"
    }
  ];

  return (
    <section className="py-32 bg-luxury-black relative">
      {/* Decorative Quotes */}
      <div className="absolute top-20 left-10 font-serif text-[12rem] text-white/5 leading-none select-none">“</div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-3xl md:text-5xl text-zinc-100 mb-4">Patient Experiences</h2>
          <div className="w-24 h-px bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, i) => (
            <div key={i} className="bg-zinc-900/40 p-10 border border-white/5 hover:border-gold-500/30 transition-colors duration-300 flex flex-col items-start">
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(5)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
              </div>
              <p className="text-zinc-300 font-light leading-relaxed italic mb-8 flex-grow">
                "{review.text}"
              </p>
              <div>
                <p className="font-serif text-lg text-white">{review.author}</p>
                <p className="text-xs text-gold-500/70 uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;