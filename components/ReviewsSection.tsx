'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '@/data/products';

export default function ReviewsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#2D080E]/95 border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-scarlet border border-[#D4AF37]/45 text-[#FFF3B0]">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
              VERIFIED PATRON VOICES
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase">
            Client Testimonials
          </h2>
          <p className="font-serif-luxury italic text-sm text-[#FFF3B0]">
            &ldquo;Timeless Beauty. Crafted with Trust.&rdquo;
          </p>
          <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80">
            Discover what our brides, patrons, and collectors cherish about their PJ Jewels by Meghana creations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="p-6 sm:p-8 rounded-3xl glass-scarlet border border-[#D4AF37]/35 shadow-md flex flex-col justify-between text-left hover:border-[#D4AF37] hover:shadow-gold-glow transition-all"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center space-x-1 text-[#D4AF37] mb-4">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <h3 className="font-serif-luxury text-lg font-medium text-[#FFF3B0] mb-2">
                  &ldquo;{rev.title}&rdquo;
                </h3>

                <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 leading-relaxed mb-6">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-serif-luxury text-base font-semibold text-[#F4E8C1]">
                      {rev.author}
                    </span>
                    {rev.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#FFF3B0]/80">
                    {rev.city} • Verified Collector
                  </span>
                </div>
                <span className="text-[10px] text-[#F4E8C1]/60 font-medium">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
