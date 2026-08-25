'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, SlidersHorizontal, Search, RotateCcw } from 'lucide-react';
import { JewelleryProduct, JewelleryCategory } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: JewelleryProduct[];
  selectedCategory: JewelleryCategory;
  onSelectCategory: (cat: JewelleryCategory) => void;
  currency: 'INR' | 'USD';
  wishlistIds: string[];
  onToggleWishlist: (product: JewelleryProduct) => void;
  onQuickView: (product: JewelleryProduct) => void;
  onAddToCart: (product: JewelleryProduct) => void;
}

export default function ProductGrid({
  products,
  selectedCategory,
  onSelectCategory,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [metalFilter, setMetalFilter] = useState<string>('All Metals');

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Subcategory match
      if (selectedSubCategory !== 'All' && item.subCategory !== selectedSubCategory) {
        return false;
      }
      // Metal filter match
      if (metalFilter !== 'All Metals' && !item.metalsAvailable.some(m => m.includes(metalFilter))) {
        return false;
      }
      // Search query match
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesGem = item.gemstone.toLowerCase().includes(q);
        const matchesSub = item.subCategory.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        if (!matchesName && !matchesGem && !matchesSub && !matchesDesc) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured
    });
  }, [products, selectedCategory, selectedSubCategory, metalFilter, searchQuery, sortBy]);

  // Extract available subcategories based on current category
  const subCategories = useMemo(() => {
    const list = products
      .filter((p) => selectedCategory === 'all' || p.category === selectedCategory)
      .map((p) => p.subCategory);
    return ['All', ...Array.from(new Set(list))];
  }, [products, selectedCategory]);

  return (
    <section id="catalog-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6F4]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/30 text-[#6B4A5E] mb-3">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
              THE HEIRLOOM GALLERY
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-3">
            Exquisite Creations
          </h2>
          <p className="font-sans-luxury text-sm text-[#6B4A5E]">
            Handcrafted with 22K certified hallmarked gold, uncut Polki diamonds, and unheated royal gemstones.
          </p>
        </div>

        {/* Main Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {[
            { id: 'all' as JewelleryCategory, label: 'All Collections' },
            { id: 'bridal' as JewelleryCategory, label: 'The Bridal Edit' },
            { id: 'traditional' as JewelleryCategory, label: 'Traditional Heirlooms' },
            { id: 'everyday' as JewelleryCategory, label: 'Everyday, Elevated' },
            { id: 'occasion' as JewelleryCategory, label: 'Occasion & Soiree' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onSelectCategory(tab.id);
                setSelectedSubCategory('All');
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-sans-luxury tracking-[0.16em] uppercase transition-all duration-300 ${
                selectedCategory === tab.id
                  ? 'bg-[#3E2A3A] text-[#FAF6F4] shadow-md'
                  : 'bg-[#F2D7DC]/40 text-[#6B4A5E] hover:bg-[#F2D7DC] hover:text-[#3E2A3A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Subcategories & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#D49AAA]/25 shadow-sm mb-10">
          
          {/* Subcategory Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <span className="text-[11px] font-sans-luxury uppercase text-[#A8788E] tracking-wider font-semibold whitespace-nowrap pl-2">
              Type:
            </span>
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubCategory(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-sans-luxury whitespace-nowrap transition-colors ${
                  selectedSubCategory === sub
                    ? 'bg-[#6B4A5E] text-[#FAF6F4] font-medium'
                    : 'bg-[#FAF6F4] text-[#6B4A5E] hover:bg-[#F2D7DC] hover:text-[#3E2A3A]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Right Controls: Search, Metal & Sort */}
          <div className="flex flex-wrap items-center justify-end gap-3 w-full md:w-auto">
            {/* Search within catalog */}
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A8788E]" />
              <input
                type="text"
                placeholder="Filter by stone/name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF6F4] border border-[#D49AAA]/30 text-xs text-[#3E2A3A] placeholder-[#A8788E]/70 focus:outline-none focus:border-[#6B4A5E]"
              />
            </div>

            {/* Metal Select */}
            <select
              value={metalFilter}
              onChange={(e) => setMetalFilter(e.target.value)}
              className="py-1.5 px-3 rounded-xl bg-[#FAF6F4] border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E] cursor-pointer"
            >
              <option value="All Metals">All Metals</option>
              <option value="22K Yellow Gold">22K Yellow Gold</option>
              <option value="18K Rose Gold">18K Rose Gold</option>
              <option value="Platinum">Platinum</option>
              <option value="Antique Jadau Gold">Antique Jadau</option>
            </select>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-1.5 px-3 rounded-xl bg-[#FAF6F4] border border-[#D49AAA]/30 text-xs text-[#3E2A3A] focus:outline-none focus:border-[#6B4A5E] cursor-pointer"
            >
              <option value="featured">Featured Heirlooms</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Count & Active Filter Indicator */}
        <div className="flex justify-between items-center text-xs font-sans-luxury text-[#A8788E] mb-6 px-1">
          <span>Showing {filteredProducts.length} handcrafted pieces</span>
          {(searchQuery || selectedSubCategory !== 'All' || metalFilter !== 'All Metals') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubCategory('All');
                setMetalFilter('All Metals');
              }}
              className="flex items-center space-x-1 text-[#6B4A5E] hover:text-[#3E2A3A] underline"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#D49AAA]/20 p-8">
            <Sparkles className="w-8 h-8 text-[#D49AAA] mx-auto mb-3" />
            <h3 className="font-serif-luxury text-2xl text-[#3E2A3A] mb-2">
              No matching pieces found
            </h3>
            <p className="text-xs text-[#6B4A5E] mb-6">
              Try adjusting your filters or search terms to discover our creations.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubCategory('All');
                setMetalFilter('All Metals');
                onSelectCategory('all');
              }}
              className="btn-luxury btn-luxury-outline px-6 py-2.5 rounded-full text-xs font-medium"
            >
              View All Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
