import React from 'react';
import Button from './ui/Button';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

interface ContactProps {
    onBookClick: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBookClick }) => {
    return (
        <footer id="contact" className="bg-luxury-panel border-t border-white/5 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">

                {/* Main CTA */}
                <div className="bg-gold-900/10 border border-gold-500/20 p-12 md:p-20 text-center mb-24 relative overflow-hidden group">
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl group-hover:bg-gold-500/20 transition-all duration-1000"></div>
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl group-hover:bg-gold-500/20 transition-all duration-1000"></div>

                    <h2 className="font-serif text-4xl md:text-6xl text-white mb-6 relative z-10">Start Your Transformation</h2>
                    <p className="text-zinc-400 font-light max-w-2xl mx-auto mb-10 relative z-10">
                        Consultations are limited to ensure the highest level of care.
                        Reserve your appointment with Dr. Thorne today.
                    </p>
                    <div className="relative z-10 flex flex-col md:flex-row gap-4 justify-center">
                        <Button variant="primary" size="lg" onClick={onBookClick}>Call / WhatsApp / Book</Button>
                    </div>
                </div>

                {/* Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 border-b border-white/5 pb-20">
                    {/* Brand */}
                    <div>
                        <span className="font-serif text-2xl text-gold-200 tracking-wider">VEDA</span>
                        <p className="mt-6 text-zinc-500 text-sm leading-relaxed">
                            Merging science, art, and luxury hospitality to define the future of cosmetic dentistry in India.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Menu</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li><a href="#services" className="hover:text-gold-300 transition-colors">Services</a></li>
                            <li><a href="#gallery" className="hover:text-gold-300 transition-colors">Smile Gallery</a></li>
                            <li><a href="#doctor" className="hover:text-gold-300 transition-colors">The Doctor</a></li>
                            <li><a href="#" className="hover:text-gold-300 transition-colors">Patient Portal</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Visit Us</h4>
                        <ul className="space-y-4 text-sm text-zinc-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="mt-1 text-gold-500" />
                                <span>Road No. 12, Banjara Hills,<br />Hyderabad, Telangana 500034</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-gold-500" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-gold-500" />
                                <span>care@vedadental.in</span>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="text-white font-serif text-lg mb-6">Private Hours</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li className="flex justify-between border-b border-white/5 pb-2">
                                <span>Mon - Sat</span>
                                <span>10:00 AM - 8:00 PM</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Sunday</span>
                                <span className="text-gold-500/80">By Appointment Only</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600">
                    <p>&copy; {new Date().getFullYear()} Veda Dental Studio. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold-400 transition-colors"><Instagram size={18} /></a>
                        <a href="#" className="hover:text-gold-400 transition-colors"><Facebook size={18} /></a>
                        <a href="#" className="hover:text-gold-400 transition-colors"><Twitter size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Contact;