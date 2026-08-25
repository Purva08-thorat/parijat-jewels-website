'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Instagram, MessageCircle, Send, ShieldCheck, Heart } from 'lucide-react';
import { GallerySampleItem } from '@/data/jewelleryGalleries';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItem?: GallerySampleItem | null;
}

export default function OrderModal({ isOpen, onClose, selectedItem }: OrderModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [category, setCategory] = useState(selectedItem?.subCategory || 'Bridal & Traditional Sets');
  const [purityTier, setPurityTier] = useState(selectedItem?.karat || '22K Solid Gold (916 BIS)');
  const [budgetRange, setBudgetRange] = useState('₹3,00,000 – ₹7,00,000');
  const [weddingDate, setWeddingDate] = useState('');
  const [customNotes, setCustomNotes] = useState(
    selectedItem ? `Inquiring about ${selectedItem.name} (${selectedItem.sampleNumber})` : ''
  );

  const categories = [
    'Traditional Sets & Temple Jewellery',
    'Grand Bridal Suites',
    'Chokers & Statement Collars',
    'Occasion & Festive Wear',
    'Everyday & Minimal Heirlooms',
    'Bespoke Custom Commission with Meghana',
  ];

  const purityTiers = [
    '22K Solid Gold (916 BIS)',
    '22K Antique Temple Gold',
    '18K Rose & White Gold Diamonds',
    '92.5 Sterling Silver with 24K Gold Vermeil',
  ];

  const budgetRanges = [
    'Under ₹1,00,000',
    '₹1,00,000 – ₹3,00,000',
    '₹3,00,000 – ₹7,00,000',
    '₹7,00,000 – ₹15,00,000',
    '₹15,00,000+ (Imperial Bespoke)',
  ];

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*PARIJAT JEWELS BESPOKE INQUIRY*\n` +
      `--------------------------------\n` +
      `*Name:* ${name || 'Valued Client'}\n` +
      `*Phone:* ${phone || 'N/A'}\n` +
      `*Instagram:* ${instagramHandle || '@client'}\n` +
      `*Category:* ${category}\n` +
      `*Purity Preference:* ${purityTier}\n` +
      `*Budget Range:* ${budgetRange}\n` +
      `*Event / Wedding Date:* ${weddingDate || 'Upcoming Celebration'}\n` +
      `*Notes:* ${customNotes || 'Looking for personalized heirloom curation.'}\n\n` +
      `Connecting with Meghana from @pj_jewels_by_meghana`
    );

    window.open(`https://wa.me/?text=${text}`, '_blank');
    onClose();
  };

  const handleInstagramRedirect = () => {
    window.open('https://www.instagram.com/pj_jewels_by_meghana/', '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#241721]/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#FAF6F4] rounded-3xl shadow-2xl border border-[#D49AAA]/40 overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#D49AAA]/25 bg-white/70 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full border border-[#D49AAA]/50 flex items-center justify-center bg-[#F2D7DC]/50 text-[#A8788E]">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div>
                  <span className="font-serif-luxury text-xl sm:text-2xl uppercase tracking-[0.16em] text-[#3E2A3A] font-light block">
                    Bespoke Consultation & Order
                  </span>
                  <span className="text-[11px] font-sans-luxury text-[#A8788E] block">
                    Direct Atelier Connection with Meghana • @pj_jewels_by_meghana
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-[#3E2A3A] hover:bg-[#F2D7DC] rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleWhatsAppRedirect} className="overflow-y-auto p-6 sm:p-8 space-y-5 flex-1 text-left">
              {/* Selected Item Notification if any */}
              {selectedItem && (
                <div className="p-3.5 rounded-2xl bg-[#F2D7DC]/50 border border-[#D49AAA]/30 text-xs text-[#3E2A3A] flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4 text-[#A8788E] fill-current" />
                    <span>
                      Inquiring about: <strong>{selectedItem.name}</strong>
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6B4A5E]">
                    {selectedItem.purityBadge}
                  </span>
                </div>
              )}

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Radhika Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Instagram Handle (Optional)
                  </label>
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                    placeholder="@your_handle"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Event / Wedding Date (Optional)
                  </label>
                  <input
                    type="text"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    placeholder="e.g. December 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  />
                </div>
              </div>

              {/* Selections */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Jewellery Realm
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                    Budget Range
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                  >
                    {budgetRanges.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-sans-luxury uppercase tracking-wider text-[#3E2A3A] font-semibold mb-1">
                  Customization Details & Preferred Styling Notes
                </label>
                <textarea
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Share any specific requirements (e.g. outfit color matching, gemstone preferences, choker drape adjustments)..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E]"
                />
              </div>

              {/* Guarantees */}
              <div className="p-3.5 rounded-xl bg-white border border-[#D49AAA]/25 flex items-center space-x-3 text-xs text-[#6B4A5E]">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>
                  100% BIS 916 Hallmarked Gold • Conflict-Free Certified Polki • Private Atelier Consultations
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 btn-luxury btn-luxury-primary py-3.5 rounded-full text-xs font-semibold tracking-[0.2em] shadow-lg flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>START CONSULTATION ON WHATSAPP</span>
                </button>

                <button
                  type="button"
                  onClick={handleInstagramRedirect}
                  className="px-6 py-3.5 rounded-full border border-[#D49AAA]/50 bg-white hover:bg-[#F2D7DC] text-[#3E2A3A] text-xs font-sans-luxury tracking-[0.16em] uppercase font-semibold flex items-center justify-center space-x-2 transition-all shadow-sm"
                >
                  <Instagram className="w-4 h-4 text-[#A8788E]" />
                  <span>DM on @pj_jewels_by_meghana</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
