import React, { useState } from 'react';
import { Hero } from '../components/home/Hero';
import { USPCards } from '../components/home/USPCards';
import { FeaturedRoutes } from '../components/home/FeaturedRoutes';
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel';
import { QuoteModal } from '../components/quote/QuoteModal';

export function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <div>
      <Hero onRequestQuote={() => setIsQuoteModalOpen(true)} />
      <USPCards />
      <FeaturedRoutes />
      <TestimonialsCarousel />
      
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </div>
  );
}