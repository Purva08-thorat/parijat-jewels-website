'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, ChevronRight } from 'lucide-react';
import { JewelleryProduct } from '@/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: JewelleryProduct[];
  onSelectProduct: (product: JewelleryProduct) => void;
  currency: 'INR' | 'USD';
}

export default function SearchModal({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  currency,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const trendingTags = [
    'Polki Choker',
    'Kolhapuri Saaj',
    'Temple Nagas',
    'Basra Pearl Rani Haar',
    'Orchid Amethyst',
    'Zambian Emerald',
    'Chandbali Earrings',
    'Daily Minimal Chain',
  ];

  const filtered = query.trim() === ''
    ? []
    : products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.gemstone.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      });

  const formatPrice = (priceINR: number) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(priceINR / 83.5);
      return `$${usdPrice.toLocaleString('en-US')}`;
    }
    return `₹${priceINR.toLocaleString('en-IN')}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D080E]/80 backdrop-blur-md"
          />

          {/* Search Box Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl bg-[#4A0E17] text-[#F4E8C1] rounded-3xl shadow-2xl border-2 border-[#D4AF37]/50 overflow-hidden z-10 p-6"
          >
            {/* Input Bar */}
            <div className="relative flex items-center border-b border-[#D4AF37]/35 pb-4 mb-4">
              <Search className="w-5 h-5 text-[#D4AF37] mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search bridal sets, temple gold, polki, amethysts, earrings..."
                className="w-full bg-transparent text-base sm:text-lg font-serif-luxury text-[#F4E8C1] placeholder-[#F4E8C1]/45 focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 text-[#FFF3B0] hover:text-white mr-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#631726] text-[#F4E8C1]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Trending Queries Pill List */}
            {query.trim() === '' && (
              <div>
                <span className="text-[11px] font-sans-luxury tracking-widest uppercase font-bold text-[#FFF3B0] block mb-3">
                  Trending Searches
                </span>
                <div className="flex flex-wrap gap-2 mb-4">
                  {trendingTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3.5 py-1.5 rounded-full bg-[#631726] hover:bg-[#D4AF37] hover:text-[#2D080E] text-xs font-sans-luxury text-[#F4E8C1] border border-[#D4AF37]/30 transition-all font-medium"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results */}
            {query.trim() !== '' && (
              <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
                {filtered.length > 0 ? (
                  filtered.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onSelectProduct(item);
                        onClose();
                      }}
                      className="p-3 rounded-2xl bg-[#631726]/70 border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#631726] transition-all cursor-pointer flex items-center justify-between group text-left"
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#2D080E] flex-shrink-0 border border-[#D4AF37]/30">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#FFF3B0] block">
                            {item.category} • {item.subCategory}
                          </span>
                          <h4 className="font-serif-luxury text-base font-medium text-[#F4E8C1] group-hover:text-[#FFF3B0] transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-xs text-[#F4E8C1]/80">
                            {item.gemstone}
                          </span>
                        </div>
                      </div>

                      <div className="text-right flex items-center space-x-3">
                        <span className="font-serif-luxury text-sm font-semibold text-[#FFF3B0]">
                          {formatPrice(item.price)}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 text-[#F4E8C1]/80">
                    <p className="font-serif-luxury text-lg mb-1">
                      No matching pieces found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-xs text-[#FFF3B0]">
                      Try searching for Polki, Saaj, Temple, Emerald, or Choker.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
