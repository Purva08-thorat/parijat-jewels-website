'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, MessageCircle, Gem, Calendar, Crown, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface HeroSectionProps {
  onExploreHeritage: () => void;
  onBookAppointment: () => void;
}

interface CenterpieceData {
  title: string;
  categoryTag: string;
  karat: string;
  gemstones: string;
  image: string;
  weight: string;
  includes: string;
  price: number;
}

export default function HeroSection({
  onExploreHeritage,
  onBookAppointment,
}: HeroSectionProps) {
  const { addToCart, formatPrice } = useCart();

  const [activeFocalPiece, setActiveFocalPiece] = useState<CenterpieceData>({
    title: 'The Sovereign Rajputana Kundan & Basra Pearl Bridal Choker Suite',
    categoryTag: 'ROYAL BRIDAL HEIRLOOM',
    karat: '22K Solid Gold • BIS 916 Assayed',
    gemstones: 'Syndicate Polki (28.4 cts), Basra Pearls (52 cts), Colombian Emeralds',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=90',
    weight: '174.5 grams',
    includes: 'Royal Choker Collar + 3.8-inch Chandbalis + Auspicious Maang Tikka',
    price: 540000,
  });

  // 3D Mouse Parallax Tilt for central hero stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), { stiffness: 120, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), { stiffness: 120, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const openWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello PJ Jewels by Meghana! I would like to place an inquiry/order for the Hero Piece: "${activeFocalPiece.title}" (${activeFocalPiece.karat}).`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  // Orbiting Floating Jewellery Elements
  const orbitingPieces = [
    {
      id: 'orb-1',
      title: '22K Temple Nagas Lakshmi Jhumkas',
      categoryTag: 'TEMPLE GOLD',
      karat: '22K Antique Gold',
      gemstones: 'Burmese Kempu Rubies & Gold Drops',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80',
      weight: '44.8 grams',
      includes: 'Pair of 3.2-inch Bell Jhumkas',
      price: 195000,
      position: 'top-[-6%] left-[-4%]',
      delay: 0.1,
    },
    {
      id: 'orb-2',
      title: 'Zambian Emerald & Polki Chandelier',
      categoryTag: 'PARTY WEAR',
      karat: '18K Rose Gold',
      gemstones: 'Zambian Emeralds & Rose-Cut Polki',
      image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=600&q=80',
      weight: '52.0 grams',
      includes: 'Chandelier Drop Set with Ear Chains',
      price: 240000,
      position: 'top-[-4%] right-[-6%]',
      delay: 0.2,
    },
    {
      id: 'orb-3',
      title: 'Royal Kolhapuri Saaj Motif',
      categoryTag: 'MAHARASHTRIAN',
      karat: '22K BIS 916',
      gemstones: 'Natural Seed Pearls & Ruby Cabochons',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      weight: '92.4 grams',
      includes: '21-Emblem Saaj & Brahmani Nath',
      price: 320000,
      position: 'bottom-[-4%] left-[-6%]',
      delay: 0.3,
    },
    {
      id: 'orb-4',
      title: 'Solitaire Polki & Diamond Maang Tikka',
      categoryTag: 'BRIDAL ACCENT',
      karat: '22K Yellow Gold',
      gemstones: 'Syndicate Polki & Basra Pearl Drops',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      weight: '32.6 grams',
      includes: 'Crescent Moon Forehead Ornament',
      price: 145000,
      position: 'bottom-[-6%] right-[-4%]',
      delay: 0.4,
    },
  ];

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-12 flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Top Brand Heritage Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center space-x-2.5 px-4 sm:px-5 py-2 rounded-full glass-scarlet border border-[#D4AF37]/50 shadow-gold-glow">
            <Sparkles className="w-4 h-4 text-[#FFF3B0]" />
            <span className="text-[10px] sm:text-xs font-sans-luxury tracking-[0.26em] uppercase font-bold text-[#F4E8C1]">
              पारिजात PJ JEWELS BY MEGHANA • OFFICIAL ATELIER
            </span>
          </div>
        </motion.div>

        {/* Hero Title with Exact Marathi Brand Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="space-y-1"
          >
            <span className="font-serif-luxury italic text-lg sm:text-2xl text-[#FFF3B0] tracking-widest block">
              &ldquo;परंपरा आमची, विश्वास तुमचा&rdquo;
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#F4E8C1] tracking-tight uppercase leading-[1.08]">
              PJ JEWELS <span className="gold-shimmer-text font-normal">by Meghana</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="font-sans-luxury text-xs sm:text-sm md:text-base text-[#F4E8C1]/85 max-w-2xl mx-auto leading-relaxed"
          >
            साज तुमचा, ओळख तुमची. Handcrafted traditional Indian heirlooms curated for bridehood and grand celebrations with 100% BIS 916 hallmarked trust and lightweight comfort.
          </motion.p>

          {/* Direct CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-3"
          >
            <button
              onClick={onExploreHeritage}
              className="btn-royal-gold px-8 py-4 rounded-full text-xs font-sans-luxury uppercase tracking-[0.2em] flex items-center space-x-2 shadow-gold-glow"
            >
              <span>SHOP TRADITIONAL COLLECTIONS</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={openWhatsAppOrder}
              className="px-7 py-4 rounded-full border border-[#25D366]/60 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] text-xs font-sans-luxury uppercase tracking-[0.18em] font-bold flex items-center space-x-2 transition-all shadow-md backdrop-blur-md"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>DIRECT WHATSAPP ORDER (+91 9005313005)</span>
            </button>
          </motion.div>
        </div>

        {/* 3D Floating Orbital Jewellery Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative max-w-4xl mx-auto mt-2 p-2 sm:p-6 perspective-[1200px]"
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative rounded-3xl glass-scarlet p-4 sm:p-6 shadow-2xl border-2 border-[#D4AF37]/50 transition-shadow duration-500"
          >
            {/* Focal High-Res Masterpiece */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#2D080E]/70 shadow-inner group">
              <Image
                src={activeFocalPiece.image}
                alt={activeFocalPiece.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Radial Lighting Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E] via-transparent to-black/20 pointer-events-none" />

              {/* Overlaid Hallmark Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                <span className="px-3.5 py-1.5 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#2D080E]/90 backdrop-blur-md text-[#FFF3B0] border border-[#D4AF37]/50 shadow-sm flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{activeFocalPiece.karat}</span>
                </span>
              </div>

              {/* Bottom Overlaid Details */}
              <div className="absolute bottom-4 left-4 right-4 text-left text-white z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="max-w-md">
                  <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase text-[#FFF3B0] block font-semibold">
                    {activeFocalPiece.categoryTag} • {activeFocalPiece.weight}
                  </span>
                  <h3 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl font-light text-[#F4E8C1] truncate">
                    {activeFocalPiece.title}
                  </h3>
                  <p className="font-sans-luxury text-xs text-[#FFF3B0]/90 truncate mt-0.5">
                    {activeFocalPiece.gemstones}
                  </p>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={openWhatsAppOrder}
                    className="p-2.5 rounded-full bg-[#25D366] text-white hover:bg-[#25D366]/90 transition-colors shadow-md"
                    title="Order on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 4 Floating Orbiting Jewellery Accents (Clickable to interchange focal piece) */}
            {orbitingPieces.map((orb) => (
              <motion.div
                key={orb.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: orb.delay }}
                className={`absolute ${orb.position} hidden md:flex items-center space-x-2.5 p-2 rounded-2xl glass-scarlet border border-[#FFF3B0]/45 shadow-xl cursor-pointer hover:scale-110 hover:border-[#D4AF37] transition-all z-20`}
                onClick={() =>
                  setActiveFocalPiece({
                    title: orb.title,
                    categoryTag: orb.categoryTag,
                    karat: orb.karat,
                    gemstones: orb.gemstones,
                    image: orb.image,
                    weight: orb.weight,
                    includes: orb.includes,
                    price: orb.price,
                  })
                }
              >
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#D4AF37]/50 bg-[#2D080E] flex-shrink-0">
                  <Image src={orb.image} alt={orb.title} fill className="object-cover" />
                </div>
                <div className="text-left pr-2">
                  <span className="text-[10px] font-serif-luxury text-[#F4E8C1] block font-medium max-w-[110px] truncate">
                    {orb.title}
                  </span>
                  <span className="text-[8px] font-sans-luxury text-[#FFF3B0] block tracking-wider uppercase font-semibold">
                    {orb.karat}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
