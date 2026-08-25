'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ArrowDown, ShieldCheck, Gem } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const scrollToScrollExperience = () => {
    const el = document.getElementById('scroll-experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FAF6F4]">
      {/* Romantic Ambient Atmosphere Glows */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F2D7DC 0%, #D49AAA 50%, rgba(250,246,244,0) 80%)' }}
      />
      <div 
        className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #A8788E 0%, #6B4A5E 50%, rgba(250,246,244,0) 80%)' }}
      />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto relative z-10">
        
        {/* Left Column: Brand Typography & Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Subtle Royal Emblem / Tag */}
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-sans-luxury text-[11px] tracking-[0.2em] uppercase font-medium text-[#6B4A5E]">
              Haute Joaillerie & Royal Heirlooms
            </span>
          </div>

          {/* Main Brand Title & Tagline */}
          <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#3E2A3A] tracking-tight leading-[1.08] mb-4">
            Jewellery That Tells <br />
            <span className="italic font-normal font-serif-luxury text-[#6B4A5E] decoration-[#D49AAA]/40 underline underline-offset-8">
              Your Story.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="font-sans-luxury text-sm sm:text-base text-[#6B4A5E] font-normal leading-relaxed max-w-lg mb-8 tracking-wide">
            Timeless elegance, thoughtfully crafted for life&apos;s most beautiful moments. Where 400-year-old Indian Jadau craftsmanship meets modern romantic minimalism.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto mb-10">
            <button
              onClick={onExploreClick}
              className="btn-luxury btn-luxury-primary px-8 py-4 rounded-full text-xs font-semibold tracking-[0.2em] shadow-lg flex items-center justify-center space-x-2"
            >
              <span>EXPLORE COLLECTION</span>
            </button>
            <a
              href="#story"
              className="btn-luxury btn-luxury-outline px-8 py-4 rounded-full text-xs font-medium tracking-[0.2em] flex items-center justify-center space-x-2"
            >
              <span>OUR STORY</span>
            </a>
          </div>

          {/* Trust & Craft Highlights */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#D49AAA]/25 w-full max-w-lg">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span className="font-sans-luxury text-[11px] tracking-wider text-[#6B4A5E] font-medium">
                BIS 916 Hallmarked
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Gem className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span className="font-sans-luxury text-[11px] tracking-wider text-[#6B4A5E] font-medium">
                GIA & SGL Certified
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span className="font-sans-luxury text-[11px] tracking-wider text-[#6B4A5E] font-medium">
                Jaipur Atelier
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Immersive Jewellery Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          {/* Main Visual Frame */}
          <div className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#D49AAA]/30 bg-[#F2D7DC]/20">
            <Image
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"
              alt="Parijat Jewels Bridal Choker and Royal Polki Necklace"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center transform hover:scale-105 transition-transform duration-1000"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating Glassmorphic Jewelry Card (Earrings preview) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#FAF6F4]/85 backdrop-blur-md border border-[#D49AAA]/30 shadow-xl flex items-center justify-between"
            >
              <div className="flex items-center space-x-3.5">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#D49AAA]/40 flex-shrink-0 bg-[#F2D7DC]">
                  <Image
                    src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=200&q=80"
                    alt="Vrinda Polki Chandbali"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#A8788E] block">
                    THE BRIDAL MASTERPIECE
                  </span>
                  <h4 className="font-serif-luxury text-base font-medium text-[#3E2A3A] truncate">
                    The Padmavati Polki Choker Set
                  </h4>
                </div>
              </div>
              <div className="text-right">
                <span className="font-serif-luxury text-sm text-[#3E2A3A] font-semibold block">
                  ₹4,85,000
                </span>
                <span className="text-[10px] text-[#A8788E] block">
                  22K Solid Gold
                </span>
              </div>
            </motion.div>
          </div>

          {/* Floating Secondary Mini Image (Rani Haar Accent) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden sm:block absolute -top-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-2 border-[#FAF6F4] bg-[#FAF6F4]"
          >
            <Image
              src="https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=400&q=80"
              alt="Noor Jahan Basra Pearl Haar"
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Subtle Animated "SCROLL TO DISCOVER ↓" */}
      <div className="w-full flex flex-col items-center justify-center pt-8 relative z-10">
        <button
          onClick={scrollToScrollExperience}
          className="group flex flex-col items-center space-y-2 text-[#A8788E] hover:text-[#3E2A3A] transition-colors"
          aria-label="Scroll to discover jewellery animation"
        >
          <span className="font-sans-luxury text-[11px] tracking-[0.25em] uppercase font-medium">
            SCROLL TO DISCOVER
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-full border border-[#D49AAA]/50 flex items-center justify-center bg-[#FAF6F4]/80 shadow-sm"
          >
            <ArrowDown className="w-4 h-4 text-[#6B4A5E]" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
