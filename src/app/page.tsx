import React from 'react';
import HomeHeader from '@/components/layout/HomeHeader';
import { BookingSection } from '@/components/home/BookingSection';

export default function HomePage() {
  return (
    <>
      <HomeHeader />
      <main className="min-h-screen">
      {/* First section with background image - optimisée pour les performances */}
      <section
        className="relative min-h-[80vh] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/vtc-senegal.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay pour améliorer la lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        
        {/* Content avec z-index pour être au-dessus de l'overlay */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left column - Booking form (full width on mobile, 7/12 on desktop) */}
          <div className="lg:col-span-7 xl:col-span-8">
            <BookingSection />
          </div>
        </div>
        </div>
      </section>
    </main>
    </>
  );
}
