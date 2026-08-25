'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Heart, X, Check } from 'lucide-react';

export default function BrandStory() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Mumbai Atelier',
    date: '',
    occasionType: 'Bridal Trousseau',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
      alert('Thank you! Our atelier concierge will contact you within 24 hours to confirm your private suite appointment with Meghana.');
    }, 1500);
  };

  return (
    <section id="story" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4] relative overflow-hidden">
      {/* Background Subtle Mauve Glow */}
      <div
        className="absolute top-1/2 left-10 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D49AAA 0%, #FAF6F4 70%)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Vignettes */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-[#D49AAA]/30 bg-white">
              <Image
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
                alt="Meghana crafting bespoke Indian heirloom jewelry"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/70 via-transparent to-transparent pointer-events-none" />

              {/* Floating Quote Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#FAF6F4]/90 backdrop-blur-md border border-[#D49AAA]/30 shadow-xl">
                <p className="font-serif-luxury italic text-sm sm:text-base text-[#3E2A3A] leading-relaxed mb-2">
                  &ldquo;Every piece of jewellery carries an emotional heartbeat. It connects where you came from to the legacy you leave behind.&rdquo;
                </p>
                <span className="text-[11px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block">
                  — MEGHANA, FOUNDER & CHIEF CREATIVE DIRECTOR
                </span>
              </div>
            </div>

            {/* Secondary Artisan Detail Floating Frame */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 h-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF6F4] bg-[#FAF6F4]">
              <Image
                src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=400&q=80"
                alt="Jaipur Jadau goldsmithing detail"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Brand Narrative & Atelier Heritage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E]">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                OUR SOUL & HERITAGE
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase leading-tight">
              The Story of <br />
              <span className="italic font-normal font-serif-luxury text-[#6B4A5E]">
                Parijat by Meghana
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#6B4A5E] font-sans-luxury leading-relaxed tracking-wide">
              <p>
                Founded by Meghana, <strong>Parijat Jewels</strong> was born from a singular passion: to resurrect the regal splendor of historic Indian royal court jewellery and reimagine it for the discerning modern muse.
              </p>
              <p>
                The name <em>Parijat</em> evokes the mythical celestial night-flowering jasmine, revered in Indian lore for its ethereal fragrance and divine grace. In our Jaipur and Hyderabad ateliers, generational master goldsmiths spend weeks hand-crafting each piece using ancient Bikaneri Jadau, open-setting syndicate Polki, and deep repoussé Nakshi techniques.
              </p>
              <p>
                We believe true luxury lies in patience, provenance, and emotional depth. We source only conflict-free diamonds, certified 22K/18K solid gold, and unheated natural gemstones to craft heirlooms destined to be treasured across generations.
              </p>
            </div>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#D49AAA]/20 shadow-sm">
                <span className="font-serif-luxury text-lg font-bold text-[#3E2A3A] block mb-1">
                  Jaipur Ateliers
                </span>
                <span className="text-[11px] text-[#6B4A5E]">
                  Generational artisans preserving 400-year-old Jadau & Kundan arts.
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#D49AAA]/20 shadow-sm">
                <span className="font-serif-luxury text-lg font-bold text-[#3E2A3A] block mb-1">
                  BIS 916 & GIA
                </span>
                <span className="text-[11px] text-[#6B4A5E]">
                  100% government hallmarked gold with certified gemstone dossiers.
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-luxury btn-luxury-primary px-8 py-4 rounded-full text-xs font-semibold tracking-[0.2em] shadow-lg flex items-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK BRIDAL CONSULTATION</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Consultation Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-[#241721]/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#FAF6F4] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#D49AAA]/30 z-10"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-[#3E2A3A] hover:bg-[#F2D7DC] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#A8788E] block mb-1">
                  Private Atelier Appointment
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#3E2A3A] uppercase font-light">
                  Meet with Meghana
                </h3>
                <p className="text-xs text-[#6B4A5E] mt-1">
                  Schedule a private styling session at our Mumbai, Hyderabad, or Bengaluru boutiques.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                      Phone (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                      Preferred Boutique
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                    >
                      <option value="Mumbai Boutique (Bandra West)">Bandra West, Mumbai</option>
                      <option value="Hyderabad Boutique (Jubilee Hills)">Jubilee Hills, Hyderabad</option>
                      <option value="Bengaluru Boutique (Indiranagar)">Indiranagar, Bengaluru</option>
                      <option value="Virtual High-Def Video Suite">Virtual Video Suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                      Occasion
                    </label>
                    <select
                      value={formData.occasionType}
                      onChange={(e) => setFormData({ ...formData, occasionType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                    >
                      <option value="Bridal Trousseau">Bridal Trousseau</option>
                      <option value="Engagement & Solitaire">Engagement & Solitaire</option>
                      <option value="Anniversary Heirloom">Anniversary Heirloom</option>
                      <option value="Bespoke Redesign">Bespoke Custom Redesign</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full btn-luxury btn-luxury-primary py-3.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase shadow-lg mt-4"
                >
                  {submitted ? 'CONFIRMING APPOINTMENT...' : 'CONFIRM ATELIER APPOINTMENT'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
