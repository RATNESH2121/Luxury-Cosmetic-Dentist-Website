import React, { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import Button from './ui/Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-luxury-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-luxury-panel w-full max-w-lg border border-gold-500/20 shadow-2xl overflow-hidden animate-fade-in-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors z-10"
        >
          <X size={24} />
        </button>

        {step === 'form' ? (
          <div className="p-8 md:p-12">
            <h3 className="font-serif text-3xl text-zinc-100 mb-2">Request Consultation</h3>
            <p className="text-zinc-400 font-light text-sm mb-8">
              Take the first step towards your perfect smile. Our concierge will contact you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gold-500/80">First Name</label>
                  <input required type="text" className="w-full bg-zinc-900/50 border border-zinc-700 text-zinc-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gold-500/80">Last Name</label>
                  <input required type="text" className="w-full bg-zinc-900/50 border border-zinc-700 text-zinc-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold-500/80">Email Address</label>
                <input required type="email" className="w-full bg-zinc-900/50 border border-zinc-700 text-zinc-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold-500/80">Interest</label>
                <select className="w-full bg-zinc-900/50 border border-zinc-700 text-zinc-200 px-4 py-3 focus:outline-none focus:border-gold-500 transition-colors">
                  <option>Veneers</option>
                  <option>Implants</option>
                  <option>Whitening</option>
                  <option>Invisalign</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <Button 
                variant="primary" 
                className="w-full mt-4" 
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="animate-spin" /> : 'Submit Request'}
              </Button>
            </form>
          </div>
        ) : (
          <div className="p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle size={32} className="text-gold-500" />
            </div>
            <h3 className="font-serif text-3xl text-zinc-100 mb-4">Request Received</h3>
            <p className="text-zinc-400 font-light leading-relaxed mb-8">
              Thank you for choosing Aurum. Our team has received your information and will be in touch shortly to schedule your private consultation.
            </p>
            <Button variant="outline" onClick={onClose}>Close Window</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;