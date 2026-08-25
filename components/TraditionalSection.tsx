'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { JewelleryProduct } from '@/types';
import ProductCard from './ProductCard';

interface TraditionalSectionProps {
  products: JewelleryProduct[];
  currency: 'INR' | 'USD';
  wishlistIds: string[];
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
  onViewAllTraditional: () => void;
}

export default function TraditionalSection({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onViewAllTraditional,
}: TraditionalSectionProps) {
  const traditionalItems = products.filter((p) => p.category === 'traditional');

  return (
    <section id="traditional-collection" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F4] via-[#F2D7DC]/20 to-[#FAF6F4] border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                04 — INDIAN HERITAGE ARCHIVE
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase leading-[1.1]">
              TIMELESSLY INDIAN.
            </h2>
            <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] mt-2">
              Traditional jewellery, reimagined for today&apos;s celebrations. Sacred temple coins, deep Nakshi relief kadas, and bell jhumkas.
            </p>
          </div>

          <button
            onClick={onViewAllTraditional}
            className="btn-luxury btn-luxury-outline px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center space-x-2 flex-shrink-0"
          >
            <span>VIEW TRADITIONAL ARCHIVE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Traditional Pieces Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {traditionalItems.map((prod) => (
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
