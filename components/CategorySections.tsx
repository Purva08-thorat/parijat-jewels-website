'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { JewelleryCategory } from '@/types';

interface CategorySectionsProps {
  onSelectCategory: (category: JewelleryCategory) => void;
}

export default function CategorySections({ onSelectCategory }: CategorySectionsProps) {
  const categories = [
    {
      id: 'bridal' as JewelleryCategory,
      title: 'THE BRIDAL EDIT',
      subtitle: 'Jewellery for the beginning of forever.',
      description: 'Bridal Sets • Chokers • Rani Haar • Kundan • Polki • Jadau • Chandbalis • Matha Patti • Nath • Bangles',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
      badge: 'Royal Heirloom',
      accentColor: 'from-[#FAF6F4] via-[#F2D7DC] to-[#D49AAA]',
    },
    {
      id: 'everyday' as JewelleryCategory,
      title: 'EVERYDAY, ELEVATED.',
      subtitle: 'Effortless luxury designed for your daily rhythm.',
      description: 'Solitaires • Diamond Pendants • Layered Chains • Stud Earrings • Tennis Bracelets • Minimal Necklaces',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',
      badge: 'Modern Poetry',
      accentColor: 'from-[#FAF6F4] via-[#EFE5E9] to-[#CEB0BD]',
    },
    {
      id: 'occasion' as JewelleryCategory,
      title: 'MADE TO MAKE AN ENTRANCE.',
      subtitle: 'Celebratory statements for life’s grand soirees.',
      description: 'Party Wear • Festive • Engagement • Reception • Cocktail Rings • Emerald Drops • Zambian Cascades',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=85',
      badge: 'High Glamour',
      accentColor: 'from-[#FAF6F4] via-[#DFCBD4] to-[#6B4A5E]',
    },
  ];

  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4] border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/60 border border-[#D49AAA]/30 text-[#6B4A5E] mb-4">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              CURATED CATEGORIES
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-4">
            The Three Realms of Parijat
          </h2>
          <p className="font-sans-luxury text-sm text-[#6B4A5E] leading-relaxed">
            From imperial bridal heirlooms to minimalist everyday diamond poetry. Discover curated worlds designed to celebrate every chapter of your journey.
          </p>
        </div>

        {/* 3 Major Category Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                onSelectCategory(cat.id);
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative rounded-3xl overflow-hidden bg-white border border-[#D49AAA]/30 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              {/* Category Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2D7DC]/20">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/80 via-[#3E2A3A]/20 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                    {cat.badge}
                  </span>
                </div>

                {/* Overlaid Title on Image */}
                <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light tracking-wide mb-1 text-[#FAF6F4]">
                    {cat.title}
                  </h3>
                  <p className="font-serif-luxury italic text-xs sm:text-sm text-[#F2D7DC] mb-3">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Capsule Content */}
              <div className="p-6 bg-[#FAF6F4] flex flex-col justify-between flex-1 border-t border-[#D49AAA]/20">
                <p className="text-xs text-[#6B4A5E] font-sans-luxury tracking-wide leading-relaxed mb-6">
                  {cat.description}
                </p>

                <div className="flex items-center justify-between text-xs font-sans-luxury tracking-[0.2em] uppercase font-semibold text-[#3E2A3A] group-hover:text-[#A8788E] transition-colors">
                  <span>DISCOVER THE REALM</span>
                  <div className="w-8 h-8 rounded-full border border-[#D49AAA]/50 flex items-center justify-center group-hover:bg-[#3E2A3A] group-hover:text-[#FAF6F4] group-hover:border-[#3E2A3A] transition-all">
                    <ArrowRight className="w-4 h-4" />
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
