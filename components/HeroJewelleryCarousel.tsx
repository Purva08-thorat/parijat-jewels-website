'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Palette,
  Eye,
} from 'lucide-react';

interface HeroJewelleryCarouselProps {
  onExploreClick: () => void;
  onOpenPaletteStudio: () => void;
  onOpenOrderModal: () => void;
}

interface HeroSetSlide {
  id: string;
  number: string;
  tagline: string;
  title: string;
  craftsmanship: string;
  gemstones: string;
  karatBadge: string;
  image: string;
  subImages: string[];
}

const HERO_SLIDES: HeroSetSlide[] = [
  {
    id: 'hero-01',
    number: '01',
    tagline: 'SACRED JADAU CRAFT',
    title: 'The Royal Jadau & Uncut Polki Choker Set',
    craftsmanship: '22K Solid Gold • 180 Hours Hand-Jadau Goldsmithing',
    gemstones: 'Syndicate Polki Diamonds & Colombian Emerald Droplets',
    karatBadge: '22K Solid Gold (916 BIS)',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-02',
    number: '02',
    tagline: 'TEMPLE NAKSHI HERITAGE',
    title: '22K Antique Temple Nagas Bridal Haar',
    craftsmanship: 'Goddess Lakshmi & Dancing Peacock Repoussé Sculpting',
    gemstones: 'Natural Burmese Kempu Rubies & Antique Matte Gold',
    karatBadge: '22K Antique Temple Gold',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-03',
    number: '03',
    tagline: 'NIZAM HEIRLOOM',
    title: 'Basra Pearl & Ruby Chandelier Necklace Set',
    craftsmanship: 'Seven-Strand Basra Pearl Satlada with Carved Emerald Pendants',
    gemstones: '420 Natural Basra Pearls & Pigeon-Blood Rubies',
    karatBadge: '22K Hallmarked Gold',
    image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-04',
    number: '04',
    tagline: 'ARTISANAL MEENAKARI',
    title: 'Handcrafted Meenakari Bridal Choker Combo',
    craftsmanship: 'Reverse Lotus Champlevé Enamel with 24K Gold Foil Setting',
    gemstones: 'Syndicate Polki, Basra Pearls & Tourmaline Beads',
    karatBadge: '22K BIS 916 Assayed',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-05',
    number: '05',
    tagline: 'MAHARASHTRIAN NOBILITY',
    title: 'Maharashtrian Traditional Saaj & Royal Thushi',
    craftsmanship: '21 Sacred Emblem Leaves & Hand-Knotted Gold Bead Thushi',
    gemstones: 'Natural Basra Seed Pearls, Rubies & Emerald Beads',
    karatBadge: '22K Solid Gold',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-06',
    number: '06',
    tagline: 'RAJPUTANA GRANDEUR',
    title: 'Rajputana Grand Multi-Layered Rani Haar',
    craftsmanship: 'Architectural Stepped Gold Setting with Fluted Gold Links',
    gemstones: 'Syndicate Polki Diamonds & Zambian Emerald Drops',
    karatBadge: '22K BIS 916',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'hero-07',
    number: '07',
    tagline: 'THE SIGNATURE HEIRLOOM',
    title: 'The Signature Parijat Heirloom Bridal Suite',
    craftsmanship: 'Crown Royal Ensemble: Choker, Long Haar, Chandbalis, Tikka & Kadas',
    gemstones: 'Certified Syndicate Polki & Royal Emerald Droplets',
    karatBadge: 'Bespoke Masterpiece Suite',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=90',
    subImages: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
    ],
  },
];

const AUTO_PLAY_INTERVAL_MS = 5200;

