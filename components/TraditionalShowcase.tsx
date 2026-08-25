'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Eye,
  Check,
  ShieldCheck,
  Hammer,
  Clock,
  MapPin,
  X,
  MessageCircle,
  ChevronRight,
  Gem,
} from 'lucide-react';
import { TRADITIONAL_SETS, TraditionalSetItem } from '@/data/traditionalSets';
import { useCart } from '@/context/CartContext';

export default function TraditionalShowcase() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const [activeFilter, setActiveFilter] = useState<string>('All Sets');
  const [selectedSet, setSelectedSet] = useState<TraditionalSetItem | null>(null);
  const [addedSetId, setAddedSetId] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const filters = [
    'All Sets',
    'Temple',
    'Kundan Jadau',
    'Rani Haar Combo',
    'Maharashtrian',
    'South Indian Antique',
  ];

  const filteredSets =
    activeFilter === 'All Sets'
      ? TRADITIONAL_SETS
      : TRADITIONAL_SETS.filter((s) => s.typeTag === activeFilter);

  const handleAddToCart = (set: TraditionalSetItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(set);
    setAddedSetId(set.id);
    setTimeout(() => setAddedSetId(null), 1600);
  };

  const openWhatsApp = (setName: string) => {
    const text = encodeURIComponent(
      `Hello Meghana! I am interested in customizing the traditional bridal suite "${setName}" from Parijat Jewels. Please share bespoke options.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="traditional-showcase" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4] relative overflow-hidden">
      {/* Subtle Background Radial Aura */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full pointer-events-none opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D49AAA 0%, #FAF6F4 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
              AUTHENTIC INDIAN TRADITIONAL SETS
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase leading-tight mb-4">
            The Royal Traditional Suites
          </h2>
          <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] leading-relaxed max-w-2xl mx-auto">
            Curated complete sets honoring historic temple carving, 400-year-old Jaipuri Jadau, Maharashtrian Saaj, and royal South Indian Kasu Malas.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-sans-luxury tracking-wider uppercase transition-all duration-300 ${
                  activeFilter === f
                    ? 'bg-[#3E2A3A] text-[#FAF6F4] shadow-md font-semibold'
                    : 'bg-white/80 border border-[#D49AAA]/30 text-[#6B4A5E] hover:bg-[#F2D7DC]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Sets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {filteredSets.map((setItem, idx) => (
            <motion.div
              key={setItem.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="lg:col-span-6 bg-white rounded-3xl border border-[#D49AAA]/30 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Banner */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2D7DC]/20 cursor-pointer group"
                onClick={() => setSelectedSet(setItem)}
              >
                <Image
                  src={setItem.image}
                  alt={setItem.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/70 via-transparent to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                    {setItem.typeTag}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#3E2A3A]/85 backdrop-blur-md text-[#FAF6F4]">
                    {setItem.purityGrade}
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(setItem);
                  }}
                  className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    isWishlisted(setItem.id)
                      ? 'bg-[#6B4A5E] text-white'
                      : 'bg-white/80 text-[#3E2A3A] hover:bg-white'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted(setItem.id) ? 'fill-current' : ''}`} />
                </button>

                {/* Overlaid Set Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-sans-luxury tracking-widest uppercase text-[#D49AAA] block">
                    {setItem.craftOrigin} • {setItem.artisanalHours} Artisanal Hours
                  </span>
                  <h3 className="font-serif-luxury text-xl sm:text-2xl font-medium text-[#FAF6F4] truncate">
                    {setItem.name}
                  </h3>
                </div>
              </div>

              {/* Set Content & Specifications */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-6">
                <div>
                  <p className="text-xs text-[#6B4A5E] font-sans-luxury leading-relaxed mb-4">
                    {setItem.description}
                  </p>

                  {/* Suite Inclusions Box */}
                  <div className="p-4 rounded-2xl bg-[#FAF6F4] border border-[#D49AAA]/25">
                    <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block mb-2">
                      Complete Suite Includes:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#3E2A3A]">
                      {setItem.setIncludes.map((inc, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                          <span className="truncate">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weight & Craftsmanship Specs */}
                  <div className="grid grid-cols-3 gap-2 pt-4 text-center text-xs font-sans-luxury">
                    <div className="p-2.5 rounded-xl bg-white border border-[#D49AAA]/20 shadow-sm">
                      <span className="text-[10px] text-[#A8788E] block uppercase">Gross Weight</span>
                      <strong className="text-[#3E2A3A] font-semibold">{setItem.weight}</strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#D49AAA]/20 shadow-sm">
                      <span className="text-[10px] text-[#A8788E] block uppercase">Hand-Crafted</span>
                      <strong className="text-[#3E2A3A] font-semibold">{setItem.artisanalHours} hrs</strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#D49AAA]/20 shadow-sm">
                      <span className="text-[10px] text-[#A8788E] block uppercase">Hallmarking</span>
                      <strong className="text-[#D4AF37] font-semibold">BIS 916</strong>
                    </div>
                  </div>
                </div>

                {/* Price & Action Suite */}
                <div className="pt-4 border-t border-[#D49AAA]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#A8788E] block">
                      Suite Investment
                    </span>
                    <span className="font-serif-luxury text-2xl font-semibold text-[#3E2A3A]">
                      {formatPrice(setItem.price)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                    {/* View Details / Zoom */}
                    <button
                      onClick={() => setSelectedSet(setItem)}
                      className="p-3 rounded-full border border-[#D49AAA]/40 text-[#3E2A3A] hover:bg-[#F2D7DC] transition-colors"
                      title="Inspect macro specifications"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* WhatsApp Customization */}
                    <button
                      onClick={() => openWhatsApp(setItem.name)}
                      className="px-3.5 py-3 rounded-full border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 text-xs font-sans-luxury tracking-wider uppercase font-semibold flex items-center space-x-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Bespoke</span>
                    </button>

                    {/* Add to Cart */}
                    <button
                      onClick={(e) => handleAddToCart(setItem, e)}
                      className={`flex-1 sm:flex-none px-5 py-3 rounded-full text-xs font-sans-luxury tracking-[0.16em] uppercase font-semibold flex items-center justify-center space-x-2 transition-all shadow-md ${
                        addedSetId === setItem.id
                          ? 'bg-emerald-700 text-white'
                          : 'btn-luxury btn-luxury-primary'
                      }`}
                    >
                      {addedSetId === setItem.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>SUITE ADDED</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>ADD SUITE TO BAG</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Traditional Set Modal */}
      <AnimatePresence>
        {selectedSet && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSet(null)}
              className="fixed inset-0 bg-[#241721]/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#FAF6F4] rounded-3xl shadow-2xl border border-[#D49AAA]/30 overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col"
            >
              <button
                onClick={() => setSelectedSet(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#FAF6F4]/90 backdrop-blur-md border border-[#D49AAA]/30 text-[#3E2A3A] hover:bg-[#3E2A3A] hover:text-[#FAF6F4] transition-all shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Gallery */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#D49AAA]/30 shadow-md">
                      <Image
                        src={zoomImage || selectedSet.image}
                        alt={selectedSet.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex space-x-3 overflow-x-auto pb-1">
                      {selectedSet.gallery.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setZoomImage(img)}
                          className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-[#D49AAA]/40 flex-shrink-0"
                        >
                          <Image src={img} alt="thumb" fill className="object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-6 space-y-4 text-left">
                    <div>
                      <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block mb-1">
                        {selectedSet.purityGrade} • {selectedSet.craftOrigin}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#3E2A3A] uppercase leading-tight">
                        {selectedSet.name}
                      </h3>
                      <span className="font-serif-luxury text-2xl font-semibold text-[#3E2A3A] block mt-2">
                        {formatPrice(selectedSet.price)}
                      </span>
                    </div>

                    <p className="text-xs text-[#6B4A5E] font-sans-luxury leading-relaxed">
                      {selectedSet.description} {selectedSet.story}
                    </p>

                    <div className="p-4 rounded-2xl bg-white border border-[#D49AAA]/25 space-y-2 text-xs text-[#6B4A5E]">
                      <p><strong>Gemstones:</strong> {selectedSet.gemstone}</p>
                      <p><strong>Artisanal Hours:</strong> {selectedSet.artisanalHours} hours by master goldsmiths</p>
                      <p><strong>Hallmarking:</strong> {selectedSet.details.hallmark}</p>
                      <p><strong>Insured Delivery:</strong> {selectedSet.details.shipping}</p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          addToCart(selectedSet);
                          setSelectedSet(null);
                        }}
                        className="flex-1 btn-luxury btn-luxury-primary py-3.5 rounded-full text-xs font-semibold tracking-wider flex items-center justify-center space-x-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>ADD COMPLETE SUITE TO BAG</span>
                      </button>

                      <button
                        onClick={() => openWhatsApp(selectedSet.name)}
                        className="px-6 py-3.5 rounded-full border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 text-xs font-sans-luxury tracking-wider uppercase font-semibold flex items-center justify-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp Meghana</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
