'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  RotateCw,
  ShoppingBag,
  Heart,
  ChevronLeft,
  ChevronRight,
  Eye,
  ShieldCheck,
  MessageCircle,
  Compass,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { JewelleryProduct } from '@/types';

interface OrbitalShowcaseProps {
  onQuickView?: (product: JewelleryProduct) => void;
}

export default function OrbitalShowcase({ onQuickView }: OrbitalShowcaseProps) {
  const { addToCart, toggleWishlist, wishlistIds, formatPrice } = useCart();

  // Category filter for the orbital turntable
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bridal' | 'occasional' | 'party-wear' | 'casual'>('all');
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotate, setIsAutoRotate] = useState(true);

  const filteredProducts = PRODUCTS.filter((p) =>
    selectedCategory === 'all' ? true : p.category === selectedCategory
  ).slice(0, 6);

  const activeProduct = filteredProducts[activeIndex] || PRODUCTS[0];

  // Auto rotation timer (can be paused on hover/drag)
  useEffect(() => {
    if (!isAutoRotate) return;
    const interval = setInterval(() => {
      rotateToNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoRotate, activeIndex, filteredProducts.length]);

  const rotateToNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProducts.length);
    setRotationAngle((prev) => prev - (360 / filteredProducts.length));
  };

  const rotateToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length);
    setRotationAngle((prev) => prev + (360 / filteredProducts.length));
  };

  const selectIndex = (idx: number) => {
    const diff = idx - activeIndex;
    setActiveIndex(idx);
    setRotationAngle((prev) => prev - diff * (360 / filteredProducts.length));
  };

  const openWhatsAppOrder = (product: JewelleryProduct) => {
    const text = encodeURIComponent(
      `👑 *PJ JEWELS BY MEGHANA — DIRECT ORBITAL ORDER*\n` +
      `----------------------------------------\n` +
      `*Piece:* ${product.name}\n` +
      `*Purity:* ${product.karat}\n` +
      `*Price:* ₹${product.price.toLocaleString('en-IN')}\n` +
      `*Tagline:* "परंपरा आमची, विश्वास तुमचा"\n\n` +
      `Please confirm availability and dispatch for this creation.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  return (
    <section
      id="orbital-showcase"
      className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 overflow-hidden bg-[#2D080E]/95 border-y-2 border-[#D4AF37]/35"
      onMouseEnter={() => setIsAutoRotate(false)}
      onMouseLeave={() => setIsAutoRotate(true)}
    >
      {/* Background Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-scarlet border border-[#D4AF37]/50 text-[#FFF3B0]">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" style={{ animationDuration: '10s' }} />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
              360° CIRCULAR ORBITAL TURNTABLE INTERACTION
            </span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#F4E8C1] tracking-tight uppercase leading-tight">
            The Orbital Heirloom Showcase
          </h2>

          <p className="font-serif-luxury italic text-sm sm:text-base text-[#FFF3B0]">
            &ldquo;परंपरा आमची, विश्वास तुमचा — हर सुंदरता, एक खास एहसास&rdquo;
          </p>

          <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 max-w-2xl mx-auto">
            Experience our 17 certified master collections through continuous circular turntable motion. Select categories or spin the wheel to explore each piece in 360° focal spotlight.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'all', label: 'All Collections (17 Heirlooms)' },
              { id: 'bridal', label: 'Bridal Edit' },
              { id: 'occasional', label: 'Temple & Kasu Mala' },
              { id: 'party-wear', label: 'Party Wear Collars' },
              { id: 'casual', label: 'Everyday Minimal' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as any);
                  setActiveIndex(0);
                  setRotationAngle(0);
                }}
                className={`px-4 py-2 rounded-full text-xs font-sans-luxury tracking-wider uppercase transition-all ${
                  selectedCategory === cat.id
                    ? 'btn-royal-gold font-bold shadow-gold-glow'
                    : 'glass-scarlet border border-[#D4AF37]/35 text-[#F4E8C1]/80 hover:text-[#FFF3B0] hover:border-[#D4AF37]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Circular Turntable & Split Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left / Center Column: Circular Rotating Turntable Ring (FIGMA / YOUTUBE MOTION) */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[460px] sm:min-h-[560px] md:min-h-[620px]">
            
            {/* Outer Circular Orbital Track */}
            <div className="absolute w-[360px] sm:w-[480px] md:w-[560px] h-[360px] sm:h-[480px] md:h-[560px] rounded-full border-2 border-dashed border-[#D4AF37]/35 pointer-events-none animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[300px] sm:w-[400px] md:w-[460px] h-[300px] sm:h-[400px] md:h-[460px] rounded-full border border-[#D4AF37]/20 pointer-events-none" />

            {/* Central Focal Spotlight (Active Piece Display) */}
            <div className="relative z-20 w-44 sm:w-60 md:w-72 aspect-[3/4] rounded-3xl overflow-hidden glass-scarlet border-2 border-[#D4AF37] shadow-gold-glow transition-all duration-700 p-2">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#2D080E]">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  priority
                  className="object-cover object-center transform scale-105 hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E] via-transparent to-transparent opacity-80" />

                {/* Overlaid Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#2D080E]/90 text-[#FFF3B0] border border-[#D4AF37]/50 shadow">
                    SPOTLIGHT #{activeIndex + 1}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] text-[#FFF3B0] uppercase tracking-wider font-bold block">
                    {activeProduct.karat}
                  </span>
                  <h3 className="font-serif-luxury text-sm sm:text-base font-light text-[#F4E8C1] truncate">
                    {activeProduct.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Orbiting Satellite Cards in Circular Ring */}
            <motion.div
              animate={{ rotate: rotationAngle }}
              transition={{ type: 'spring', stiffness: 45, damping: 14 }}
              className="absolute w-[360px] sm:w-[480px] md:w-[560px] h-[360px] sm:h-[480px] md:h-[560px] rounded-full pointer-events-auto"
            >
              {filteredProducts.map((item, idx) => {
                const total = filteredProducts.length;
                const angle = (idx * (360 / total));
                const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 150 : 230;
                const x = radius * Math.cos((angle * Math.PI) / 180);
                const y = radius * Math.sin((angle * Math.PI) / 180);
                const isCurrent = idx === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    onClick={() => selectIndex(idx)}
                    style={{
                      position: 'absolute',
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`cursor-pointer transition-all duration-300 ${
                      isCurrent ? 'scale-115 z-30' : 'scale-90 opacity-70 hover:opacity-100 hover:scale-105 z-10'
                    }`}
                  >
                    <motion.div
                      animate={{ rotate: -rotationAngle }}
                      transition={{ type: 'spring', stiffness: 45, damping: 14 }}
                      className={`relative w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 rounded-2xl overflow-hidden border-2 shadow-lg transition-all ${
                        isCurrent
                          ? 'border-[#D4AF37] shadow-gold-glow bg-[#4A0E17]'
                          : 'border-[#D4AF37]/35 bg-[#2D080E]'
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-[#2D080E]/30" />
                      {isCurrent && (
                        <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-gold-glow" />
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Turntable Nav Arrows */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-4">
              <button
                onClick={rotateToPrev}
                className="p-3 rounded-full bg-[#631726] border border-[#D4AF37]/50 text-[#FFF3B0] hover:bg-[#D4AF37] hover:text-[#2D080E] transition-all shadow-md"
                aria-label="Previous item"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsAutoRotate(!isAutoRotate)}
                className="px-3.5 py-1.5 rounded-full glass-scarlet border border-[#D4AF37]/45 text-[10px] font-sans-luxury tracking-widest uppercase font-bold text-[#FFF3B0] flex items-center space-x-1.5"
              >
                <RotateCw className={`w-3 h-3 ${isAutoRotate ? 'animate-spin' : ''}`} />
                <span>{isAutoRotate ? 'AUTOSPIN ACTIVE' : 'PAUSED'}</span>
              </button>

              <button
                onClick={rotateToNext}
                className="p-3 rounded-full bg-[#631726] border border-[#D4AF37]/50 text-[#FFF3B0] hover:bg-[#D4AF37] hover:text-[#2D080E] transition-all shadow-md"
                aria-label="Next item"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Spotlight Details Panel */}
          <div className="lg:col-span-5 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 sm:p-10 rounded-3xl glass-scarlet border-2 border-[#D4AF37]/45 shadow-scarlet-depth space-y-6"
              >
                {/* Header Tag */}
                <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-4">
                  <div>
                    <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold text-[#FFF3B0] block mb-1">
                      {activeProduct.category} • {activeProduct.subCategory}
                    </span>
                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#F4E8C1] leading-tight">
                      {activeProduct.name}
                    </h3>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#FFF3B0] text-xs font-bold font-sans-luxury uppercase">
                    {activeProduct.karat}
                  </span>
                </div>

                {/* Marathi Brand Slogan & Story */}
                <div className="p-4 rounded-2xl bg-[#2D080E]/75 border border-[#D4AF37]/30 space-y-2">
                  <p className="font-serif-luxury italic text-xs sm:text-sm text-[#FFF3B0]">
                    &ldquo;{activeProduct.story}&rdquo;
                  </p>
                  <p className="font-sans-luxury text-xs text-[#F4E8C1]/80 leading-relaxed">
                    {activeProduct.description}
                  </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs font-sans-luxury text-[#F4E8C1]/85">
                  <div className="p-3 rounded-xl bg-[#2D080E]/60 border border-[#D4AF37]/25">
                    <span className="text-[10px] text-[#FFF3B0] uppercase font-bold block mb-0.5">
                      Gemstone Specs
                    </span>
                    <span>{activeProduct.gemstone}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#2D080E]/60 border border-[#D4AF37]/25">
                    <span className="text-[10px] text-[#FFF3B0] uppercase font-bold block mb-0.5">
                      Gross Weight
                    </span>
                    <span>{activeProduct.weight}</span>
                  </div>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline space-x-3 pt-2 border-t border-[#D4AF37]/25">
                  <span className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FFF3B0]">
                    {formatPrice(activeProduct.price)}
                  </span>
                  {activeProduct.originalPrice && (
                    <span className="text-sm text-[#F4E8C1]/60 line-through">
                      {formatPrice(activeProduct.originalPrice)}
                    </span>
                  )}
                  <span className="text-[10px] text-[#F4E8C1]/70">
                    (100% BIS 916 Hallmarked & Insured Transit)
                  </span>
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-2">
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => addToCart(activeProduct)}
                      className="flex-1 btn-royal-gold py-3.5 rounded-full text-xs font-sans-luxury uppercase tracking-[0.2em] font-bold flex items-center justify-center space-x-2 shadow-gold-glow"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO SHOPPING BAG</span>
                    </button>

                    <button
                      onClick={() => toggleWishlist(activeProduct)}
                      className={`p-3.5 rounded-full border transition-all ${
                        wishlistIds.includes(activeProduct.id)
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#2D080E]'
                          : 'border-[#D4AF37]/45 bg-[#2D080E] text-[#FFF3B0] hover:border-[#D4AF37]'
                      }`}
                      aria-label="Wishlist toggle"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          wishlistIds.includes(activeProduct.id) ? 'fill-current' : ''
                        }`}
                      />
                    </button>

                    {onQuickView && (
                      <button
                        onClick={() => onQuickView(activeProduct)}
                        className="p-3.5 rounded-full border border-[#D4AF37]/45 bg-[#2D080E] text-[#FFF3B0] hover:bg-[#631726] transition-all"
                        aria-label="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => openWhatsAppOrder(activeProduct)}
                    className="w-full py-3 rounded-full border border-[#25D366]/60 text-[#25D366] bg-[#25D366]/15 hover:bg-[#25D366]/25 text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center justify-center space-x-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>INSTANT WHATSAPP ORDER (+91 9005313005)</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
