'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Pause, SkipForward, ArrowRight, ShieldCheck, Gem } from 'lucide-react';

interface CinematicIntroProps {
  onEnterStore: () => void;
  onExploreTraditional?: () => void;
}

interface JewellerySetItem {
  id: string;
  number: string;
  slogan: string;
  tagline: string;
  title: string;
  craftsmanship: string;
  gemstones: string;
  image: string;
  accentGlow: string;
}

const CINEMATIC_SETS: JewellerySetItem[] = [
  {
    id: 'set-01',
    number: '01',
    slogan: 'परंपरा आमची, विश्वास तुमचा',
    tagline: 'TRADITIONAL MAHARASHTRIAN HERITAGE',
    title: 'Grand Kolhapuri Saaj & Royal Thushi Composition',
    craftsmanship: '21 Sacred Emblem Leaves • Hand-Woven Solid Gold Thushi & Pearl Nath',
    gemstones: 'Natural Seed Pearls, Cabochon Burmese Rubies & Zambian Emerald Beads',
    image: '/assets/pj/card-1.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.35) 0%, rgba(45, 8, 14, 0.95) 75%)',
  },
  {
    id: 'set-02',
    number: '02',
    slogan: 'हर सुंदरता, एक खास एहसास',
    tagline: 'SACRED TEMPLE GRAVURE',
    title: '22K Antique Temple Goddess Lakshmi Haar & Bell Jhumkas',
    craftsmanship: 'Deep Nakshi Repoussé Relief • Seated Goddess of Wealth & Dancing Peacocks',
    gemstones: 'Natural Uncut Kempu Rubies & Antique Matte 22K Gold Beads',
    image: '/assets/pj/card-6.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(224, 159, 62, 0.35) 0%, rgba(45, 8, 14, 0.95) 75%)',
  },
  {
    id: 'set-03',
    number: '03',
    slogan: 'साज तुमचा, ओळख तुमची.',
    tagline: 'IMPERIAL KUNDAN JADAU',
    title: 'Dual-Layer Temple Nagas Goddess Haar & Bell Jhumkas',
    craftsmanship: '400-Year-Old Bikaneri Kundan 24K Gold Foil Setting • Reverse Lotus Meenakari',
    gemstones: 'Hand-Cut Syndicate Polki Diamonds & Certified Natural Basra Pearls',
    image: '/assets/pj/card-2.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.4) 0%, rgba(74, 14, 23, 0.95) 75%)',
  },
  {
    id: 'set-04',
    number: '04',
    slogan: 'Elegance in every detail, Beauty in every you.',
    tagline: 'ARTISANAL PASTEL ENAMEL',
    title: 'Square Motif Ruby-Pink Meenakari Collar & Studs',
    craftsmanship: 'Multi-Fire Reverse Enamelling • Chiseled 22K Bezel Goldsmithing',
    gemstones: 'Pigeon-Blood Burmese Rubies & Uncut Rose-Cut Diamonds',
    image: '/assets/pj/card-3.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(216, 164, 191, 0.35) 0%, rgba(59, 27, 50, 0.95) 75%)',
  },
  {
    id: 'set-05',
    number: '05',
    slogan: 'Timeless Beauty. Crafted with Trust.',
    tagline: 'THE GRAND RAJPUTANA',
    title: 'Grand Nagas Mango Mala & Filigree Earring Suite',
    craftsmanship: 'Seven-Tiered Layering • Hand-Carved Gold Link Separators',
    gemstones: '410 Natural Pearls, 28.5 cts Syndicate Polki & Carved Emerald Centerpiece',
    image: '/assets/pj/card-8.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.35) 0%, rgba(45, 8, 14, 0.95) 75%)',
  },
  {
    id: 'set-06',
    number: '06',
    slogan: 'Handpicked with love, just for you.',
    tagline: 'SOUTH INDIAN MASTERWORK',
    title: 'Emerald Blossom Garland & Jhumki Master Suite',
    craftsmanship: '36 Hand-Linked Mango Paisleys • Clustered Fine Rice Pearls',
    gemstones: 'Natural Kemp Rubies, Cabochon Emeralds & 140 Guttapusalu Pearl Clusters',
    image: '/assets/pj/card-15.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(224, 159, 62, 0.35) 0%, rgba(45, 8, 14, 0.95) 75%)',
  },
  {
    id: 'set-07',
    number: '07',
    slogan: 'परंपरा आमची, विश्वास तुमचा — साज तुमचा, ओळख तुमची.',
    tagline: 'CROWN SIGNATURE HEIRLOOM',
    title: 'The Signature "पारिजात PJ Jewels" Royal Sapphire & Ruby Suite',
    craftsmanship: 'Complete Royal Trousseau: Grand Choker, Rani Haar, Chandbalis, Tikka & Kadas',
    gemstones: 'Certified Syndicate Polki, Basra Pearls & Flawless Royal Emerald Drops',
    image: '/assets/pj/card-17.png',
    accentGlow: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.5) 0%, rgba(45, 8, 14, 1) 75%)',
  },
];

