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
  X,
  MessageCircle,
  Instagram,
  ArrowRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { CategoryGalleryData, GallerySampleItem } from '@/data/jewelleryGalleries';
import { useCart } from '@/context/CartContext';

interface JewelleryCategorySectionProps {
  galleryData: CategoryGalleryData;
  index: number;
  onOpenOrderModal: (product?: GallerySampleItem) => void;
}

export default function JewelleryCategorySection({
  galleryData,
  index,
  onOpenOrderModal,
}: JewelleryCategorySectionProps) {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const [selectedSample, setSelectedSample] = useState<GallerySampleItem | null>(null);
  const [addedSampleId, setAddedSampleId] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const isEven = index % 2 === 0;

  const handleAddToCart = (sample: GallerySampleItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(sample);
    setAddedSampleId(sample.id);
    setTimeout(() => setAddedSampleId(null), 1600);
  };

  const openInstagram = (sample: GallerySampleItem) => {
    const text = encodeURIComponent(
      `Hello Meghana! I would like to inquire about "${sample.name}" (${sample.purityBadge}) from Parijat Jewels.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section
      id={galleryData.anchorId}
      className={`py-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden ${
        isEven ? 'bg-[#FAF6F4]' : 'bg-[#FAF6F4]/60 border-y border-[#D49AAA]/20'
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
                GALLERY 0{index + 1} — {galleryData.accentBadge}
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase leading-tight">
              {galleryData.title}
            </h2>

            <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] leading-relaxed">
              {galleryData.description}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onOpenOrderModal(galleryData.samples[0])}
              className="px-5 py-2.5 rounded-full border border-[#D49AAA]/50 bg-white/80 hover:bg-[#F2D7DC] text-[#3E2A3A] text-xs font-sans-luxury tracking-wider uppercase font-semibold flex items-center space-x-2 transition-all shadow-sm"
            >
              <Instagram className="w-3.5 h-3.5 text-[#A8788E]" />
              <span>Inquire This Gallery</span>
            </button>
          </div>
        </div>

        {/* 5 Distinct Photo Samples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryData.samples.map((sample, sIdx) => {
            const isFeaturedLarge = sIdx === 0;
            return (
              <motion.div
                key={sample.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: sIdx * 0.08 }}
                className={`group rounded-3xl bg-white border border-[#D49AAA]/30 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between ${
                  isFeaturedLarge ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Photo Stage */}
                <div
                  onClick={() => {
                    setSelectedSample(sample);
                    setZoomImage(sample.image);
                  }}
                  className={`relative overflow-hidden bg-[#F2D7DC]/20 cursor-pointer ${
                    isFeaturedLarge ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={sample.image}
                    alt={sample.name}
                    fill
                    sizes={isFeaturedLarge ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 33vw'}
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/70 via-transparent to-transparent pointer-events-none" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                    <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                      {sample.sampleNumber}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#3E2A3A]/85 backdrop-blur-md text-[#FAF6F4]">
                      {sample.purityBadge}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(sample);
                    }}
                    className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                      isWishlisted(sample.id)
                        ? 'bg-[#6B4A5E] text-white'
                        : 'bg-white/80 text-[#3E2A3A] hover:bg-white'
                    }`}
                    aria-label="Wishlist toggle"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted(sample.id) ? 'fill-current' : ''}`} />
                  </button>

                  {/* Bottom Image Title */}
                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <span className="text-[10px] font-sans-luxury tracking-widest uppercase text-[#D49AAA] block">
                      {sample.originGuild} • {sample.artisanHours} Artisanal Hours
                    </span>
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-light text-[#FAF6F4] truncate">
                      {sample.name}
                    </h3>
                  </div>
                </div>

                {/* Details & Action Footer */}
                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <p className="text-xs text-[#6B4A5E] font-sans-luxury leading-relaxed mb-3 line-clamp-2">
                      {sample.description}
                    </p>

                    <div className="p-3 rounded-xl bg-[#FAF6F4] border border-[#D49AAA]/25 space-y-1 text-xs text-[#3E2A3A]">
                      <div className="flex justify-between">
                        <span className="text-[#A8788E]">Gemstones:</span>
                        <span className="font-serif-luxury italic text-right truncate max-w-[180px]">
                          {sample.gemstone}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#A8788E]">Gross Weight:</span>
                        <strong>{sample.weight}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D49AAA]/20 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#A8788E] block">
                        Investment
                      </span>
                      <span className="font-serif-luxury text-xl font-semibold text-[#3E2A3A]">
                        {formatPrice(sample.price)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedSample(sample);
                          setZoomImage(sample.image);
                        }}
                        className="p-2.5 rounded-full border border-[#D49AAA]/40 text-[#3E2A3A] hover:bg-[#F2D7DC] transition-colors"
                        title="Inspect macro specifications"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => handleAddToCart(sample, e)}
                        className={`px-4 py-2.5 rounded-full text-xs font-sans-luxury tracking-wider uppercase font-semibold flex items-center space-x-1.5 transition-all shadow-md ${
                          addedSampleId === sample.id
                            ? 'bg-emerald-700 text-white'
                            : 'btn-luxury btn-luxury-primary'
                        }`}
                      >
                        {addedSampleId === sample.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>ADD TO BAG</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal Zoom & Full Specification Inspector */}
      <AnimatePresence>
        {selectedSample && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSample(null)}
              className="fixed inset-0 bg-[#241721]/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#FAF6F4] rounded-3xl shadow-2xl border border-[#D49AAA]/30 overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col"
            >
              <button
                onClick={() => setSelectedSample(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#FAF6F4]/90 backdrop-blur-md border border-[#D49AAA]/30 text-[#3E2A3A] hover:bg-[#3E2A3A] hover:text-[#FAF6F4] transition-all shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Gallery & Zoom */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#D49AAA]/30 shadow-md">
                      <Image
                        src={zoomImage || selectedSample.image}
                        alt={selectedSample.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex space-x-3 overflow-x-auto pb-1">
                      {selectedSample.gallery.map((img, i) => (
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

                  {/* Right Specifications */}
                  <div className="lg:col-span-6 space-y-4 text-left">
                    <div>
                      <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block mb-1">
                        {selectedSample.purityBadge} • {selectedSample.originGuild}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#3E2A3A] uppercase leading-tight">
                        {selectedSample.name}
                      </h3>
                      <span className="font-serif-luxury text-2xl font-semibold text-[#3E2A3A] block mt-2">
                        {formatPrice(selectedSample.price)}
                      </span>
                    </div>

                    <p className="text-xs text-[#6B4A5E] font-sans-luxury leading-relaxed">
                      {selectedSample.description} {selectedSample.story}
                    </p>

                    <div className="p-4 rounded-2xl bg-white border border-[#D49AAA]/25 space-y-2 text-xs text-[#6B4A5E]">
                      <p><strong>Gemstones:</strong> {selectedSample.gemstone}</p>
                      <p><strong>Artisan Hours:</strong> {selectedSample.artisanHours} hours by master goldsmiths</p>
                      <p><strong>Dimensions / Drape:</strong> {selectedSample.dimensionSpecs}</p>
                      <p><strong>Hallmarking:</strong> {selectedSample.details.hallmark}</p>
                      <p><strong>Instagram Tag:</strong> <span className="text-[#A8788E]">{selectedSample.instagramTag}</span></p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          addToCart(selectedSample);
                          setSelectedSample(null);
                        }}
                        className="flex-1 btn-luxury btn-luxury-primary py-3.5 rounded-full text-xs font-semibold tracking-wider flex items-center justify-center space-x-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>ADD PIECE TO BAG</span>
                      </button>

                      <button
                        onClick={() => openInstagram(selectedSample)}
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
