'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight, ShoppingBag, Sun, Moon, Gem, MessageCircle, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { JewelleryProduct } from '@/types';

const LATEST_ARRIVALS: JewelleryProduct[] = [
  {
    id: 'arr-01',
    name: 'Emerald Rhombus Coin Royal Choker',
    category: 'occasional',
    subCategory: 'VIP Limited Edition',
    price: 158000,
    originalPrice: 180000,
    rating: 5.0,
    reviewCount: 33,
    image: '/assets/pj/card-11.png',
    hoverImage: '/assets/pj/jewel-11.png',
    gallery: [
      '/assets/pj/card-11.png',
      '/assets/pj/jewel-11.png',
    ],
    description: 'Contemporary geometric choker featuring alternating rhombus-cut emeralds, Lakshmi coins, and matching rhombus studs on a plum-velvet stage.',
    story: 'Curated by Meghana for the modern connoisseur who honors timeless tradition with fresh geometric lines.',
    karat: '22K Yellow Gold',
    gemstone: 'Hydro Emeralds & Lakshmi Coins (38 cts)',
    weight: '47.2 grams',
    badge: 'VIP Limited Edition',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold'],
    details: {
      craftsmanship: 'Precision prong setting with micro-mesh chain back.',
      gemstoneSpecs: 'Vivid green geometric cut emeralds.',
      hallmark: 'BIS 916 laser hallmarked.',
      shipping: 'Armored secured delivery in velvet chest.'
    }
  },
  {
    id: 'arr-02',
    name: 'Ruby-Emerald Dual Harmony Kasu Haar',
    category: 'party-wear',
    subCategory: 'VIP Limited Edition',
    price: 162000,
    originalPrice: 188000,
    rating: 4.9,
    reviewCount: 28,
    image: '/assets/pj/card-12.png',
    hoverImage: '/assets/pj/jewel-12.png',
    gallery: [
      '/assets/pj/card-12.png',
      '/assets/pj/jewel-12.png',
    ],
    description: 'Striking harmony of alternate ruby and emerald rhombus gemstones interlaced with antique gold coins and delicate dangling earrings.',
    story: 'A vibrant symphony of Navratna colors designed to elevate festive celebrations.',
    karat: '22K Gold Dipped Silver & Gold',
    gemstone: 'Natural Emeralds & Pigeon Blood Rubies',
    weight: '49.0 grams',
    badge: 'Dual Gem Harmony',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold', 'Antique Gold'],
    details: {
      craftsmanship: 'Seamless link flexibility for all neckline profiles.',
      gemstoneSpecs: 'Natural certified gemstones.',
      hallmark: 'BIS 916 assayed.',
      shipping: 'Armored transit in signature PJ Jewels box.'
    }
  },
  {
    id: 'arr-03',
    name: 'Crimson Ruby Rhombus Kasu Necklace',
    category: 'party-wear',
    subCategory: 'VIP Limited Edition',
    price: 154000,
    originalPrice: 175000,
    rating: 4.9,
    reviewCount: 30,
    image: '/assets/pj/card-13.png',
    hoverImage: '/assets/pj/jewel-13.png',
    gallery: [
      '/assets/pj/card-13.png',
      '/assets/pj/jewel-13.png',
    ],
    description: 'Rich crimson rhombus-cut rubies framed by intricate temple kasu gold coins, offering unforgettable bridal majesty.',
    story: 'Handcrafted with deep reverence for age-old Indian wedding rituals.',
    karat: '22K Yellow Gold',
    gemstone: 'Faceted Crimson Rubies (32 cts)',
    weight: '46.8 grams',
    badge: 'Bridal Favorite',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold'],
    details: {
      craftsmanship: 'Hand-soldered gold bezel cups with polished coin drops.',
      gemstoneSpecs: 'Certified natural ruby gems.',
      hallmark: '100% Hallmarked.',
      shipping: 'Insured luxury delivery with velvet presentation case.'
    }
  },
  {
    id: 'arr-04',
    name: 'Royal Sapphire Blue & Ruby Petal Collar',
    category: 'party-wear',
    subCategory: 'VIP Limited Edition',
    price: 182000,
    originalPrice: 215000,
    rating: 5.0,
    reviewCount: 45,
    image: '/assets/pj/card-17.png',
    hoverImage: '/assets/pj/jewel-17.png',
    gallery: [
      '/assets/pj/card-17.png',
      '/assets/pj/jewel-17.png',
    ],
    description: 'Rare royal sapphire-blue teardrop petals offset by crimson ruby beads and 22K gold repoussé bell beads, with matching ear-drops.',
    story: '"Elegance in every detail, beauty in every you." An extraordinary high-jewellery statement piece.',
    karat: '22K BIS 916 Hallmarked',
    gemstone: 'Kashmir Blue Sapphire Drops & Burmese Rubies',
    weight: '54.5 grams',
    badge: 'VIP Exclusive',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold'],
    details: {
      craftsmanship: 'Rare blue teardrop enamel and gemstone combination.',
      gemstoneSpecs: 'Certified natural sapphires and rubies.',
      hallmark: '100% BIS 916 certified.',
      shipping: 'Armored tamper-proof case with certificate of authenticity.'
    }
  }
];

