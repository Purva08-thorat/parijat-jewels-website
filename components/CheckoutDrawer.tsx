'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  ShieldCheck,
  CreditCard,
  QrCode,
  Building,
  Truck,
  Check,
  Sparkles,
  ArrowRight,
  Download,
  Gift,
  Lock,
  MessageCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/context/CartContext';
import { OrderCustomerInfo, CompletedOrder } from '@/types';

export default function CheckoutDrawer() {
  const {
    cartItems,
    isCartOpen,
    isCheckoutOpen,
    closeCart,
    openCheckout,
    closeCheckout,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    totalItems,
    formatPrice,
  } = useCart();

  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    apartment: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '',
    country: 'India',
    deliveryNotes: '',
    paymentMethod: 'whatsapp_order',
  });

  const discountAmount = discountApplied ? Math.round(subtotal * 0.10) : 0;
  const grandTotal = subtotal - discountAmount;

  // Free shipping threshold in INR (100,000)
  const shippingThreshold = 100000;
  const progressToFreeShipping = Math.min(100, (subtotal / shippingThreshold) * 100);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      promoCode.trim().toUpperCase() === 'PARIJAT10' ||
      promoCode.trim().toUpperCase() === 'MEGHANA' ||
      promoCode.trim().toUpperCase() === 'PJJEWELS'
    ) {
      setDiscountApplied(true);
    } else {
      alert('Use privilege code: PARIJAT10 or PJJEWELS for 10% heirloom privilege.');
    }
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.firstName || !customerInfo.phone || !customerInfo.street || !customerInfo.pincode) {
      alert('Please fill all mandatory address fields.');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);

    const orderId = `PJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const order: CompletedOrder = {
      orderId,
      date: dateStr,
      items: [...cartItems],
      subtotal,
      discount: discountAmount,
      total: grandTotal,
      customer: { ...customerInfo },
      estimatedDelivery: '4–6 Business Days (Armored Secured Transit)',
    };

    setTimeout(() => {
      setIsProcessing(false);
      setCompletedOrder(order);
      setStep('confirmed');
      clearCart();

      // Trigger celebratory gold confetti
      confetti({
        particleCount: 140,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#D4AF37', '#FFF3B0', '#E09F3E', '#F4E8C1', '#631726'],
      });

      // Send WhatsApp pre-filled receipt
      const itemsSummary = order.items
        .map((it) => `• ${it.product.name} (${it.selectedMetal}, Qty: ${it.quantity}) - ₹${(it.product.price * it.quantity).toLocaleString('en-IN')}`)
        .join('\n');

      const waText = encodeURIComponent(
        `👑 *NEW ORDER CONFIRMATION — PJ JEWELS BY MEGHANA*\n` +
        `----------------------------------------\n` +
        `*Order ID:* ${order.orderId}\n` +
        `*Date:* ${order.date}\n` +
        `*Customer:* ${order.customer.firstName} ${order.customer.lastName}\n` +
        `*Phone:* ${order.customer.phone}\n` +
        `*Address:* ${order.customer.street}, ${order.customer.city} - ${order.customer.pincode}, ${order.customer.state}\n` +
        `*Payment Mode:* ${order.customer.paymentMethod.toUpperCase()}\n\n` +
        `*Order Items:*\n${itemsSummary}\n\n` +
        `*Total Amount:* ₹${order.total.toLocaleString('en-IN')}\n` +
        `----------------------------------------\n` +
        `Thank you for trusting PJ Jewels by Meghana! (परंपरा आमची, विश्वास तुमचा)`
      );

      // Open WhatsApp order
      window.open(`https://wa.me/919005313005?text=${waText}`, '_blank');
    }, 1400);
  };

  return (
    <>
      {/* 1. SLIDE-OVER CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 bg-[#2D080E]/75 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#2D080E] text-[#F4E8C1] shadow-2xl z-50 flex flex-col justify-between border-l-2 border-[#D4AF37]/45"
            >
              {/* Cart Header */}
              <div className="p-6 border-b border-[#D4AF37]/25 flex items-center justify-between bg-[#4A0E17]/80">
                <div className="flex items-center space-x-2">
                  <span className="font-serif-luxury text-2xl uppercase tracking-[0.16em] text-[#F4E8C1] font-light">
                    Shopping Bag
                  </span>
                  <span className="text-xs font-sans-luxury text-[#FFF3B0] font-semibold">
                    ({totalItems} {totalItems === 1 ? 'piece' : 'pieces'})
                  </span>
                </div>
                <button
                  onClick={closeCart}
                  className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Insured Shipping Progress */}
              <div className="p-4 bg-[#631726]/60 border-b border-[#D4AF37]/25">
                <div className="flex justify-between items-center text-xs font-sans-luxury text-[#F4E8C1]/90 mb-1.5 font-medium">
                  {subtotal >= shippingThreshold ? (
                    <span className="text-[#FFF3B0] font-bold flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Unlocked: Free Armored Insured Transit</span>
                    </span>
                  ) : (
                    <span>
                      Add {formatPrice(shippingThreshold - subtotal)} more for free armored delivery
                    </span>
                  )}
                  <span className="font-bold text-[#FFF3B0]">{Math.round(progressToFreeShipping)}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#2D080E] rounded-full overflow-hidden border border-[#D4AF37]/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFF3B0] transition-all duration-500"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedMetal}`}
                      className="p-4 bg-[#631726]/70 rounded-2xl border border-[#D4AF37]/30 flex space-x-4 shadow-sm"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#2D080E] flex-shrink-0 border border-[#D4AF37]/30">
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
                            <h4 className="font-serif-luxury text-base font-medium text-[#F4E8C1] line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedMetal)}
                              className="text-[#D8A4BF] hover:text-red-400 p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#FFF3B0]">
                            {item.selectedMetal} {item.selectedSize ? `• Size ${item.selectedSize}` : ''}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center border border-[#D4AF37]/40 rounded-lg bg-[#2D080E] px-1">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.selectedMetal, item.quantity - 1)
                              }
                              className="w-6 h-6 flex items-center justify-center text-[#F4E8C1] hover:bg-[#631726] rounded text-xs"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-medium text-[#FFF3B0]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.selectedMetal, item.quantity + 1)
                              }
                              className="w-6 h-6 flex items-center justify-center text-[#F4E8C1] hover:bg-[#631726] rounded text-xs"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-serif-luxury text-sm font-semibold text-[#F4E8C1]">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16">
                    <Sparkles className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                    <p className="font-serif-luxury text-xl text-[#F4E8C1] mb-1">
                      Your bag is currently empty.
                    </p>
                    <p className="text-xs text-[#F4E8C1]/70 mb-6">
                      Explore traditional suites and royal bridal heirlooms.
                    </p>
                    <button
                      onClick={closeCart}
                      className="btn-royal-outline px-6 py-2.5 rounded-full text-xs font-medium"
                    >
                      Explore Collections
                    </button>
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-[#4A0E17] border-t border-[#D4AF37]/35 space-y-4">
                  {/* Gift Wrap Toggle */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2.5 text-xs text-[#F4E8C1]/90 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                      />
                      <span className="flex items-center space-x-1.5 font-medium">
                        <Gift className="w-3.5 h-3.5 text-[#FFF3B0]" />
                        <span>Signature handcrafted velvet keepsake box with silk ribbon</span>
                      </span>
                    </label>

                    {giftWrap && (
                      <input
                        type="text"
                        placeholder="Add handwritten calligraphy note (Complimentary)"
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-[#2D080E] border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                      />
                    )}
                  </div>

                  {/* Promo Code */}
                  <form onSubmit={applyPromo} className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Privilege Code (try: PARIJAT10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#2D080E] border border-[#D4AF37]/35 rounded-xl text-xs text-[#F4E8C1] placeholder:text-[#F4E8C1]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#631726] border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#2D080E] text-[#FFF3B0] rounded-xl text-xs font-bold transition-all"
                    >
                      Apply
                    </button>
                  </form>

                  {discountApplied && (
                    <div className="text-xs text-[#FFF3B0] flex justify-between font-bold">
                      <span>Privilege Courtesy (10%):</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  {/* Totals */}
                  <div className="space-y-1 pt-2 border-t border-[#D4AF37]/25 text-xs text-[#F4E8C1]/80">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-medium text-[#F4E8C1]">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Armored Delivery & Insurance:</span>
                      <span className="text-[#FFF3B0] font-bold">COMPLIMENTARY</span>
                    </div>
                    <div className="flex justify-between text-base font-serif-luxury font-semibold text-[#F4E8C1] pt-2 border-t border-[#D4AF37]/25">
                      <span>Total:</span>
                      <span className="text-[#FFF3B0] text-lg font-bold">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Proceed to Checkout CTA */}
                  <button
                    onClick={openCheckout}
                    className="w-full btn-royal-gold py-4 rounded-full text-xs font-sans-luxury tracking-[0.2em] uppercase font-bold flex items-center justify-center space-x-2 shadow-gold-glow"
                  >
                    <span>PROCEED TO CONCIERGE CHECKOUT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 2. INTERACTIVE 2-STEP CHECKOUT DRAWER / MODAL */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (step !== 'confirmed') closeCheckout();
              }}
              className="fixed inset-0 bg-[#2D080E]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-[#4A0E17] text-[#F4E8C1] rounded-3xl shadow-2xl border-2 border-[#D4AF37]/50 overflow-hidden z-10 my-6 max-h-[94vh] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#D4AF37]/35 bg-[#2D080E]/85 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <span className="font-serif-luxury text-xl sm:text-2xl uppercase tracking-[0.18em] text-[#F4E8C1] font-light block">
                      {step === 'confirmed' ? 'Order Confirmed' : 'Bespoke Concierge Checkout'}
                    </span>
                    <span className="text-[11px] font-sans-luxury text-[#FFF3B0] block">
                      PJ JEWELS BY MEGHANA • ARMORED INSURED TRANSIT (+91 9005313005)
                    </span>
                  </div>
                </div>
                <button
                  onClick={closeCheckout}
                  className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Stepper Progress */}
              {step !== 'confirmed' && (
                <div className="px-6 py-3 bg-[#631726]/60 border-b border-[#D4AF37]/25 flex items-center justify-between text-xs font-sans-luxury">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        step === 'details' ? 'bg-[#D4AF37] text-[#2D080E]' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      1
                    </span>
                    <span className={step === 'details' ? 'font-bold text-[#FFF3B0]' : 'text-[#F4E8C1]/75'}>
                      Customer & Delivery Details
                    </span>
                  </div>

                  <div className="w-12 h-[1px] bg-[#D4AF37]/40" />

                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        step === 'payment' ? 'bg-[#D4AF37] text-[#2D080E]' : 'bg-[#2D080E] text-[#F4E8C1]/60'
                      }`}
                    >
                      2
                    </span>
                    <span className={step === 'payment' ? 'font-bold text-[#FFF3B0]' : 'text-[#F4E8C1]/75'}>
                      Payment Mode
                    </span>
                  </div>
                </div>
              )}

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 sm:p-8 flex-1">
                {/* STEP 1: CUSTOMER & ADDRESS DETAILS */}
                {step === 'details' && (
                  <form onSubmit={handleDetailsSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="font-serif-luxury text-lg text-[#FFF3B0] border-b border-[#D4AF37]/25 pb-2">
                        Recipient & Delivery Details
                      </h3>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            First Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerInfo.firstName}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, firstName: e.target.value })}
                            placeholder="Ananya"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerInfo.lastName}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, lastName: e.target.value })}
                            placeholder="Deshmukh"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={customerInfo.email}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                            placeholder="ananya@luxury.com"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            WhatsApp / Phone *
                          </label>
                          <input
                            type="tel"
                            required
                            value={customerInfo.phone}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                            placeholder="+91 9005313005"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerInfo.street}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, street: e.target.value })}
                          placeholder="House / Flat No., Wing, Building, Road"
                          className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            City *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerInfo.city}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                            placeholder="Pune"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            State *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerInfo.state}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, state: e.target.value })}
                            placeholder="Maharashtra"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                            PIN Code *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerInfo.pincode}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, pincode: e.target.value })}
                            placeholder="411001"
                            className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E] border border-[#D4AF37]/40 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full btn-royal-gold py-3.5 rounded-full text-xs font-bold tracking-[0.2em] shadow-gold-glow flex items-center justify-center space-x-2 mt-4"
                      >
                        <span>CONTINUE TO PAYMENT METHOD</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Order Summary Column */}
                    <div className="lg:col-span-5 p-6 rounded-2xl glass-scarlet border border-[#D4AF37]/35 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif-luxury text-base text-[#FFF3B0] border-b border-[#D4AF37]/25 pb-2 mb-4 font-semibold">
                          Order Pieces ({totalItems})
                        </h4>
                        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                          {cartItems.map((it) => (
                            <div key={`${it.product.id}-${it.selectedMetal}`} className="flex space-x-3 text-xs">
                              <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[#2D080E] flex-shrink-0 border border-[#D4AF37]/30">
                                <Image src={it.product.image} alt={it.product.name} fill className="object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h5 className="font-serif-luxury text-sm text-[#F4E8C1] truncate font-medium">
                                  {it.product.name}
                                </h5>
                                <p className="text-[10px] text-[#FFF3B0]">
                                  {it.selectedMetal} • Qty: {it.quantity}
                                </p>
                                <span className="font-serif-luxury text-xs text-[#F4E8C1] font-semibold">
                                  {formatPrice(it.product.price * it.quantity)}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#D4AF37]/25 space-y-1.5 text-xs text-[#F4E8C1]/80 mt-4">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span className="font-medium text-[#F4E8C1]">{formatPrice(subtotal)}</span>
                        </div>
                        {discountAmount > 0 && (
                          <div className="flex justify-between text-[#FFF3B0] font-bold">
                            <span>Privilege Courtesy:</span>
                            <span>-{formatPrice(discountAmount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Armored Insurance:</span>
                          <span className="text-[#FFF3B0] font-bold">COMPLIMENTARY</span>
                        </div>
                        <div className="flex justify-between text-base font-serif-luxury font-semibold text-[#F4E8C1] pt-2 border-t border-[#D4AF37]/25">
                          <span>Total Payable:</span>
                          <span className="text-[#FFF3B0] text-lg font-bold">{formatPrice(grandTotal)}</span>
                        </div>
                      </div>
                    </div>
                  </form>
                )}

                {/* STEP 2: PAYMENT METHOD */}
                {step === 'payment' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                    <div className="lg:col-span-7 space-y-5">
                      <div>
                        <button
                          onClick={() => setStep('details')}
                          className="text-xs text-[#FFF3B0] hover:underline mb-2 block font-medium"
                        >
                          ← Back to Delivery Address
                        </button>
                        <h3 className="font-serif-luxury text-xl text-[#F4E8C1] uppercase font-light">
                          Select Payment Mode
                        </h3>
                        <p className="text-xs text-[#F4E8C1]/75">
                          Encrypted 256-bit SSL secured checkout with direct WhatsApp concierge receipt.
                        </p>
                      </div>

                      <div className="space-y-3">
                        {[
                          {
                            id: 'whatsapp_order',
                            name: 'Direct WhatsApp Order & Verification (+91 9005313005)',
                            icon: MessageCircle,
                            desc: 'Instant order confirmation with Meghana on WhatsApp',
                          },
                          {
                            id: 'upi',
                            name: 'UPI / Instant QR Code (GPay, PhonePe, Paytm)',
                            icon: QrCode,
                            desc: 'Instant verification via standard UPI QR scanner',
                          },
                          {
                            id: 'card',
                            name: 'Credit / Debit Card (Visa, Mastercard, Amex, RuPay)',
                            icon: CreditCard,
                            desc: 'Encrypted tokenized card payment with 3D Secure OTP',
                          },
                          {
                            id: 'cod',
                            name: 'Armored Concierge Cash on Delivery',
                            icon: Truck,
                            desc: 'Pay at your doorstep after inspecting tamper-proof seal',
                          },
                        ].map((opt) => {
                          const Icon = opt.icon;
                          const isSelected = customerInfo.paymentMethod === opt.id;
                          return (
                            <div
                              key={opt.id}
                              onClick={() => setCustomerInfo({ ...customerInfo, paymentMethod: opt.id as any })}
                              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3.5 ${
                                isSelected
                                  ? 'border-[#D4AF37] bg-[#631726] shadow-gold-glow'
                                  : 'border-[#D4AF37]/30 bg-[#2D080E]/70 hover:border-[#D4AF37]/60'
                              }`}
                            >
                              <div
                                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                                  isSelected ? 'border-[#D4AF37] bg-[#D4AF37] text-[#2D080E]' : 'border-[#D4AF37]/40'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </div>
                              <div className="p-2 rounded-xl bg-[#2D080E] text-[#FFF3B0] border border-[#D4AF37]/30">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-serif-luxury text-sm font-semibold text-[#F4E8C1]">
                                  {opt.name}
                                </h4>
                                <p className="text-[11px] text-[#F4E8C1]/75">{opt.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="p-4 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/30 text-xs text-[#F4E8C1]/85 flex items-start space-x-2.5">
                        <Lock className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          <strong>PJ Jewels Assurance:</strong> 100% BIS 916 gold hallmarking, certificate of authenticity, and tamper-proof velvet keepsake box.
                        </p>
                      </div>

                      <button
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                        className="w-full btn-royal-gold py-4 rounded-full text-xs font-bold tracking-[0.2em] shadow-gold-glow flex items-center justify-center space-x-2"
                      >
                        {isProcessing ? (
                          <span>SECURING HEIRLOOM ORDER...</span>
                        ) : (
                          <>
                            <span>CONFIRM & PLACE ORDER ({formatPrice(grandTotal)})</span>
                            <Check className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                    <div className="lg:col-span-5 p-6 rounded-2xl glass-scarlet border border-[#D4AF37]/35 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif-luxury text-base text-[#FFF3B0] border-b border-[#D4AF37]/25 pb-2 mb-3 font-semibold">
                          Destination Address
                        </h4>
                        <p className="text-xs text-[#F4E8C1]/85 leading-relaxed mb-4">
                          <strong>{customerInfo.firstName} {customerInfo.lastName}</strong><br />
                          {customerInfo.street}, {customerInfo.city} — {customerInfo.pincode}<br />
                          📞 {customerInfo.phone}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#D4AF37]/25 space-y-2 text-xs text-[#F4E8C1]/80">
                        <div className="flex justify-between">
                          <span>Total Pieces:</span>
                          <span className="font-medium text-[#F4E8C1]">{totalItems}</span>
                        </div>
                        <div className="flex justify-between text-base font-serif-luxury font-semibold text-[#F4E8C1] pt-2 border-t border-[#D4AF37]/25">
                          <span>Grand Total:</span>
                          <span className="text-[#FFF3B0] text-lg font-bold">{formatPrice(grandTotal)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: ORDER CONFIRMED */}
                {step === 'confirmed' && completedOrder && (
                  <div className="text-center py-6 max-w-xl mx-auto space-y-6">
                    <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] mx-auto flex items-center justify-center text-[#FFF3B0] shadow-gold-glow">
                      <Check className="w-8 h-8 text-[#FFF3B0]" />
                    </div>

                    <div>
                      <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-bold text-[#FFF3B0] block mb-1">
                        HEIRLOOM RESERVED • BIS 916 ASSAYED
                      </span>
                      <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#F4E8C1] uppercase font-light">
                        Order Placed Successfully!
                      </h3>
                      <p className="font-serif-luxury italic text-sm text-[#FFF3B0] mt-1">
                        Order ID: <strong className="text-[#F4E8C1] font-semibold">{completedOrder.orderId}</strong>
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl glass-scarlet border border-[#D4AF37]/45 shadow-sm text-left text-xs text-[#F4E8C1]/85 space-y-4">
                      {/* Official Extracted Thank You Card Graphic */}
                      <div className="relative w-full h-28 sm:h-36 rounded-xl overflow-hidden border border-[#D4AF37]/40 bg-[#2D080E] mb-3">
                        <Image
                          src="/assets/pj/thankyou-card.png"
                          alt="PJ Jewels Official Thank You Card"
                          fill
                          className="object-contain p-2"
                        />
                      </div>

                      <div className="flex justify-between items-center border-b border-[#D4AF37]/25 pb-3">
                        <div>
                          <span className="font-serif-luxury text-base font-semibold text-[#F4E8C1] block">
                            PJ JEWELS BY MEGHANA (पारिजात)
                          </span>
                          <span className="text-[10px] text-[#FFF3B0]">
                            Date: {completedOrder.date}
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-500 text-emerald-200 text-[10px] font-bold uppercase">
                          Authorized
                        </span>
                      </div>

                      <div>
                        <strong className="text-[#FFF3B0] block mb-1">Delivering To:</strong>
                        <p>
                          {completedOrder.customer.firstName} {completedOrder.customer.lastName} ({completedOrder.customer.phone})<br />
                          {completedOrder.customer.street}, {completedOrder.customer.city} - {completedOrder.customer.pincode}
                        </p>
                      </div>

                      <div>
                        <strong className="text-[#FFF3B0] block mb-1">Transit Details:</strong>
                        <p className="text-[#FFF3B0] font-medium">
                          🛡️ {completedOrder.estimatedDelivery}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#D4AF37]/25 flex justify-between font-serif-luxury text-base font-semibold text-[#F4E8C1]">
                        <span>Total Amount:</span>
                        <span className="text-[#FFF3B0] text-lg font-bold">{formatPrice(completedOrder.total)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          const waText = encodeURIComponent(
                            `👑 *ORDER STATUS INQUIRY — ${completedOrder.orderId}*\n` +
                            `Customer: ${completedOrder.customer.firstName} ${completedOrder.customer.lastName}\n` +
                            `Total: ₹${completedOrder.total.toLocaleString('en-IN')}`
                          );
                          window.open(`https://wa.me/919005313005?text=${waText}`, '_blank');
                        }}
                        className="px-6 py-3 rounded-full border border-[#25D366]/60 text-[#25D366] bg-[#25D366]/15 hover:bg-[#25D366]/25 text-xs font-bold uppercase tracking-wider flex items-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>TRACK ON WHATSAPP (+91 9005313005)</span>
                      </button>

                      <button
                        onClick={() => window.print()}
                        className="btn-royal-outline px-6 py-3 rounded-full text-xs font-semibold tracking-wider flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>PRINT RECEIPT</span>
                      </button>

                      <button
                        onClick={closeCheckout}
                        className="btn-royal-gold px-8 py-3 rounded-full text-xs font-bold tracking-wider"
                      >
                        CONTINUE SHOPPING
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
