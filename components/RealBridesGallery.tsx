'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function RealBridesGallery() {
  const brides = [
    {
      name: 'Rhea & Dev',
      location: 'Umaid Bhawan Palace, Jodhpur',
      jewelry: 'The Sovereign Rajputana Polki Choker & Maang Tikka',
      image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=800&q=85',
      quote: 'Wearing PJ Jewels by Meghana made me feel like royalty stepping into a timeless Indian heritage tale.',
    },
    {
      name: 'Simran & Kabir',
      location: 'Taj Lake Palace, Udaipur',
      jewelry: 'The Noor Jahan Seven-String Basra Pearl Rani Haar',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
      quote: 'The Basra pearls and polki diamonds sparkled under palace chandeliers with unmatched lightweight comfort.',
    },
    {
      name: 'Tara & Aryan',
      location: 'Villa Balbiano, Lake Como',
      jewelry: '22K Temple Goddess Lakshmi Haram & Bell Jhumkas',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=85',
      quote: 'Meghana customized our bridal jewellery to pair effortlessly with velvet and silk drapes.',
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#2D080E]/90 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-scarlet border border-[#D4AF37]/45 text-[#FFF3B0]">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
              REAL PJ JEWELS BRIDES
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase">
            Moments That Become Memories
          </h2>
          <p className="font-serif-luxury italic text-sm text-[#FFF3B0]">
            &ldquo;साज तुमचा, ओळख तुमची.&rdquo;
          </p>
          <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80">
            Real celebrations, authentic heritage, and timeless love stories adorned by PJ Jewels by Meghana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {brides.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative rounded-3xl overflow-hidden glass-scarlet border border-[#D4AF37]/35 shadow-scarlet-depth hover:border-[#D4AF37] hover:shadow-gold-glow transition-all duration-500 text-left"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#2D080E]">
                <Image
                  src={b.image}
                  alt={b.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E] via-[#2D080E]/40 to-transparent pointer-events-none" />

                {/* Overlaid Bride Details */}
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#FFF3B0] block mb-1">
                    {b.location}
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-light text-[#F4E8C1] mb-1">
                    {b.name}
                  </h3>
                  <p className="font-serif-luxury italic text-xs text-[#FFF3B0] mb-3">
                    Adorned with {b.jewelry}
                  </p>
                  <p className="text-[11px] font-sans-luxury text-[#F4E8C1]/90 italic leading-relaxed border-t border-[#D4AF37]/30 pt-2">
                    &ldquo;{b.quote}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
