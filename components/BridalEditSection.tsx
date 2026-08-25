'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { JewelleryProduct } from '@/types';
import ProductCard from './ProductCard';

interface BridalEditSectionProps {
  products: JewelleryProduct[];
  currency: 'INR' | 'USD';
  wishlistIds: string[];
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
  onViewAllBridal: () => void;
}

export default function BridalEditSection({
  products,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onViewAllBridal,
}: BridalEditSectionProps) {
  const bridalItems = products.filter((p) => p.category === 'bridal').slice(0, 4);

  return (
    <section id="bridal-edit" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4] border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                03 — THE BRIDAL EDIT
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase leading-[1.1]">
              FOR HER MOST BEAUTIFUL BEGINNING.
            </h2>
            <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] mt-2">
              Bespoke royal Indian bridal trousseau jewellery created for celebrations that become lifelong memories.
            </p>
          </div>

          <button
            onClick={onViewAllBridal}
            className="btn-luxury btn-luxury-outline px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center space-x-2 flex-shrink-0"
          >
            <span>VIEW ALL BRIDAL PIECES</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Featured Bridal Pieces */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bridalItems.map((prod) => (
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
