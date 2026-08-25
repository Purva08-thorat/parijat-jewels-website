'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag, Heart, ShieldCheck, Move, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { JewelleryProduct } from '@/types';

interface PastelTemplePiece extends JewelleryProduct {
  caratNote: string;
  artisanGuild: string;
  motifs: string;
}

const PASTEL_TEMPLE_SETS: PastelTemplePiece[] = [
  {
    id: 'pt-01',
    name: 'Sacred Lakshmi Coin Kasu Mala',
    category: 'traditional',
    subCategory: 'Temple Jewellery Sets',
    price: 168000,
    originalPrice: 190000,
    rating: 5.0,
    reviewCount: 44,
    image: '/assets/pj/card-6.png',
    hoverImage: '/assets/pj/jewel-6.png',
    gallery: [
      '/assets/pj/card-6.png',
      '/assets/pj/jewel-6.png',
    ],
    description: 'Auspicious dual-row Kasu Mala embossed with Goddess Lakshmi figurines, cabochon ruby center stones, and dainty coin studs.',
    story: 'Carrying the promise "परंपरा आमची, विश्वास तुमचा" — The quintessential heirloom necklace passed down through generations.',
    karat: '22K BIS 916 Hallmarked',
    gemstone: 'Natural Ruby & Emerald Cabochons',
    weight: '56.0 grams',
    badge: 'Temple Sacred',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold', 'Antique Temple Gold'],
    caratNote: '22K 916 BIS Laser Assayed',
    artisanGuild: 'Temple Goldsmiths Guild',
    motifs: 'Goddess Lakshmi & Divine Coins',
    details: {
      craftsmanship: 'Deep hand-chisel Nakshi relief work with antique matte patina finish.',
      gemstoneSpecs: 'Natural untreated rubies and emerald cabochons.',
      hallmark: 'BIS 916 Hallmarked Gold.',
      shipping: 'Armored door-to-door courier delivery.'
    }
  },
  {
    id: 'pt-02',
    name: 'Grand Nagas Mango Mala & Jhumkas',
    category: 'traditional',
    subCategory: 'Temple Jewellery Sets',
    price: 215000,
    originalPrice: 250000,
    rating: 4.9,
    reviewCount: 39,
    image: '/assets/pj/card-8.png',
    hoverImage: '/assets/pj/jewel-8.png',
    gallery: [
      '/assets/pj/card-8.png',
      '/assets/pj/jewel-8.png',
    ],
    description: 'Traditional South-Indian & Maharashtrian Nagas Mango Mala carved with Lakshmi motifs, ruby droplets, and emerald beads.',
    story: '"Elegance in every detail, Beauty in every you." Symbolizes fertility, abundance, and regal grace.',
    karat: '22K Solid Gold',
    gemstone: 'Carved Emerald Beads & Teardrop Rubies',
    weight: '72.6 grams',
    badge: 'Temple Nagas',
    inStock: true,
    metalsAvailable: ['22K Temple Gold', '22K Yellow Gold'],
    caratNote: '22K Solid Gold (916 BIS)',
    artisanGuild: 'Chettinad & Kolhapur Guild',
    motifs: '36 Mango Paisleys & Temple Nakshi',
    details: {
      craftsmanship: 'Deep hand-engraved repoussé nakashi craftsmanship.',
      gemstoneSpecs: 'Authentic ruby and emerald drops.',
      hallmark: 'BIS 916 Certified.',
      shipping: 'Insured delivery in velvet chest.'
    }
  },
  {
    id: 'pt-03',
    name: 'Traditional Maharashtrian Thushi Gold Choker',
    category: 'traditional',
    subCategory: 'Temple Jewellery Sets',
    price: 128000,
    originalPrice: 145000,
    rating: 5.0,
    reviewCount: 65,
    image: '/assets/pj/card-10.png',
    hoverImage: '/assets/pj/jewel-10.png',
    gallery: [
      '/assets/pj/card-10.png',
      '/assets/pj/jewel-10.png',
    ],
    description: 'Classic Maharashtrian Thushi necklace with graduated gold ghughru beads, crescent moon drops, and ruby-emerald florets.',
    story: '"साज तुमचा, ओळख तुमची. Timeless Elegance, Just for You." The essential adornment for traditional Paithani drapes.',
    karat: '22K Temple Gold',
    gemstone: 'Ruby, Emerald & Solid 22K Gold Beads',
    weight: '39.5 grams',
    badge: 'Maharashtra Icon',
    inStock: true,
    metalsAvailable: ['22K Temple Gold', '22K Yellow Gold'],
    caratNote: '22K BIS 916 Certified',
    artisanGuild: 'Master Maharashtrian Goldsmiths',
    motifs: 'Solid Gold Ghughru & Floral Crescent',
    details: {
      craftsmanship: 'Traditional Kolhapur hand-stringing with hand-beaten gold orbs.',
      gemstoneSpecs: 'Natural gemstone cabochons.',
      hallmark: 'BIS 916 Hallmarked.',
      shipping: 'Armored escort transit in velvet casing.'
    }
  }
];

