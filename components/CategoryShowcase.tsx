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
  ArrowRight,
  Gem,
  X,
  MessageCircle,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import { JewelleryProduct } from '@/types';

export default function CategoryShowcase() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const [activeTab, setActiveTab] = useState<'all' | 'bridal' | 'traditional' | 'everyday' | 'occasion'>('all');
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Masterpieces', desc: 'The entire high-jewellery vault' },
    { id: 'bridal', name: 'Bridal Edit', desc: 'Imperial Jadau, Polki & Rani Haars' },
    { id: 'traditional', name: 'Occasion & Temple', desc: 'Sacred Temple Nagas & Mango Mala' },
    { id: 'occasion', name: 'Party Wear & Soiree', desc: 'Diamond Cascades & Cocktail Collars' },
    { id: 'everyday', name: 'Casual & Minimal', desc: 'Solitaire Polki & Modern Chains' },
  ];

  const filteredProducts =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  const handleAddToCart = (prod: JewelleryProduct, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(prod);
    setAddedId(prod.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  const openWhatsApp = (prod: JewelleryProduct) => {
    const text = encodeURIComponent(
      `Hello! I would like to inquire about "${prod.name}" (${prod.karat}) from Parijat Heirloom.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="collections" className="py-24 px-4 sm:px-6 lg:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-scarlet border border-[#D4AF37]/35 text-[#F4E8C1]">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF3B0]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
              CURATED HEIRLOOM COLLECTIONS
            </span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#F4E8C1] tracking-tight uppercase leading-tight">
            High Jewellery Realms
          </h2>

          <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/75 max-w-2xl mx-auto leading-relaxed">
            Meticulously categorized into bridal trousseaus, sacred temple sets, celebratory cocktail wear, and understated everyday luxury.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-sans-luxury tracking-wider uppercase transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'btn-royal-gold shadow-gold-glow'
                    : 'glass-scarlet text-[#F4E8C1]/80 hover:text-[#FFF3B0] hover:border-[#D4AF37]/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Realms Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="interactive-card group rounded-3xl glass-scarlet border border-[#D4AF37]/30 overflow-hidden shadow-scarlet-depth hover:border-[#D4AF37] hover:shadow-gold-glow transition-all duration-500 flex flex-col justify-between"
            >
              {/* Product Photo Stage */}
              <div
                onClick={() => setSelectedProduct(product)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#2D080E] cursor-pointer"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D080E]/85 via-transparent to-black/10 pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 z-10 flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#2D080E]/90 backdrop-blur-md text-[#FFF3B0] border border-[#D4AF37]/40 shadow-sm">
                    {product.karat}
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  className={`absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    isWishlisted(product.id)
                      ? 'bg-[#D4AF37] text-[#2D080E]'
                      : 'bg-[#2D080E]/70 text-[#F4E8C1] hover:bg-[#D4AF37] hover:text-[#2D080E]'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
                </button>

                {/* Bottom Overlaid Title */}
                <div className="absolute bottom-3 left-3.5 right-3.5 text-left text-white z-10">
                  <span className="text-[9px] font-sans-luxury tracking-widest uppercase text-[#FFF3B0] block">
                    {product.subCategory}
                  </span>
                  <h3 className="font-serif-luxury text-lg font-light text-[#F4E8C1] truncate">
                    {product.name}
                  </h3>
                </div>
              </div>

              {/* Card Footer & Action */}
              <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                <p className="text-xs text-[#F4E8C1]/70 font-sans-luxury line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#FFF3B0] block">
                      Price Investment
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#F4E8C1]">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="p-2 rounded-full border border-[#D4AF37]/40 text-[#F4E8C1] hover:bg-[#D4AF37]/20 transition-colors"
                      title="Quick inspection"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className={`px-3.5 py-2 rounded-full text-xs font-sans-luxury tracking-wider uppercase font-semibold flex items-center space-x-1 transition-all ${
                        addedId === product.id
                          ? 'bg-emerald-700 text-white'
                          : 'btn-royal-gold'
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
      </div>

      {/* Quick Inspection Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#2D080E]/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl rounded-3xl glass-scarlet border-2 border-[#D4AF37]/50 shadow-2xl overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col text-left"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-[#2D080E]/80 border border-[#D4AF37]/40 text-[#F4E8C1] hover:bg-[#D4AF37] hover:text-[#2D080E] transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#2D080E] border border-[#D4AF37]/30">
                    <Image
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-semibold text-[#FFF3B0] block mb-1">
                        {selectedProduct.karat}
                      </span>
                      <h3 className="font-serif-luxury text-2xl font-light text-[#F4E8C1] uppercase leading-tight">
                        {selectedProduct.name}
                      </h3>
                      <span className="font-serif-luxury text-2xl font-semibold text-[#F4E8C1] block mt-1">
                        {formatPrice(selectedProduct.price)}
                      </span>
                    </div>

                    <p className="text-xs text-[#F4E8C1]/80 leading-relaxed font-sans-luxury">
                      {selectedProduct.description} {selectedProduct.story}
                    </p>

                    <div className="p-3.5 rounded-xl bg-[#2D080E]/60 border border-[#D4AF37]/25 space-y-1.5 text-xs text-[#F4E8C1]/80">
                      <p><strong>Gemstones:</strong> {selectedProduct.gemstone}</p>
                      <p><strong>Gross Weight:</strong> {selectedProduct.weight}</p>
                      <p><strong>Hallmarking:</strong> {selectedProduct.details.hallmark}</p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                      <button
                        onClick={() => {
                          addToCart(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className="flex-1 btn-royal-gold py-3 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>ADD TO BAG</span>
                      </button>

                      <button
                        onClick={() => openWhatsApp(selectedProduct)}
                        className="px-5 py-3 rounded-full border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 text-xs font-sans-luxury uppercase tracking-wider font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Inquire</span>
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
