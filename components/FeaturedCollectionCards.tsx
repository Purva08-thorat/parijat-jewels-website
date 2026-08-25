'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { JewelleryCategory } from '@/types';

interface FeaturedCollectionCardsProps {
  onSelectCategory: (category: JewelleryCategory) => void;
}

export default function FeaturedCollectionCards({ onSelectCategory }: FeaturedCollectionCardsProps) {
  const collections = [
    {
      id: 'bridal' as JewelleryCategory,
      title: 'BRIDAL',
      subtitle: 'The Imperial Trousseau',
      description: 'Bridal Sets, Chokers, Rani Haar, Jadau Polki, Maang Tikka, Matha Patti, Nath & Temple Kadas.',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
      badge: 'Royal Heirloom',
    },
    {
      id: 'traditional' as JewelleryCategory,
      title: 'TRADITIONAL',
      subtitle: 'Timelessly Indian',
      description: 'Kasumala, Nakshi Temple Kadas, Kempu Rubies, Guttapusalu & Heritage Antique Gold.',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=85',
      badge: 'Heritage Antique',
    },
    {
      id: 'everyday' as JewelleryCategory,
      title: 'EVERYDAY',
      subtitle: 'Everyday, Elevated',
      description: 'Rose Gold Solitaires, Petal Bezels, Fluid Diamond Tennis Bracelets & Minimalist Chains.',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',
      badge: 'Modern Atelier',
    },
    {
      id: 'occasion' as JewelleryCategory,
      title: 'OCCASION',
      subtitle: 'Made to Make an Entrance',
      description: 'Starlight Cascades, Zambian Emeralds, Twilight Sapphires & Cocktail Soiree Statement Pieces.',
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',
      badge: 'High Glamour',
    },
  ];

  return (
    <section id="featured-collections" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              01 — FEATURED COLLECTIONS
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-3">
            The Four Realms of Parijat
          </h2>
          <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E]">
            Explore our cornerstone pillars of Indian royalty and modern minimalism.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              onClick={() => {
                onSelectCategory(col.id);
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative rounded-3xl overflow-hidden bg-white border border-[#D49AAA]/30 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2D7DC]/30">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A]">
                    {col.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <h3 className="font-serif-luxury text-2xl font-light tracking-wider uppercase text-[#FAF6F4]">
                    {col.title}
                  </h3>
                  <p className="font-serif-luxury italic text-xs text-[#F2D7DC]">
                    {col.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="p-5 bg-[#FAF6F4] flex flex-col justify-between flex-1 border-t border-[#D49AAA]/20">
                <p className="text-[11px] text-[#6B4A5E] font-sans-luxury leading-relaxed mb-4">
                  {col.description}
                </p>
                <div className="flex items-center justify-between text-[11px] font-sans-luxury tracking-widest uppercase font-semibold text-[#3E2A3A] group-hover:text-[#A8788E]">
                  <span>Explore Edit</span>
                  <div className="w-6 h-6 rounded-full border border-[#D49AAA]/50 flex items-center justify-center group-hover:bg-[#3E2A3A] group-hover:text-white transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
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
