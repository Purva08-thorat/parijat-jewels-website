'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Hammer, Gem, Award, Heart, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  const values = [
    {
      title: 'Four Centuries of Jadau Heritage',
      desc: 'Preserving intricate 24K Mughal gold foil-setting (Kundan) and reverse Lotus Meenakari enamelling from master karigars.',
      icon: Hammer,
    },
    {
      icon: ShieldCheck,
      title: '100% BIS 916 Laser Hallmarked',
      desc: 'Guaranteed government-certified gold purity with third-party assay cards on every bespoke creation.',
    },
    {
      icon: Gem,
      title: 'Ethically Sourced Natural Gemstones',
      desc: 'Unheated Burmese rubies, certified Syndicate Polki uncut diamonds, natural Basra pearls, and Zambian emeralds.',
    },
    {
      icon: Heart,
      title: 'Lightweight & Comfortable Curation',
      desc: 'Masterfully balanced necklace ergonomics curated by Meghana to ensure all-day comfort without sacrificing grandeur.',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-scarlet border border-[#D4AF37]/50 text-[#FFF3B0]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
                THE ATELIER LEGACY & BRAND PHILOSOPHY
              </span>
            </div>

            <div className="space-y-1">
              <span className="font-serif-luxury italic text-xl sm:text-2xl text-[#FFF3B0] tracking-wide block">
                &ldquo;साज तुमचा, ओळख तुमची.&rdquo;
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#F4E8C1] tracking-tight uppercase leading-[1.12]">
                Traditional at Heart. <span className="gold-shimmer-text font-normal">Crafted with Trust.</span>
              </h2>
            </div>

            <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/85 leading-relaxed">
              Founded by Meghana, <strong>PJ JEWELS (पारिजात PJ Jewels)</strong> was born from a singular passion: to unite timeless Maharashtrian, Rajasthani, and South Indian bridal jewellery traditions with modern wearable luxury.
            </p>

            <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 leading-relaxed">
              From our signature 21-motif Kolhapuri Saaj and sacred Lakshmi temple necklaces to majestic uncut Polki choker suites, each creation is crafted to celebrate your individuality. We handpick every gemstone with love, ensuring hallmarked purity, lightweight comfort, and heirloom longevity.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="px-4 py-3 rounded-2xl glass-scarlet border border-[#D4AF37]/35 text-center flex-1 min-w-[100px]">
                <span className="font-serif-luxury text-2xl font-bold text-[#FFF3B0] block">100%</span>
                <span className="text-[9px] font-sans-luxury uppercase text-[#F4E8C1]/75 tracking-wider font-semibold">BIS Hallmarked</span>
              </div>
              <div className="px-4 py-3 rounded-2xl glass-scarlet border border-[#D4AF37]/35 text-center flex-1 min-w-[100px]">
                <span className="font-serif-luxury text-2xl font-bold text-[#FFF3B0] block">400+</span>
                <span className="text-[9px] font-sans-luxury uppercase text-[#F4E8C1]/75 tracking-wider font-semibold">Artisanal Hours</span>
              </div>
              <div className="px-4 py-3 rounded-2xl glass-scarlet border border-[#D4AF37]/35 text-center flex-1 min-w-[100px]">
                <span className="font-serif-luxury text-2xl font-bold text-[#FFF3B0] block">3,500+</span>
                <span className="text-[9px] font-sans-luxury uppercase text-[#F4E8C1]/75 tracking-wider font-semibold">Delighted Brides</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-scarlet border-2 border-[#D4AF37]/50 shadow-2xl group">
              <Image
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
                alt="PJ Jewels Goldsmithing Craft"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E] via-transparent to-black/20 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 text-left text-white z-10">
                <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase text-[#FFF3B0] block font-semibold">
                  HANDCRAFTED HEIRLOOM ATELIER
                </span>
                <h4 className="font-serif-luxury text-xl font-light text-[#F4E8C1]">
                  The Art of 24K Gold Foil Kundan & Temple Repoussé
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Brand Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-3xl glass-scarlet border border-[#D4AF37]/35 shadow-md text-left flex flex-col justify-between hover:border-[#D4AF37] hover:shadow-gold-glow transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center text-[#FFF3B0] mb-4 flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif-luxury text-base font-semibold text-[#F4E8C1] uppercase tracking-wide">
                    {v.title}
                  </h4>
                  <p className="font-sans-luxury text-xs text-[#F4E8C1]/75 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
