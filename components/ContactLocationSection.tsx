'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Instagram,
  Sparkles,
  Check,
  Compass,
} from 'lucide-react';

export default function ContactLocationSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Bridal Trousseau');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*PJ JEWELS BY MEGHANA — BOUTIQUE VIP VISIT*\n` +
      `----------------------------------------\n` +
      `*Client:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Requested Date:* ${date}\n` +
      `*Collection of Interest:* ${category}\n` +
      `*Location:* Flagship Studio, Maharashtra, India.\n\n` +
      `Requesting direct VIP viewing appointment with Meghana.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setDate('');
    }, 4000);
  };

  const openDirections = () => {
    window.open('https://maps.google.com/?q=Maharashtra+India+Jewellery+Studio', '_blank');
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/pj_jewels_by_meghana/', '_blank');
  };

  return (
    <section id="contact-location" className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-scarlet border border-[#D4AF37]/50 text-[#FFF3B0]">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
              FLAGSHIP STUDIO & VIP PRIVATE APPOINTMENTS
            </span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#F4E8C1] tracking-tight uppercase leading-tight">
            Visit Our Flagship Studio
          </h2>

          <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 max-w-2xl mx-auto leading-relaxed">
            Experience our traditional handcrafted collections in private VIP viewing suites. Schedule a bespoke consultation with Meghana for custom bridal styling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Coordinates & Boutique Details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Flagship Studio Card */}
            <div className="p-7 rounded-3xl glass-scarlet border-2 border-[#D4AF37]/45 space-y-4 shadow-scarlet-depth">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3">
                <div>
                  <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-bold text-[#FFF3B0] block">
                    MAHARASHTRA FLAGSHIP
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-medium text-[#F4E8C1]">
                    PJ Jewels by Meghana Flagship Studio
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#FFF3B0] text-[10px] font-bold uppercase tracking-wider">
                  Open Daily
                </span>
              </div>

              <div className="space-y-3.5 text-xs text-[#F4E8C1]/85 font-sans-luxury">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Studio Address:</strong> Flagship Studio, Maharashtra, India.
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span>
                    <strong>Store Timings:</strong> 10:30 AM – 8:30 PM (Daily) • Prior Appointment Recommended
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span>
                    <strong>Direct Orders & Concierge:</strong> +91 9005313005
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <Instagram className="w-4 h-4 text-[#D8A4BF] flex-shrink-0" />
                  <span>
                    <strong>Official Instagram:</strong> @pj_jewels_by_meghana
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                <button
                  onClick={openDirections}
                  className="btn-royal-gold px-5 py-2.5 rounded-full text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1.5 shadow-md"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>GET DIRECTIONS ON MAPS</span>
                </button>

                <button
                  onClick={() => {
                    const text = encodeURIComponent('Hello PJ Jewels by Meghana! I would like to book a private VIP trial.');
                    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
                  }}
                  className="px-5 py-2.5 rounded-full border border-[#25D366]/60 text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1.5 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Instant WhatsApp Order (+91 9005313005)</span>
                </button>
              </div>
            </div>

            {/* Additional Atelier Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl glass-scarlet border border-[#D4AF37]/35">
                <span className="text-[10px] font-sans-luxury tracking-wider uppercase font-bold text-[#FFF3B0] block mb-1">
                  100% QUALITY ASSURANCE
                </span>
                <h4 className="font-serif-luxury text-base text-[#F4E8C1] font-semibold">
                  Hallmarked Trust
                </h4>
                <p className="text-[11px] text-[#F4E8C1]/75 mt-1">
                  BIS 916 certified gold with third-party assay cards on every creation.
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-scarlet border border-[#D4AF37]/35">
                <span className="text-[10px] font-sans-luxury tracking-wider uppercase font-bold text-[#FFF3B0] block mb-1">
                  INSTAGRAM CATALOG
                </span>
                <h4 className="font-serif-luxury text-base text-[#F4E8C1] font-semibold">
                  @pj_jewels_by_meghana
                </h4>
                <p className="text-[11px] text-[#F4E8C1]/75 mt-1">
                  Daily bridal drops and real customer testimonials on Instagram.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Private VIP Concierge Appointment Form */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl glass-scarlet border-2 border-[#D4AF37]/50 shadow-2xl text-left space-y-5">
              <div className="border-b border-[#D4AF37]/25 pb-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#FFF3B0]" />
                  <span className="text-[10px] font-sans-luxury tracking-[0.2em] uppercase font-bold text-[#FFF3B0]">
                    EXCLUSIVE PRIVATE TRIAL
                  </span>
                </div>
                <h3 className="font-serif-luxury text-2xl font-light text-[#F4E8C1] uppercase mt-1">
                  Book a VIP Viewing Appointment
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Roy"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9005313005"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                      Preferred Date & Time *
                    </label>
                    <input
                      type="text"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g. Next Saturday, 4:00 PM"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                      Collection of Interest
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Bridal Trousseau" className="bg-[#2D080E]">
                        Bridal Edit & Rani Haar
                      </option>
                      <option value="Sacred Temple Gold" className="bg-[#2D080E]">
                        Sacred Temple Gold & Kolhapuri Saaj
                      </option>
                      <option value="Casual Minimal Heirlooms" className="bg-[#2D080E]">
                        Casual & Everyday Minimal
                      </option>
                      <option value="Party Wear Statement Collars" className="bg-[#2D080E]">
                        Party Wear & Evening Soirée
                      </option>
                      <option value="VIP Orchid Amethyst Vault" className="bg-[#2D080E]">
                        VIP Orchid Amethyst Vault
                      </option>
                    </select>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#2D080E]/60 border border-[#D4AF37]/25 text-xs text-[#F4E8C1]/80 leading-relaxed">
                  <strong>Complimentary Services:</strong> 1-on-1 bridal trousseau curation with Meghana, lehenga color matching, and custom neck-drape fitting.
                </div>

                <button
                  type="submit"
                  className="w-full btn-royal-gold py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 shadow-gold-glow"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>APPOINTMENT REQUEST TRANSMITTED</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>CONFIRM APPOINTMENT ON WHATSAPP (+91 9005313005)</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
