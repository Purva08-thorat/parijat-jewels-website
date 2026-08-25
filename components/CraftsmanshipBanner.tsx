'use client';

import React from 'react';
import { ShieldCheck, Sparkles, Clock, Award, Hammer, Gem } from 'lucide-react';

export default function CraftsmanshipBanner() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: '100% BIS 916 Assayed',
      desc: 'Government laser-hallmarked gold purity on every single piece.',
    },
    {
      icon: Gem,
      title: 'Certified Syndicate Polki',
      desc: 'Natural uncut diamonds with authentic gemological dossiers.',
    },
    {
      icon: Hammer,
      title: 'Handcrafted Heritage',
      desc: '200+ hours of hand-jadau and repoussé chisel work per suite.',
    },
    {
      icon: Award,
      title: 'Armored Insured Transit',
      desc: 'Doorstep tamper-proof delivery with live satellite tracking.',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 relative z-10 bg-[#2D080E]/90 border-y border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="flex items-start space-x-4 p-5 rounded-2xl glass-scarlet border border-[#D4AF37]/25 shadow-sm hover:border-[#D4AF37] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#FFF3B0] flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1 text-left">
                  <h4 className="font-serif-luxury text-base font-semibold text-[#F4E8C1] uppercase tracking-wider">
                    {p.title}
                  </h4>
                  <p className="font-sans-luxury text-xs text-[#F4E8C1]/70 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