export default function LatestArrivalsSection() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const [lightingMode, setLightingMode] = useState<'evening' | 'daylight'>('evening');
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const offset = direction === 'left' ? -380 : 380;
      sliderRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const openWhatsApp = (prod: JewelleryProduct) => {
    const text = encodeURIComponent(
      `👑 *PJ JEWELS BY MEGHANA — VIP PIECE INQUIRY*\n` +
      `----------------------------------------\n` +
      `*Piece:* ${prod.name}\n` +
      `*Purity:* ${prod.karat}\n` +
      `*Price:* ₹${prod.price.toLocaleString('en-IN')}\n\n` +
      `Requesting private appointment and custom sizing.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  return (
    <section
      id="latest-arrivals"
      className="py-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden bg-[#3B1B32] text-[#F4E8C1] border-y-2 border-[#8E5B77]/50 transition-colors duration-700 scroll-mt-24"
    >
      {/* Background Amethyst & Soft Frost Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[550px] rounded-full opacity-45 blur-[150px] pointer-events-none transition-all duration-700"
        style={{
          background:
            lightingMode === 'evening'
              ? 'radial-gradient(circle, #5C2D4E 0%, #3B1B32 70%)'
              : 'radial-gradient(circle, #8E5B77 0%, #3B1B32 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#5C2D4E]/80 border border-[#D8A4BF]/40 text-[#F4E8C1]">
              <Gem className="w-3.5 h-3.5 text-[#D8A4BF]" />
              <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
                ORCHID AMETHYST & MISTY AMETHYST VAULT
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase">
              VIP Latest Arrivals
            </h2>

            <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/85 max-w-xl leading-relaxed">
              Limited-edition contemporary creations in rare gemstones and 22K gold architecture. Toggle lighting to preview under evening chandelier vs daylight luster.
            </p>
          </div>

          {/* Lighting Mode Toggle & Carousel Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center p-1 rounded-full bg-[#5C2D4E] border border-[#8E5B77]/50 shadow-inner">
              <button
                onClick={() => setLightingMode('evening')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans-luxury flex items-center space-x-1.5 transition-all ${
                  lightingMode === 'evening'
                    ? 'bg-[#3B1B32] text-[#FFF3B0] font-bold shadow-md'
                    : 'text-[#F4E8C1]/70 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#D8A4BF]" />
                <span>Evening Chandelier Glow</span>
              </button>
              <button
                onClick={() => setLightingMode('daylight')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans-luxury flex items-center space-x-1.5 transition-all ${
                  lightingMode === 'daylight'
                    ? 'bg-[#8E5B77] text-white font-bold shadow-md'
                    : 'text-[#F4E8C1]/70 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-[#FFF3B0]" />
                <span>Daylight Luster</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => scrollSlider('left')}
                className="p-3 rounded-full bg-[#5C2D4E] hover:bg-[#8E5B77] border border-[#D8A4BF]/40 text-[#F4E8C1] transition-all shadow-md"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollSlider('right')}
                className="p-3 rounded-full bg-[#5C2D4E] hover:bg-[#8E5B77] border border-[#D8A4BF]/40 text-[#F4E8C1] transition-all shadow-md"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Smooth Slider */}
        <div
          ref={sliderRef}
          className="flex space-x-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
        >
          {LATEST_ARRIVALS.map((item) => (
            <div
              key={item.id}
              className={`w-[300px] sm:w-[360px] flex-shrink-0 snap-start rounded-3xl border-2 transition-all duration-500 flex flex-col justify-between group overflow-hidden ${
                lightingMode === 'evening'
                  ? 'bg-[#5C2D4E]/85 border-[#8E5B77]/50 shadow-amethyst-glow'
                  : 'bg-[#8E5B77]/85 border-[#D8A4BF]/60 shadow-xl'
              }`}
            >
              {/* Photo Stage */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#3B1B32]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="360px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                    lightingMode === 'evening'
                      ? 'bg-gradient-to-t from-[#3B1B32] via-transparent to-black/20 opacity-90'
                      : 'bg-gradient-to-t from-[#5C2D4E] via-transparent to-white/10 opacity-70'
                  }`}
                />

                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#3B1B32]/90 backdrop-blur-md text-[#D8A4BF] border border-[#8E5B77]/60 shadow-sm">
                    {item.badge}
                  </span>
                </div>

                <button
                  onClick={() => toggleWishlist(item)}
                  className={`absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    isWishlisted(item.id)
                      ? 'bg-[#D8A4BF] text-[#3B1B32]'
                      : 'bg-[#3B1B32]/80 text-[#F4E8C1] hover:bg-[#D8A4BF] hover:text-[#3B1B32]'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted(item.id) ? 'fill-current' : ''}`} />
                </button>

                <div className="absolute bottom-3 left-3.5 right-3.5 text-left text-white z-10">
                  <span className="text-[9px] font-sans-luxury tracking-widest uppercase text-[#D8A4BF] block font-semibold">
                    {item.karat}
                  </span>
                  <h3 className="font-serif-luxury text-lg font-light text-[#F4E8C1] truncate">
                    {item.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col justify-between flex-1 space-y-4 text-left">
                <p className="text-xs text-[#F4E8C1]/85 font-sans-luxury line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="p-3 rounded-xl bg-[#3B1B32]/85 border border-[#8E5B77]/40 space-y-1 text-xs text-[#F4E8C1]">
                  <div className="flex justify-between">
                    <span className="text-[#D8A4BF]">Gemstones:</span>
                    <span className="font-serif-luxury italic text-right truncate max-w-[170px]">
                      {item.gemstone}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#D8A4BF]">Gross Weight:</span>
                    <strong>{item.weight}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#8E5B77]/40 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#D8A4BF] block font-bold">
                      VIP Investment
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#F4E8C1]">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => openWhatsApp(item)}
                      className="px-3.5 py-2 rounded-full border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366]/15 text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>

                    <button
                      onClick={() => addToCart(item)}
                      className="btn-royal-gold px-4 py-2 rounded-full text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1 shadow-gold-glow"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>BAG</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
