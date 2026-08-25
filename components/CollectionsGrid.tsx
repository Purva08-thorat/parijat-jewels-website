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
  ArrowRight,
  Gem,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import { JewelleryProduct } from '@/types';

export default function CollectionsGrid() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const handleAddToCart = (prod: JewelleryProduct, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(prod);
    setAddedId(prod.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  const openWhatsApp = (prod: JewelleryProduct) => {
    const text = encodeURIComponent(
      `👑 *PJ JEWELS BY MEGHANA — ORDER INQUIRY*\n` +
      `----------------------------------------\n` +
      `*Piece:* ${prod.name}\n` +
      `*Purity:* ${prod.karat}\n` +
      `*Price:* ₹${prod.price.toLocaleString('en-IN')}\n\n` +
      `Requesting order booking and insured doorstep dispatch.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  const realms = [
    {
      id: 'bridal',
      title: '01. The Royal Bridal Edit',
      slogan: 'हर सुंदरता, एक खास एहसास',
      tagline: 'Imperial Jadau, Polki & Rani Haar Suites',
      desc: 'Grand 24K gold foil setting, natural Basra pearl strands, Thushi necklaces, and royal bridal trousseau sets.',
      products: PRODUCTS.filter((p) => p.category === 'bridal'),
    },
    {
      id: 'occasional',
      title: '02. Occasional & Sacred Temple Gold',
      slogan: 'परंपरा आमची, विश्वास तुमचा',
      tagline: 'Temple Nagas, Mango Mala & Kasu Mala',
      desc: 'Deep Nakshi repoussé relief, authentic Lakshmi coins, and auspicious emerald-gemstone festoons.',
      products: PRODUCTS.filter((p) => p.category === 'occasional'),
    },
    {
      id: 'casual',
      title: '03. Casual & Everyday Minimal',
      slogan: 'Handpicked with love, just for you.',
      tagline: 'Daily Diamond Polki & Modern Gold Chains',
      desc: 'Lightweight & comfortable pendants, dainty gold chains, minimal earrings, and daily-wear bangles.',
      products: PRODUCTS.filter((p) => p.category === 'casual'),
    },
    {
      id: 'party-wear',
      title: '04. Party Wear & Evening Collars',
      slogan: 'Elegance in every detail, Beauty in every you.',
      tagline: 'Emerald Cascades & Statement Collars',
      desc: 'Commanding diamond-dipped collars, royal sapphire blue drops, and architectural ruby festoon earrings.',
      products: PRODUCTS.filter((p) => p.category === 'party-wear'),
    },
  ];

  return (
    <div className="space-y-28 py-16 px-4 sm:px-6 lg:px-12 relative z-10">
      {realms.map((realm) => (
        <section key={realm.id} id={realm.id} className="max-w-7xl mx-auto scroll-mt-24">
          
          {/* Realm Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#D4AF37]/25 pb-6 text-left">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-scarlet border border-[#D4AF37]/45 text-[#FFF3B0]">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold">
                  {realm.tagline}
                </span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase">
                {realm.title}
              </h2>
              <p className="font-serif-luxury italic text-xs sm:text-sm text-[#FFF3B0]">
                &ldquo;{realm.slogan}&rdquo;
              </p>
              <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 max-w-xl">
                {realm.desc}
              </p>
            </div>

            <button
              onClick={() => {
                const text = encodeURIComponent(`Hello PJ Jewels! I would like to see the full catalogue for ${realm.title}.`);
                window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
              }}
              className="px-5 py-2.5 rounded-full btn-royal-outline text-xs font-sans-luxury uppercase tracking-wider font-semibold flex items-center space-x-2 self-start md:self-auto shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Inquire Realm (+91 9005313005)</span>
            </button>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {realm.products.map((product, pIdx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: pIdx * 0.05 }}
                className="interactive-card group rounded-3xl glass-scarlet border border-[#D4AF37]/35 overflow-hidden shadow-scarlet-depth hover:border-[#D4AF37] hover:shadow-gold-glow transition-all duration-500 flex flex-col justify-between"
              >
                {/* Photo Area */}
                <div
                  onClick={() => {
                    setSelectedProduct(product);
                    setZoomImage(product.image);
                  }}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#2D080E] cursor-pointer"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E] via-transparent to-black/10 pointer-events-none" />

                  {/* Purity Tag */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-bold bg-[#2D080E]/90 backdrop-blur-md text-[#FFF3B0] border border-[#D4AF37]/45 shadow-sm">
                      {product.karat}
                    </span>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                    className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                      isWishlisted(product.id)
                        ? 'bg-[#D4AF37] text-[#2D080E]'
                        : 'bg-[#2D080E]/80 text-[#F4E8C1] hover:bg-[#D4AF37] hover:text-[#2D080E]'
                    }`}
                    aria-label="Wishlist toggle"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
                  </button>

                  {/* Bottom Overlaid Title */}
                  <div className="absolute bottom-3 left-3 right-3 text-left text-white z-10">
                    <span className="text-[9px] font-sans-luxury tracking-widest uppercase text-[#FFF3B0] block font-semibold">
                      {product.subCategory}
                    </span>
                    <h3 className="font-serif-luxury text-base sm:text-lg font-light text-[#F4E8C1] truncate">
                      {product.name}
                    </h3>
                  </div>
                </div>

                {/* Content & Action */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-4 text-left">
                  <p className="text-xs text-[#F4E8C1]/80 font-sans-luxury line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="p-2.5 rounded-xl bg-[#2D080E]/70 border border-[#D4AF37]/25 space-y-1 text-xs text-[#F4E8C1]">
                    <div className="flex justify-between">
                      <span className="text-[#D4AF37]/90">Gross Weight:</span>
                      <strong>{product.weight}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#D4AF37]/25 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#FFF3B0] block font-bold">
                        Investment
                      </span>
                      <span className="font-serif-luxury text-lg font-semibold text-[#F4E8C1]">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => openWhatsApp(product)}
                        className="p-2 rounded-full border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 transition-colors"
                        title="Inquire on WhatsApp (+91 9005313005)"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setZoomImage(product.image);
                        }}
                        className="p-2 rounded-full border border-[#D4AF37]/40 text-[#F4E8C1] hover:bg-[#D4AF37]/20 transition-colors"
                        title="Quick View"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className={`px-3 py-2 rounded-full text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center space-x-1 transition-all ${
                          addedId === product.id ? 'bg-emerald-700 text-white' : 'btn-royal-gold'
                        }`}
                      >
                        {addedId === product.id ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>ADDED</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3 h-3" />
                            <span>BAG</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      ))}

      {/* Quick View & Specification Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#2D080E]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl rounded-3xl glass-scarlet border-2 border-[#D4AF37]/50 shadow-2xl overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col text-left"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#2D080E]/85 border border-[#D4AF37]/45 text-[#F4E8C1] hover:bg-[#D4AF37] hover:text-[#2D080E] transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Gallery */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#2D080E] border border-[#D4AF37]/35 shadow-md">
                      <Image
                        src={zoomImage || selectedProduct.image}
                        alt={selectedProduct.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex space-x-2.5 overflow-x-auto pb-1">
                      {selectedProduct.gallery.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setZoomImage(img)}
                          className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-[#D4AF37]/45 flex-shrink-0"
                        >
                          <Image src={img} alt="thumb" fill className="object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-bold text-[#FFF3B0] block mb-1">
                        {selectedProduct.karat} • {selectedProduct.subCategory}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#F4E8C1] uppercase leading-tight">
                        {selectedProduct.name}
                      </h3>
                      <span className="font-serif-luxury text-2xl font-semibold text-[#FFF3B0] block mt-1">
                        {formatPrice(selectedProduct.price)}
                      </span>
                    </div>

                    <p className="text-xs text-[#F4E8C1]/85 leading-relaxed font-sans-luxury">
                      {selectedProduct.description} {selectedProduct.story}
                    </p>

                    <div className="p-4 rounded-2xl bg-[#2D080E]/75 border border-[#D4AF37]/30 space-y-2 text-xs text-[#F4E8C1]/85">
                      <p><strong>Gemstones:</strong> {selectedProduct.gemstone}</p>
                      <p><strong>Gross Weight:</strong> {selectedProduct.weight}</p>
                      <p><strong>Purity Hallmark:</strong> {selectedProduct.details.hallmark}</p>
                      <p><strong>Insured Delivery:</strong> {selectedProduct.details.shipping}</p>
                    </div>

                    <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
                      <button
                        onClick={() => {
                          addToCart(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className="flex-1 btn-royal-gold py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-gold-glow"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>ADD PIECE TO BAG</span>
                      </button>

                      <button
                        onClick={() => openWhatsApp(selectedProduct)}
                        className="px-6 py-3.5 rounded-full border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366]/15 text-xs font-sans-luxury uppercase tracking-wider font-bold flex items-center justify-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp Order</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
