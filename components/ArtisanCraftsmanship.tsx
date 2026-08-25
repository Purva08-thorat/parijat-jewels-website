'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Hammer, Gem, CheckCircle2, Feather } from 'lucide-react';

export default function ArtisanCraftsmanship() {
  const steps = [
    {
      num: '01',
      title: 'Hand-Sketched Conception',
      desc: 'Each creation begins with pencil sketches by Meghana, balancing historical Rajasthani motifs with modern romantic geometry.',
      icon: Feather,
    },
    {
      num: '02',
      title: 'Ethically Sourced Gems',
      desc: 'Only unheated Burmese rubies, Colombian emeralds, and conflict-free syndicate Polki diamonds pass our stringent 12-point gemological inspection.',
      icon: Gem,
    },
    {
      num: '03',
      title: 'Master Jadau & Nakshi',
      desc: 'Our master goldsmiths in Jaipur spend 140+ hours per set setting stones in 24K pure gold foil (Kundan) with back Meenakari enamel.',
      icon: Hammer,
    },
    {
      num: '04',
      title: 'Hallmarking & Certification',
      desc: 'Every finished jewel is officially assayed for BIS 916 purity and accompanied by GIA/SGL laboratory certificates.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6F4] to-[#F2D7DC]/30 border-t border-[#D49AAA]/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/80 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              METICULOUS MASTERY
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-3">
            The Atelier Journey
          </h2>
          <p className="font-sans-luxury text-sm text-[#6B4A5E]">
            From conceptual sketch to royal heirloom, witness the four-step journey behind every Parijat creation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, i) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={st.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-[#D49AAA]/30 shadow-sm hover:shadow-xl hover:border-[#6B4A5E] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-serif-luxury text-3xl font-light text-[#A8788E]">
                      {st.num}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#F2D7DC]/50 flex items-center justify-center text-[#6B4A5E]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-serif-luxury text-xl font-medium text-[#3E2A3A] mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#6B4A5E] font-sans-luxury leading-relaxed">
                    {st.desc}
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
