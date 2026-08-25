'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, MessageCircle, ShieldCheck, Instagram } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [realm, setRealm] = useState('Bridal & Trousseau Suites');
  const [budget, setBudget] = useState('₹5,00,000 – ₹10,00,000');
  const [city, setCity] = useState('Maharashtra Flagship Studio');
  const [notes, setNotes] = useState('');

  const realms = [
    'Bridal & Trousseau Suites',
    'Temple Nagas & Sacred Jewellery',
    'Chokers & Statement Collars',
    'VIP Orchid Amethyst Creations',
    'Casual Minimal Gold & Diamonds',
    'Bespoke Imperial Commission with Meghana',
  ];

  const budgets = [
    '₹1,00,000 – ₹3,00,000',
    '₹3,00,000 – ₹5,00,000',
    '₹5,00,000 – ₹10,00,000',
    '₹10,00,000 – ₹25,00,000',
    '₹25,00,000+ (Crown Bespoke)',
  ];

  const cities = ['Maharashtra Flagship Studio', 'Virtual VIP Video Consultation'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*PJ JEWELS BY MEGHANA — VIP APPOINTMENT REQUEST*\n` +
      `-----------------------------------\n` +
      `*Client:* ${name || 'Valued Guest'}\n` +
      `*WhatsApp Phone:* ${phone || 'N/A'}\n` +
      `*Jewellery Realm:* ${realm}\n` +
      `*Investment Range:* ${budget}\n` +
      `*Atelier Destination:* ${city}\n` +
      `*Special Curation Notes:* ${notes || 'Personalized VIP viewing.'}\n\n` +
      `Requesting private appointment with Meghana.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2D080E]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-3xl glass-scarlet border-2 border-[#D4AF37]/50 shadow-2xl overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col text-left"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-[#D4AF37]/25 bg-[#2D080E]/85 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/45 flex items-center justify-center text-[#FFF3B0]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-serif-luxury text-xl sm:text-2xl uppercase tracking-[0.16em] text-[#F4E8C1] font-light block">
                    Book VIP Atelier Viewing
                  </span>
                  <span className="text-[11px] font-sans-luxury text-[#FFF3B0] block">
                    Private Goldsmith Consultation with Meghana (+91 9005313005)
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-[#F4E8C1] hover:bg-[#D4AF37]/20 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8 space-y-5 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Radhika Singhania"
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
                    Jewellery Collection
                  </label>
                  <select
                    value={realm}
                    onChange={(e) => setRealm(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {realms.map((r) => (
                      <option key={r} value={r} className="bg-[#2D080E]">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                    Investment Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {budgets.map((b) => (
                      <option key={b} value={b} className="bg-[#2D080E]">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                  Atelier Destination
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                >
                  {cities.map((c) => (
                    <option key={c} value={c} className="bg-[#2D080E]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#FFF3B0] font-semibold mb-1">
                  Special Customization Notes & Styling Wishes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share details on bridal attire colors, wedding dates, or bespoke gemstone preferences..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#2D080E]/80 border border-[#D4AF37]/35 text-xs text-[#F4E8C1] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#2D080E]/60 border border-[#D4AF37]/25 flex items-center space-x-3 text-xs text-[#F4E8C1]/80">
                <ShieldCheck className="w-4 h-4 text-[#FFF3B0] flex-shrink-0" />
                <span>
                  All consultations include 1-on-1 bespoke styling with Meghana, diamond clarity verification, and custom neck-drape fitting.
                </span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 btn-royal-gold py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 shadow-gold-glow"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CONFIRM VIP APPOINTMENT ON WHATSAPP (+91 9005313005)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    window.open('https://www.instagram.com/pj_jewels_by_meghana/', '_blank');
                    onClose();
                  }}
                  className="px-6 py-3.5 rounded-full border border-[#D4AF37]/50 text-[#F4E8C1] hover:bg-[#D4AF37]/20 text-xs font-sans-luxury uppercase tracking-wider font-semibold flex items-center justify-center space-x-1.5 transition-all"
                >
                  <Instagram className="w-4 h-4 text-[#D8A4BF]" />
                  <span>Instagram DM</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
