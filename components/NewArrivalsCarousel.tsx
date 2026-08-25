'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { JewelleryProduct } from '@/types';
import ProductCard from './ProductCard';

interface NewArrivalsCarouselProps {
  products: JewelleryProduct[];
  currency: 'INR' | 'USD';
  wishlistIds: string[];
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
}

export default function NewArrivalsCarousel({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: NewArrivalsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const newArrivals = products.slice(0, 6);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F4] via-[#F2D7DC]/20 to-[#FAF6F4] border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                02 — ATELIER DROPS
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase">
              New Arrivals
            </h2>
            <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] mt-1">
              Freshly unveiled high jewellery pieces from our Jaipur and Hyderabad workshops.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-[#D49AAA]/40 bg-white hover:bg-[#3E2A3A] hover:text-white flex items-center justify-center transition-colors shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-[#D49AAA]/40 bg-white hover:bg-[#3E2A3A] hover:text-white flex items-center justify-center transition-colors shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto pb-6 scrollbar-none snap-x"
        >
          {newArrivals.map((prod) => (
            <div
              key={prod.id}
              className="min-w-[280px] sm:min-w-[320px] max-w-[340px] flex-shrink-0 snap-start"
            >
              <ProductCard
                product={prod}
                currency={currency}
                isWishlisted={wishlistIds.includes(prod.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
