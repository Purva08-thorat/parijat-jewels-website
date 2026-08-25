'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { JewelleryProduct } from '@/types';

interface ProductCardProps {
  product: JewelleryProduct;
  currency: 'INR' | 'USD';
  isWishlisted: boolean;
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
}

export default function ProductCard({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const formatPrice = (priceINR: number) => {
    if (currency === 'USD') {
      const usdPrice = Math.round(priceINR / 83.5);
      return `$${usdPrice.toLocaleString('en-US')}`;
    }
    return `₹${priceINR.toLocaleString('en-IN')}`;
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-[#FAF6F4] border border-[#D49AAA]/25 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#D49AAA]/50 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onQuickView(product)}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F2D7DC]/20 cursor-pointer">
        {/* Primary Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover object-center transition-all duration-700 ${
            isHovered && product.hoverImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary Hover Image */}
        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover object-center absolute inset-0 transition-all duration-700 ${
              isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        )}

        {/* Badge Indicator */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#3E2A3A]/85 backdrop-blur-md text-[#FAF6F4] shadow-sm">
              {product.badge}
            </span>
          </div>
        )}

        {/* Wishlist Heart Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 shadow-sm ${
            isWishlisted
              ? 'bg-[#6B4A5E] text-[#FAF6F4]'
              : 'bg-[#FAF6F4]/85 text-[#3E2A3A] hover:bg-[#FAF6F4] hover:text-[#6B4A5E]'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Action Bar (Quick View & Quick Add) */}
        <div
          className={`absolute inset-x-3 bottom-3 z-10 flex items-center space-x-2 transition-all duration-400 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] hover:bg-[#3E2A3A] hover:text-[#FAF6F4] rounded-xl text-[11px] font-sans-luxury tracking-widest uppercase font-medium flex items-center justify-center space-x-1.5 transition-all shadow-md"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>QUICK VIEW</span>
          </button>
          
          <button
            onClick={handleAddClick}
            className={`w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md transition-all shadow-md ${
              addedAnimation
                ? 'bg-emerald-600 text-[#FAF6F4]'
                : 'bg-[#3E2A3A] hover:bg-[#6B4A5E] text-[#FAF6F4]'
            }`}
            aria-label="Add to bag"
          >
            {addedAnimation ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Subcategory & Karat */}
          <div className="flex items-center justify-between text-[11px] font-sans-luxury tracking-wider text-[#A8788E] mb-1">
            <span>{product.subCategory}</span>
            <span>{product.karat}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-serif-luxury text-lg sm:text-xl font-medium text-[#3E2A3A] group-hover:text-[#6B4A5E] transition-colors leading-snug mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Gemstone specs preview */}
          <p className="text-xs text-[#6B4A5E] line-clamp-1 mb-3">
            {product.gemstone}
          </p>
        </div>

        {/* Price & Rating Row */}
        <div className="flex items-center justify-between pt-3 border-t border-[#D49AAA]/20">
          <div className="flex items-baseline space-x-2">
            <span className="font-serif-luxury text-lg sm:text-xl font-semibold text-[#3E2A3A]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#A8788E] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Hallmarked Pill */}
          <span className="text-[10px] tracking-wider uppercase font-semibold text-[#D4AF37] flex items-center space-x-1">
            <Sparkles className="w-2.5 h-2.5" />
            <span>BIS 916</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