const SLIDE_DURATION_MS = 4500;

export default function CinematicIntro({
  onEnterStore,
  onExploreTraditional,
}: CinematicIntroProps) {
  const [currentSetIdx, setCurrentSetIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentSet = CINEMATIC_SETS[currentSetIdx];

  useEffect(() => {
    if (!isPlaying) return;

    const startTime = Date.now();
    setProgress(0);

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / SLIDE_DURATION_MS) * 100);
      setProgress(pct);
    }, 40);

    timerRef.current = setTimeout(() => {
      if (currentSetIdx < CINEMATIC_SETS.length - 1) {
        setCurrentSetIdx((prev) => prev + 1);
      } else {
        // Auto transition into the store after the 7th set completes
        onEnterStore();
      }
    }, SLIDE_DURATION_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentSetIdx, isPlaying, onEnterStore]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#2D080E] text-[#F4E8C1] select-none flex flex-col justify-between">
      {/* Dynamic Ambient Glow Background */}
      <motion.div
        key={`bg-${currentSet.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: currentSet.accentGlow }}
      />

      {/* Top Header Controls Bar */}
      <header className="relative z-30 px-6 sm:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="relative w-10 h-10 rounded-full border border-[#D4AF37]/50 flex items-center justify-center bg-[#631726]/60 backdrop-blur-md shadow-gold-glow overflow-hidden p-1">
            <Image
              src="/assets/pj/logo.png"
              alt="PJ Jewels Logo"
              fill
              className="object-contain p-1"
            />
          </div>
          <div className="text-left">
            <div className="flex items-center space-x-2">
              <span className="font-serif-luxury text-xl sm:text-2xl tracking-[0.22em] uppercase font-light text-[#F4E8C1]">
                PJ JEWELS
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] font-sans-luxury tracking-widest uppercase bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[#FFF3B0]">
                पारिजात
              </span>
            </div>
            <span className="font-serif-luxury italic text-[11px] tracking-[0.26em] text-[#D4AF37] block -mt-1">
              by Meghana
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4">
          <button
            onClick={togglePlay}
            className="p-2.5 rounded-full backdrop-blur-md bg-[#631726]/70 border border-[#D4AF37]/40 text-[#F4E8C1] hover:bg-[#631726] transition-all shadow-md"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onEnterStore}
            className="btn-royal-gold px-5 sm:px-7 py-2.5 rounded-full text-[11px] font-sans-luxury tracking-[0.2em] uppercase font-bold flex items-center space-x-2 shadow-gold-glow"
          >
            <span>SKIP INTRO</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Center Cinematic Stage: 7 Sets Glide, Scale, & Crossfade */}
      <main className="relative z-20 flex-1 flex items-center justify-center px-4 sm:px-10 lg:px-16 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSet.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4 text-left order-2 lg:order-1">
              {/* Slogan Banner */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="space-y-1"
              >
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-scarlet border border-[#D4AF37]/45 text-[#FFF3B0] shadow-sm">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                  <span className="text-[10px] font-sans-luxury tracking-[0.26em] uppercase font-bold">
                    SET {currentSet.number} • {currentSet.tagline}
                  </span>
                </div>
                <h3 className="font-serif-luxury italic text-sm sm:text-base text-[#FFF3B0] tracking-wide pt-1">
                  &ldquo;{currentSet.slogan}&rdquo;
                </h3>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase leading-[1.12]"
              >
                {currentSet.title}
              </motion.h2>

              {/* Craftsmanship & Gemstone Notes */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="space-y-2 pt-2 border-t border-[#D4AF37]/30"
              >
                <p className="font-sans-luxury text-xs text-[#F4E8C1]/90 tracking-wide leading-relaxed">
                  <strong className="text-[#FFF3B0]">Artisanal Goldsmithing:</strong> {currentSet.craftsmanship}
                </p>
                <p className="font-serif-luxury italic text-xs sm:text-sm text-[#FFF3B0]/85">
                  <strong className="font-sans-luxury not-italic text-[#F4E8C1]">Gemstones:</strong> {currentSet.gemstones}
                </p>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="pt-2 flex flex-wrap gap-3"
              >
                <button
                  onClick={onEnterStore}
                  className="btn-royal-gold px-6 py-3 rounded-full text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-2 shadow-gold-glow"
                >
                  <span>SHOP THIS COLLECTION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Right High-Res Image Stage with Smooth Scale & Light Sweep */}
            <div className="lg:col-span-7 relative flex items-center justify-center order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1.0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 4.5, ease: 'easeOut' }}
                className="relative w-full max-w-lg lg:max-w-xl aspect-[3/4] sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]/50 bg-[#2D080E]"
              >
                <Image
                  src={currentSet.image}
                  alt={currentSet.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />

                {/* Sparkling Light Sweep Overlay */}
                <motion.div
                  initial={{ opacity: 0.7, x: '-100%' }}
                  animate={{ opacity: 0, x: '200%' }}
                  transition={{ duration: 3.5, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-12 pointer-events-none"
                />

                {/* Hallmark Trust Badge */}
                <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
                  <span className="px-3.5 py-1.5 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#2D080E]/90 backdrop-blur-md text-[#FFF3B0] border border-[#D4AF37]/45 shadow-sm flex items-center space-x-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>BIS 916 • CERTIFIED HEIRLOOM</span>
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Timeline Controls */}
      <footer className="relative z-30 px-6 sm:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D4AF37]/20 bg-[#2D080E]/80 backdrop-blur-md">
        <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {CINEMATIC_SETS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSetIdx(idx)}
              className="group flex flex-col items-center space-y-1 transition-all"
            >
              <div
                className={`h-[3px] rounded-full transition-all duration-300 ${
                  currentSetIdx === idx
                    ? 'w-10 sm:w-12 bg-[#D4AF37] shadow-gold-glow'
                    : currentSetIdx > idx
                    ? 'w-6 bg-[#D4AF37]/60'
                    : 'w-4 bg-[#D4AF37]/25 group-hover:w-6'
                }`}
              />
              <span
                className={`text-[9px] font-sans-luxury tracking-widest uppercase transition-colors ${
                  currentSetIdx === idx
                    ? 'text-[#FFF3B0] font-bold'
                    : 'text-[#F4E8C1]/50 group-hover:text-[#F4E8C1]'
                }`}
              >
                {s.number}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-32 h-[3px] bg-[#631726] rounded-full overflow-hidden relative border border-[#D4AF37]/30">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFF3B0] transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-sans-luxury tracking-widest text-[#FFF3B0] font-semibold">
            {currentSetIdx + 1} of {CINEMATIC_SETS.length}
          </span>
        </div>
      </footer>
    </div>
  );
}
