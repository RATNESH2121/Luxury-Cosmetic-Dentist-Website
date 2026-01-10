import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a smile makeover take?",
      answer: "While every case is unique, most porcelain veneer transformations are completed in just two visits spaced 2-3 weeks apart. Our accelerated VIP service can reduce this timeline for international patients."
    },
    {
      question: "Do you offer sedation for anxious patients?",
      answer: "Absolutely. We specialize in anxiety-free dentistry. From mild oral sedation to board-certified IV sedation, we ensure your experience is entirely relaxing and pain-free."
    },
    {
      question: "How long do porcelain veneers last?",
      answer: "With proper care and Dr. Thorne's precise bonding techniques, our porcelain veneers are designed to last 15-20 years or more. We use only the highest grade ceramics for durability."
    },
    {
      question: "Do you accept insurance?",
      answer: "Aurum is a fee-for-service clinic, allowing us to provide uncompromising quality without insurance limitations. We can provide documentation for you to seek reimbursement from your provider."
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase mb-4 block">Concierge & Inquiries</span>
          <h2 className="font-serif text-3xl md:text-4xl text-zinc-100">Common Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-white/5 bg-luxury-black hover:border-gold-500/20 transition-colors">
              <button 
                className="w-full px-8 py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-serif text-xl ${openIndex === index ? 'text-gold-300' : 'text-zinc-300'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`text-gold-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                  size={20}
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-8 text-zinc-400 font-light leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;