'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShieldCheck, ArrowRight, Sparkles, Gift, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '@/types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  currency: 'INR' | 'USD';
  onCheckoutComplete: () => void;
  onProceedToCheckout?: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  currency,
  onCheckoutComplete,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [giftWrap, setGiftWrap] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = discountApplied ? Math.round(subtotal * 0.10) : 0;
  const total = subtotal - discountAmount;

  // Free shipping threshold in INR (100,000)
  const shippingThreshold = 100000;
  const progressToFreeShipping = Math.min(100, (subtotal / shippingThreshold) * 100);

  const formatPrice = (priceINR: number) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(priceINR / 83.5);
      return `$${usdPrice.toLocaleString('en-US')}`;
    }
    return `₹${priceINR.toLocaleString('en-IN')}`;
  };

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'PARIJAT10' || promoCode.trim().toUpperCase() === 'ROYAL' || promoCode.trim().toUpperCase() === 'MEGHANA') {
      setDiscountApplied(true);
    } else {
      alert('Use privilege code: PARIJAT10 or MEGHANA for 10% heirloom courtesy.');
    }
  };

  const handleCheckout = () => {
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else {
      setIsCheckingOut(true);
      setTimeout(() => {
        setIsCheckingOut(false);
        onCheckoutComplete();
        onClose();
      }, 1000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#241721]/50 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#FAF6F4] shadow-2xl z-50 flex flex-col justify-between border-l border-[#D49AAA]/30"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#D49AAA]/25 flex items-center justify-between bg-white/60">
              <div className="flex items-center space-x-2">
                <span className="font-serif-luxury text-2xl uppercase tracking-[0.16em] text-[#3E2A3A]">
                  Shopping Bag
                </span>
                <span className="text-xs font-sans-luxury text-[#A8788E]">
                  ({items.reduce((acc, i) => acc + i.quantity, 0)} pieces)
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[#3E2A3A] hover:text-[#6B4A5E] transition-colors"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Alert */}
            <div className="p-4 bg-[#F2D7DC]/40 border-b border-[#D49AAA]/20">
              <div className="flex justify-between items-center text-xs font-sans-luxury text-[#6B4A5E] mb-1.5 font-medium">
                {subtotal >= shippingThreshold ? (
                  <span className="text-emerald-800 font-semibold flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Unlocked: Complimentary Armored Insured Delivery</span>
                  </span>
                ) : (
                  <span>
                    Add {formatPrice(shippingThreshold - subtotal)} more for free armored delivery
                  </span>
                )}
                <span>{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#FAF6F4] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D49AAA] to-[#6B4A5E] transition-all duration-500"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length > 0 ? (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedMetal}`}
                    className="p-4 bg-white rounded-2xl border border-[#D49AAA]/25 flex space-x-4 shadow-sm"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F2D7DC]/30 flex-shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif-luxury text-base font-medium text-[#3E2A3A] line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-[#A8788E] hover:text-red-700 p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#A8788E]">
                          {item.selectedMetal} {item.selectedSize ? `• Size ${item.selectedSize}` : ''}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity adjuster */}
                        <div className="flex items-center border border-[#D49AAA]/30 rounded-lg bg-[#FAF6F4] px-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 flex items-center justify-center text-[#3E2A3A] hover:bg-[#F2D7DC] rounded text-xs"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-medium text-[#3E2A3A]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center text-[#3E2A3A] hover:bg-[#F2D7DC] rounded text-xs"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-serif-luxury text-sm font-semibold text-[#3E2A3A]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16">
                  <Sparkles className="w-10 h-10 text-[#D49AAA] mx-auto mb-3" />
                  <p className="font-serif-luxury text-xl text-[#3E2A3A] mb-1">
                    Your bag is currently empty.
                  </p>
                  <p className="text-xs text-[#6B4A5E] mb-6">
                    Discover pieces crafted for moments that become memories.
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-luxury btn-luxury-outline px-6 py-2.5 rounded-full text-xs font-medium"
                  >
                    Start Exploring
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#D49AAA]/25 space-y-4">
                
                {/* Gift Wrap Toggle */}
                <label className="flex items-center space-x-3 text-xs text-[#6B4A5E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="rounded text-[#6B4A5E] focus:ring-[#6B4A5E]"
                  />
                  <span className="flex items-center space-x-1.5">
                    <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Include complimentary signature velvet box & ribbon</span>
                  </span>
                </label>

                {/* Promo Code Input */}
                <form onSubmit={applyPromo} className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Privilege Code (try: PARIJAT10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-3 py-2 bg-[#FAF6F4] border border-[#D49AAA]/30 rounded-xl text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FAF6F4] border border-[#A8788E] hover:bg-[#F2D7DC] text-[#3E2A3A] rounded-xl text-xs font-semibold tracking-wider"
                  >
                    Apply
                  </button>
                </form>

                {discountApplied && (
                  <div className="text-xs text-emerald-800 flex justify-between font-medium">
                    <span>Privilege Courtesy (10%):</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                {/* Subtotal and Total */}
                <div className="space-y-1.5 pt-2 border-t border-[#D49AAA]/20 text-xs text-[#6B4A5E]">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium text-[#3E2A3A]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Armored Delivery & Insurance:</span>
                    <span className="text-emerald-700 font-medium">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between text-base font-serif-luxury font-semibold text-[#3E2A3A] pt-2 border-t border-[#D49AAA]/20">
                    <span>Total:</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full btn-luxury btn-luxury-primary py-4 rounded-full text-xs font-sans-luxury tracking-[0.2em] uppercase font-semibold flex items-center justify-center space-x-2 shadow-lg"
                >
                  {isCheckingOut ? (
                    <span>SECURING HEIRLOOMS...</span>
                  ) : (
                    <>
                      <span>PROCEED TO CONCIERGE CHECKOUT</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Security Tag */}
                <div className="flex items-center justify-center space-x-2 text-[10px] text-[#A8788E] tracking-wider uppercase font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>256-Bit Encrypted Safe Checkout • Insured Transit</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