export default function FloatingJewelleryStage() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();

  const openWhatsApp = (piece: PastelTemplePiece) => {
    const text = encodeURIComponent(
      `👑 *PJ JEWELS BY MEGHANA — TEMPLE PIECE INQUIRY*\n` +
      `----------------------------------------\n` +
      `*Piece:* ${piece.name}\n` +
      `*Purity:* ${piece.caratNote}\n` +
      `*Price:* ₹${piece.price.toLocaleString('en-IN')}\n\n` +
      `Requesting details on weight and immediate dispatch.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 bg-[#FFF8DC] text-[#3A2A14] border-y-2 border-[#E09F3E]/40 overflow-hidden">
      {/* Background Amber Radiance */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] rounded-full opacity-40 blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFF3B0 0%, #E09F3E 75%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FFF3B0] border border-[#E09F3E]/50 text-[#3A2A14] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
              MOVABLE TEMPLE JEWELLERY STAGE • PASTEL YELLOW & WARM AMBER
            </span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3A2A14] tracking-tight uppercase leading-tight">
            Sacred Temple Gold Suites
          </h2>

          <p className="font-sans-luxury text-xs sm:text-sm text-[#3A2A14]/85 max-w-2xl mx-auto leading-relaxed">
            Drag or hover these interactive pieces to explore the tactile depth of 22K antique matte gold, sacred Lakshmi repoussé relief, and heirloom Kempu cabochons.
          </p>

          <div className="flex items-center justify-center space-x-2 text-[10px] font-sans-luxury uppercase tracking-widest text-[#E09F3E] font-bold pt-2">
            <Move className="w-3.5 h-3.5" />
            <span>Movable Interactive Cards (Drag to explore)</span>
          </div>
        </div>

        {/* 3 Movable Cards with Drag Physics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PASTEL_TEMPLE_SETS.map((piece) => (
            <motion.div
              key={piece.id}
              drag
              dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
              dragElastic={0.2}
              whileHover={{ scale: 1.03, y: -6 }}
              whileTap={{ cursor: 'grabbing' }}
              className="group cursor-grab rounded-3xl bg-[#FFF3B0]/90 backdrop-blur-md border-2 border-[#E09F3E]/50 p-6 shadow-xl hover:shadow-2xl hover:border-[#E09F3E] transition-all flex flex-col justify-between"
            >
              {/* Photo Area */}
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#FFF8DC] mb-5 border border-[#E09F3E]/30">
                <Image
                  src={piece.image}
                  alt={piece.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2A14]/75 via-transparent to-transparent pointer-events-none" />

                {/* Karat Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#FFF8DC] text-[#3A2A14] border border-[#E09F3E]/45 shadow-sm">
                    {piece.caratNote}
                  </span>
                </div>

                {/* Wishlist */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(piece);
                  }}
                  className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    isWishlisted(piece.id)
                      ? 'bg-[#E09F3E] text-white'
                      : 'bg-white/85 text-[#3A2A14] hover:bg-[#E09F3E] hover:text-white'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted(piece.id) ? 'fill-current' : ''}`} />
                </button>

                {/* Bottom Overlaid Title */}
                <div className="absolute bottom-3 left-3 right-3 text-left text-white z-10">
                  <span className="text-[9px] font-sans-luxury tracking-widest uppercase text-[#FFF3B0] block font-semibold">
                    {piece.artisanGuild}
                  </span>
                  <h3 className="font-serif-luxury text-lg font-medium text-white truncate">
                    {piece.name}
                  </h3>
                </div>
              </div>

              {/* Specs & Description */}
              <div className="space-y-4 text-left">
                <p className="text-xs text-[#3A2A14]/85 font-sans-luxury leading-relaxed line-clamp-2">
                  {piece.description}
                </p>

                <div className="p-3 rounded-xl bg-white/90 border border-[#E09F3E]/35 space-y-1 text-xs text-[#3A2A14]">
                  <div className="flex justify-between">
                    <span className="text-[#3A2A14]/70">Motifs:</span>
                    <strong className="text-right truncate max-w-[170px]">{piece.motifs}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3A2A14]/70">Gross Weight:</span>
                    <strong>{piece.weight}</strong>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="pt-3 border-t border-[#E09F3E]/30 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#E09F3E] font-bold block">
                      Investment
                    </span>
                    <span className="font-serif-luxury text-xl font-bold text-[#3A2A14]">
                      {formatPrice(piece.price)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => openWhatsApp(piece)}
                      className="p-2.5 rounded-full border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366]/15 transition-colors"
                      title="Inquire on WhatsApp (+91 9005313005)"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => addToCart(piece)}
                      className="px-4 py-2.5 rounded-full bg-[#E09F3E] hover:bg-[#3A2A14] text-white text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1.5 transition-all shadow-md"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD TO BAG</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
