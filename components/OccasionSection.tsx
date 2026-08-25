'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { JewelleryProduct } from '@/types';
import ProductCard from './ProductCard';

interface OccasionSectionProps {
  products: JewelleryProduct[];
  currency: 'INR' | 'USD';
  wishlistIds: string[];
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
  onViewAllOccasion: () => void;
}

export default function OccasionSection({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onViewAllOccasion,
}: OccasionSectionProps) {
  const occasionItems = products.filter((p) => p.category === 'occasion');

  return (
    <section id="occasion-collection" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F4] via-[#F2D7DC]/20 to-[#FAF6F4] border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                06 — CELEBRATION SOIREE
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase leading-[1.1]">
              MADE TO MAKE AN ENTRANCE.
            </h2>
            <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] mt-2">
              Cocktail soirees, receptions, and red-carpet galas. Statement Zambian emeralds, starlight diamond chokers, and twilight Ceylon sapphires.
            </p>
          </div>

          <button
            onClick={onViewAllOccasion}
            className="btn-luxury btn-luxury-outline px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center space-x-2 flex-shrink-0"
          >
            <span>VIEW OCCASION PIECES</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Occasion Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasionItems.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              currency={currency}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
