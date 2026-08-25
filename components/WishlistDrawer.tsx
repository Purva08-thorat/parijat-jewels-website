'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, Heart, Sparkles } from 'lucide-react';
import { JewelleryProduct } from '@/types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  allProducts: JewelleryProduct[];
  onRemoveWishlist: (product: JewelleryProduct) => void;
  onMoveToBag: (product: JewelleryProduct) => void;
  currency: 'INR' | 'USD';
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  allProducts,
  onRemoveWishlist,
  onMoveToBag,
  currency,
}: WishlistDrawerProps) {
  const wishlistedProducts = allProducts.filter((p) => wishlistIds.includes(p.id));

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
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D080E]/75 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#2D080E] text-[#F4E8C1] shadow-2xl z-50 flex flex-col justify-between border-l-2 border-[#D4AF37]/45"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#D4AF37]/25 flex items-center justify-between bg-[#4A0E17]/80">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-[#D4AF37] fill-current" />
                <span className="font-serif-luxury text-2xl uppercase tracking-[0.16em] text-[#F4E8C1]">
                  Saved Pieces
                </span>
                <span className="text-xs font-sans-luxury text-[#FFF3B0]">
                  ({wishlistedProducts.length})
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistedProducts.length > 0 ? (
                wishlistedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 bg-[#631726]/70 rounded-2xl border border-[#D4AF37]/30 flex space-x-4 shadow-sm text-left"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#2D080E] flex-shrink-0 border border-[#D4AF37]/30">
                      <Image
                        src={prod.image}
                        alt={prod.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif-luxury text-base font-medium text-[#F4E8C1] line-clamp-1">
                            {prod.name}
                          </h4>
                          <button
                            onClick={() => onRemoveWishlist(prod)}
                            className="text-[#D8A4BF] hover:text-red-400 p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-serif-luxury text-sm font-semibold text-[#FFF3B0] block mt-1">
                          {formatPrice(prod.price)}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          onMoveToBag(prod);
                          onRemoveWishlist(prod);
                        }}
                        className="mt-3 py-1.5 px-3 btn-royal-gold rounded-xl text-[11px] font-sans-luxury tracking-wider uppercase font-bold flex items-center justify-center space-x-1.5 transition-all shadow-md"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16">
                  <Heart className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                  <p className="font-serif-luxury text-xl text-[#F4E8C1] mb-1">
                    Your wishlist is empty.
                  </p>
                  <p className="text-xs text-[#F4E8C1]/75 mb-6">
                    Tap the heart icon on any piece to save it to your private wishlist.
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-royal-outline px-6 py-2.5 rounded-full text-xs font-medium"
                  >
                    Explore Creations
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-[#4A0E17] border-t border-[#D4AF37]/25 text-center">
              <p className="font-serif-luxury italic text-xs text-[#FFF3B0]">
                Saved pieces remain reserved in your private session.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