export default function HeroJewelleryCarousel({
  onExploreClick,
  onOpenPaletteStudio,
  onOpenOrderModal,
}: HeroJewelleryCarouselProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentSlide = HERO_SLIDES[currentIdx];

  // Auto-play interval and smooth progress bar
  useEffect(() => {
    if (!isPlaying) return;

    const startTime = Date.now();
    setProgress(0);

    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / AUTO_PLAY_INTERVAL_MS) * 100);
      setProgress(pct);
    }, 50);

    autoPlayTimerRef.current = setTimeout(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_PLAY_INTERVAL_MS);

    return () => {
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIdx, isPlaying]);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/pj_jewels_by_meghana/', '_blank');
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen bg-[#FAF6F4] flex flex-col justify-between pt-24 pb-10 px-4 sm:px-6 lg:px-12 overflow-hidden select-none">
      {/* Background Subtle Gradient Blobs */}
      <div
        className="absolute top-10 right-10 w-[600px] h-[600px] rounded-full pointer-events-none opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F2D7DC 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full pointer-events-none opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D49AAA 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Top Tagline & Instagram Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F2D7DC]/70 backdrop-blur-md border border-[#D49AAA]/40 text-[#6B4A5E]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
              PARIJAT JEWELS — ARCHITECTURAL HEIRLOOM ATELIER
            </span>
          </div>

          <button
            onClick={openInstagram}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/80 hover:bg-[#F2D7DC] border border-[#D49AAA]/30 text-[#3E2A3A] transition-colors text-xs font-sans-luxury tracking-wider"
          >
            <Instagram className="w-3.5 h-3.5 text-[#A8788E]" />
            <span className="font-medium">@pj_jewels_by_meghana</span>
          </button>
        </div>

        {/* Main Split Carousel Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Editorial Specs */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-2 text-[10px] font-sans-luxury tracking-[0.28em] uppercase font-bold text-[#A8788E]">
                  <span className="w-6 h-[2px] bg-[#D49AAA]" />
                  <span>
                    SET {currentSlide.number} / 07 — {currentSlide.tagline}
                  </span>
                </div>

                <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-[2.85rem] font-light text-[#3E2A3A] tracking-tight uppercase leading-[1.12]">
                  {currentSlide.title}
                </h1>

                <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] leading-relaxed">
                  Jewellery That Tells Your Story. Traditional elegance, thoughtfully curated for every celebration.
                </p>

                <div className="p-4 rounded-2xl bg-[#F2D7DC]/30 border border-[#D49AAA]/30 space-y-2 text-xs font-sans-luxury">
                  <div className="flex items-center justify-between text-[#3E2A3A]">
                    <span className="text-[#A8788E]">Craftsmanship:</span>
                    <strong className="font-semibold text-right">{currentSlide.craftsmanship}</strong>
                  </div>
                  <div className="flex items-center justify-between text-[#3E2A3A]">
                    <span className="text-[#A8788E]">Gemstones:</span>
                    <span className="font-serif-luxury italic text-right">{currentSlide.gemstones}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#3E2A3A] pt-1 border-t border-[#D49AAA]/20">
                    <span className="text-[#A8788E]">Certification:</span>
                    <span className="font-bold text-[#6B4A5E] flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{currentSlide.karatBadge}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Glowing CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="btn-luxury btn-luxury-primary px-6 py-3.5 rounded-full text-xs font-sans-luxury tracking-[0.2em] uppercase font-semibold flex items-center space-x-2 shadow-lg"
              >
                <span>EXPLORE TRADITIONAL SETS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenPaletteStudio}
                className="px-5 py-3.5 rounded-full bg-white/90 border border-[#D49AAA]/50 text-[#3E2A3A] hover:bg-[#F2D7DC] text-xs font-sans-luxury tracking-[0.16em] uppercase font-semibold flex items-center space-x-2 transition-all shadow-sm"
              >
                <Palette className="w-4 h-4 text-[#A8788E]" />
                <span>PALETTE STUDIO</span>
              </button>

              <button
                onClick={onOpenOrderModal}
                className="px-5 py-3.5 rounded-full border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 text-xs font-sans-luxury tracking-[0.16em] uppercase font-semibold flex items-center space-x-2 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>ORDER ON INSTAGRAM</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Interactive Picture Frame Animation */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center order-1 lg:order-2">
            
            {/* Main Stage Frame */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D49AAA]/50 bg-white group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1.0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center"
                  />
                  
                  {/* Subtle Luxury Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/70 via-transparent to-black/10" />

                  {/* Overlaid Badges */}
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                    <span className="px-3.5 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                      {currentSlide.karatBadge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <span className="text-[10px] font-sans-luxury tracking-widest uppercase text-[#D49AAA] block">
                      SET {currentSlide.number} ARCHIVE
                    </span>
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-light text-[#FAF6F4] truncate">
                      {currentSlide.title}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows on Frame */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-white text-[#3E2A3A] backdrop-blur-md flex items-center justify-center transition-all shadow-md"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/70 hover:bg-white text-[#3E2A3A] backdrop-blur-md flex items-center justify-center transition-all shadow-md"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Preview Row */}
            <div className="flex items-center space-x-3 mt-4 overflow-x-auto max-w-full pb-1 scrollbar-none">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    currentIdx === idx
                      ? 'border-[#3E2A3A] scale-105 shadow-md'
                      : 'border-[#D49AAA]/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={slide.image} alt={slide.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute bottom-1 right-1 text-[8px] font-sans-luxury font-bold text-white bg-black/50 px-1 rounded">
                    {slide.number}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Carousel Controls & Scrub Tracker */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-4 border-t border-[#D49AAA]/25">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPlaying((prev) => !prev)}
              className="p-2 rounded-full border border-[#D49AAA]/40 text-[#3E2A3A] hover:bg-[#F2D7DC] transition-colors"
              aria-label={isPlaying ? 'Pause auto-play' : 'Resume auto-play'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <div className="flex items-center space-x-1.5">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIdx === i ? 'w-8 bg-[#3E2A3A]' : 'w-2 bg-[#D49AAA]/50'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-32 h-[3px] bg-[#D49AAA]/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#6B4A5E] transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-sans-luxury tracking-widest text-[#6B4A5E]">
              {currentIdx + 1} of {HERO_SLIDES.length} Sets
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
