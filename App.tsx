import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Doctor from './components/Doctor';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';

import TrustStrip from './components/TrustStrip';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <div className="relative bg-luxury-black text-zinc-200">
      <Navbar onBookClick={openBooking} />
      <main>
        <Hero onBookClick={openBooking} />
        <TrustStrip />
        <Philosophy onBookClick={openBooking} />
        <Services />
        <Gallery />
        <Doctor />
        <Testimonials />
        <FAQ />
      </main>
      <Contact onBookClick={openBooking} />

      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      <WhatsAppButton />
    </div>
  );
};

export default App;