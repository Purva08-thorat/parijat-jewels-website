'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { JewelleryCategory } from '@/types';

interface CollectionsProps {
  onSelectCategory: (cat: JewelleryCategory) => void;
}

export default function Collections({ onSelectCategory }: CollectionsProps) {
  const collections = [
    {
      title: 'The Royal Rajputana Polki Archive',
      subtitle: 'Imperial Chokers & Jadau Enamels',
      category: 'bridal' as JewelleryCategory,
      description: 'Echoing the grandeur of Jodhpur and Jaipur palaces. Uncut syndicate polki diamonds embedded in 22K solid gold with reverse Meenakari lotus work.',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
      badge: 'Heritage Archive',
    },
    {
      title: 'The Nizam Basra Pearl & Emerald Vault',
      subtitle: 'Multi-Strand Rani Haar & Chandelier Drops',
      category: 'bridal' as JewelleryCategory,
      description: 'Lustrous natural Basra seed pearls graduated in seven royal tiers, crowned by Colombian emerald drops.',
      image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1000&q=85',
      badge: 'High Jewellery',
    },
    {
      title: 'The Rose Meadow Solitaires',
      subtitle: 'Everyday Minimalist Diamond Poetry',
      category: 'everyday' as JewelleryCategory,
      description: 'Organic petal bezels, fluid tennis bracelets, and diamond pavé bands crafted for effortless modern daily grace.',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
      badge: 'Modern Atelier',
    },
  ];

  return (
    <section id="collections" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F4] to-[#F2D7DC]/20 border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              EDITORIAL CURATION
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-3">
            Signature Anthologies
          </h2>
          <p className="font-sans-luxury text-sm text-[#6B4A5E]">
            Explore our curated seasonal anthologies, where centuries of craft merge seamlessly with modern editorial aesthetics.
          </p>
        </div>

        <div className="space-y-16">
          {collections.map((col, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image Column */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-[#D49AAA]/30 bg-white group cursor-pointer"
                       onClick={() => {
                         onSelectCategory(col.category);
                         const el = document.getElementById('catalog-section');
                         if (el) el.scrollIntoView({ behavior: 'smooth' });
                       }}>
                    <Image
                      src={col.image}
                      alt={col.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/60 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1 rounded-full text-[10px] tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                        {col.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Text Column */}
                <div className={`lg:col-span-5 space-y-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <span className="text-[11px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block">
                    {col.subtitle}
                  </span>
                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#3E2A3A] leading-tight uppercase">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B4A5E] font-sans-luxury leading-relaxed">
                    {col.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        onSelectCategory(col.category);
                        const el = document.getElementById('catalog-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-luxury btn-luxury-outline px-6 py-3 rounded-full text-xs font-semibold tracking-[0.18em] flex items-center space-x-2"
                    >
                      <span>VIEW COLLECTION</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
