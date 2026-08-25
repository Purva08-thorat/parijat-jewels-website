'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Heart,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Star,
  Check,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { JewelleryProduct, MetalType } from '@/types';

interface ProductDetailModalProps {
  product: JewelleryProduct | null;
  currency: 'INR' | 'USD';
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct, metal: MetalType, size?: string, quantity?: number) => void;
  onBuyNow: (product: JewelleryProduct, metal: MetalType, size?: string, quantity?: number) => void;
  onSelectProduct: (product: JewelleryProduct) => void;
  allProducts: JewelleryProduct[];
}

export default function ProductDetailModal({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  allProducts,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedMetal, setSelectedMetal] = useState<MetalType>(product.metalsAvailable[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes ? product.sizes[0] : '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'craft' | 'specs' | 'shipping' | 'care'>('craft');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [addedAnimation, setAddedAnimation] = useState(false);

  const formatPrice = (priceINR: number) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(priceINR / 83.5);
      return `$${usdPrice.toLocaleString('en-US')}`;
    }
    return `₹${priceINR.toLocaleString('en-IN')}`;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedMetal, selectedSize, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const openWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Hello PJ Jewels by Meghana! I would like to order "${product.name}" (${selectedMetal}, Qty: ${quantity}) priced at ₹${(product.price * quantity).toLocaleString('en-IN')}.`
    );
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 md:p-8">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#2D080E]/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#4A0E17] text-[#F4E8C1] rounded-3xl shadow-2xl border-2 border-[#D4AF37]/50 overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col"
        >
          {/* Top Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#2D080E]/90 backdrop-blur-md border border-[#D4AF37]/45 flex items-center justify-center text-[#F4E8C1] hover:bg-[#D4AF37] hover:text-[#2D080E] transition-all shadow-md"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Body Scroll Area */}
          <div className="overflow-y-auto p-6 sm:p-8 md:p-10 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* Left Column: Image Gallery & High-Res Zoom */}
              <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
                
                {/* Thumbnails list */}
                <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-h-[500px] scrollbar-none">
                  {product.gallery.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        selectedImage === imgUrl
                          ? 'border-[#D4AF37] shadow-gold-glow scale-95'
                          : 'border-[#D4AF37]/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Primary Interactive Zoom Canvas */}
                <div
                  className="relative flex-1 aspect-square rounded-2xl overflow-hidden bg-[#2D080E] border border-[#D4AF37]/35 shadow-inner cursor-zoom-in group"
                  onMouseEnter={() => setIsZoomed(true)}
                  onMouseLeave={() => setIsZoomed(false)}
                  onMouseMove={handleMouseMove}
                >
                  <Image
                    src={selectedImage}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover object-center transition-transform duration-200 ${
                      isZoomed ? 'scale-150' : 'scale-100'
                    }`}
                    style={
                      isZoomed
                        ? {
                            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                          }
                        : undefined
                    }
                  />

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-10 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-bold bg-[#2D080E]/90 backdrop-blur-md text-[#FFF3B0] border border-[#D4AF37]/45">
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Hover hint */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#2D080E]/80 backdrop-blur-sm text-[10px] text-[#FFF3B0] pointer-events-none border border-[#D4AF37]/30">
                    Hover to Zoom
                  </div>
                </div>
              </div>

              {/* Right Column: Product Information & Purchase Suite */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  {/* Category & Karat Badge */}
                  <div className="flex items-center justify-between text-xs font-sans-luxury tracking-widest text-[#FFF3B0] uppercase mb-2 font-bold">
                    <span>{product.category} • {product.subCategory}</span>
                    <span className="text-[#D4AF37] font-semibold flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{product.karat}</span>
                    </span>
                  </div>

                  {/* Product Title */}
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#F4E8C1] tracking-tight leading-snug mb-3">
                    {product.name}
                  </h2>

                  {/* Rating & Reviews */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="flex items-center text-[#D4AF37]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(product.rating) ? 'fill-current' : 'opacity-40'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-sans-luxury text-[#F4E8C1]/80">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline space-x-3 mb-6 pb-6 border-b border-[#D4AF37]/25">
                    <span className="font-serif-luxury text-3xl font-bold text-[#FFF3B0]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#F4E8C1]/60 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    <span className="text-[11px] text-[#F4E8C1]/75 tracking-wider">
                      (Includes all taxes & insured transit)
                    </span>
                  </div>

                  {/* Story & Description */}
                  <p className="text-xs sm:text-sm text-[#F4E8C1]/85 font-sans-luxury leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Metal Choice Selector */}
                  <div className="mb-6">
                    <label className="block text-[11px] font-sans-luxury tracking-widest uppercase font-semibold text-[#FFF3B0] mb-2.5">
                      Select Precious Metal: <span className="text-[#F4E8C1] font-normal">{selectedMetal}</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {product.metalsAvailable.map((metal) => (
                        <button
                          key={metal}
                          onClick={() => setSelectedMetal(metal)}
                          className={`py-2 px-3 rounded-xl text-xs font-sans-luxury text-left border transition-all ${
                            selectedMetal === metal
                              ? 'border-[#D4AF37] bg-[#631726] text-[#FFF3B0] shadow-gold-glow font-bold'
                              : 'border-[#D4AF37]/30 bg-[#2D080E]/70 text-[#F4E8C1] hover:border-[#D4AF37]/60'
                          }`}
                        >
                          {metal}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sizes (if available) */}
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[11px] font-sans-luxury tracking-widest uppercase font-semibold text-[#FFF3B0]">
                          Select Size: <span className="text-[#F4E8C1] font-normal">{selectedSize}</span>
                        </label>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setSelectedSize(sz)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-sans-luxury border transition-all ${
                              selectedSize === sz
                                ? 'border-[#D4AF37] bg-[#631726] text-[#FFF3B0] font-bold'
                                : 'border-[#D4AF37]/30 bg-[#2D080E]/70 text-[#F4E8C1] hover:border-[#D4AF37]/60'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity & CTA Buttons */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3">
                      {/* Quantity selector */}
                      <div className="flex items-center border border-[#D4AF37]/40 rounded-xl bg-[#2D080E] p-1">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-8 h-8 flex items-center justify-center text-[#F4E8C1] hover:bg-[#631726] rounded-lg transition-colors text-sm font-semibold"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-sans-luxury font-bold text-[#FFF3B0]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#F4E8C1] hover:bg-[#631726] rounded-lg transition-colors text-sm font-semibold"
                        >
                          +
                        </button>
                      </div>

                      {/* Add to Bag Button */}
                      <button
                        onClick={handleAddToCart}
                        className={`flex-1 py-3.5 px-6 rounded-full text-xs font-sans-luxury tracking-[0.2em] uppercase font-bold flex items-center justify-center space-x-2 transition-all shadow-gold-glow ${
                          addedAnimation
                            ? 'bg-emerald-700 text-white'
                            : 'btn-royal-gold'
                        }`}
                      >
                        {addedAnimation ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>ADDED TO BAG</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>ADD TO BAG</span>
                          </>
                        )}
                      </button>

                      {/* Wishlist Toggle Button */}
                      <button
                        onClick={() => onToggleWishlist(product)}
                        className={`p-3.5 rounded-full border transition-all ${
                          isWishlisted
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#2D080E] shadow-sm'
                            : 'border-[#D4AF37]/40 bg-[#2D080E] text-[#F4E8C1] hover:border-[#D4AF37]'
                        }`}
                        aria-label="Wishlist toggle"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Instant WhatsApp Order Button */}
                    <button
                      onClick={openWhatsAppOrder}
                      className="w-full py-3.5 rounded-full border border-[#25D366]/60 text-[#25D366] bg-[#25D366]/15 hover:bg-[#25D366]/25 text-xs font-sans-luxury tracking-[0.18em] uppercase font-bold shadow-md flex items-center justify-center space-x-2 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>DIRECT WHATSAPP ORDER (+91 9005313005)</span>
                    </button>
                  </div>
                </div>

                {/* Information Tabs */}
                <div className="border-t border-[#D4AF37]/25 pt-4">
                  <div className="flex border-b border-[#D4AF37]/20 mb-3 text-xs font-sans-luxury tracking-wider">
                    {[
                      { id: 'craft', label: 'Craftsmanship' },
                      { id: 'specs', label: 'Hallmarking & Specs' },
                      { id: 'shipping', label: 'Insured Delivery' },
                      { id: 'care', label: 'Jewellery Care' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`pb-2 mr-4 transition-colors relative ${
                          activeTab === tab.id
                            ? 'text-[#FFF3B0] font-bold'
                            : 'text-[#F4E8C1]/70 hover:text-[#F4E8C1]'
                        }`}
                      >
                        {tab.label}
                        {activeTab === tab.id && (
                          <motion.div
                            layoutId="activeModalTab"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="text-xs text-[#F4E8C1]/85 font-sans-luxury leading-relaxed min-h-[60px]">
                    {activeTab === 'craft' && (
                      <p>{product.details.craftsmanship} {product.story}</p>
                    )}
                    {activeTab === 'specs' && (
                      <div className="space-y-1">
                        <p><strong>Gemstone Specs:</strong> {product.details.gemstoneSpecs}</p>
                        <p><strong>Gross Weight:</strong> {product.weight}</p>
                        <p><strong>Assay & Hallmarking:</strong> {product.details.hallmark}</p>
                      </div>
                    )}
                    {activeTab === 'shipping' && (
                      <p>{product.details.shipping} Encased in a handcrafted velvet keepsake box with authenticity certificate.</p>
                    )}
                    {activeTab === 'care' && (
                      <p>Store in the provided velvet pouch away from moisture and direct perfumes. Clean gently with a soft microfibre polishing cloth.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Related Products Recommendation Row */}
            {relatedProducts.length > 0 && (
              <div className="mt-12 pt-8 border-t border-[#D4AF37]/25">
                <h3 className="font-serif-luxury text-xl font-light text-[#F4E8C1] uppercase tracking-wider mb-6">
                  Complementary Heirlooms
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedProducts.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => {
                        onSelectProduct(rel);
                        setSelectedImage(rel.image);
                        setSelectedMetal(rel.metalsAvailable[0]);
                      }}
                      className="group p-3 rounded-2xl bg-[#631726]/60 border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all cursor-pointer flex items-center space-x-3 shadow-sm"
                    >
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#2D080E] flex-shrink-0 border border-[#D4AF37]/30">
                        <Image
                          src={rel.image}
                          alt={rel.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif-luxury text-sm font-medium text-[#F4E8C1] truncate group-hover:text-[#FFF3B0] transition-colors">
                          {rel.name}
                        </h4>
                        <span className="font-serif-luxury text-xs text-[#FFF3B0] font-semibold block">
                          {formatPrice(rel.price)}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
