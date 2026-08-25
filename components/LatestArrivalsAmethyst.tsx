'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight, ShoppingBag, Eye, Heart, ShieldCheck, Gem, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { JewelleryProduct } from '@/types';

const AMETHYST_PIECES: JewelleryProduct[] = [
  {
    id: 'ame-01',
    name: 'The Orchid Amethyst & Brilliant Solitaire Cascade',
    category: 'occasion',
    subCategory: 'VIP Limited Edition',
    price: 580000,
    originalPrice: 620000,
    rating: 5.0,
    reviewCount: 24,
    image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=800&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=800&q=85',
    ],
    description: 'A sovereign evening masterpiece featuring custom-faceted Zambian Amethysts paired with VVS diamond stars in 18K rose gold.',
    story: 'Handcrafted over 190 hours for modern red carpet galas and reception soirees.',
    karat: '18K Rose Gold & Amethyst',
    gemstone: 'Zambian Royal Amethyst (38 cts), Brilliant Diamonds (14.2 cts)',
    weight: '118.0 grams',
    badge: 'Limited Edition',
    inStock: true,
    metalsAvailable: ['18K Rose Gold', '18K White Gold'],
    details: {
      craftsmanship: 'Micro-prong setting with custom cut gemstone bezels.',
      gemstoneSpecs: '38 cts Amethyst, 14.2 cts VVS Diamonds.',
      hallmark: '18K BIS Hallmarked with IGI Diamond Dossier.',
      shipping: 'Armored secured delivery in velvet chest.'
    }
  },
  {
    id: 'ame-02',
    name: 'Misty Amethyst & Syndicate Polki Choker Suite',
    category: 'bridal',
    subCategory: 'VIP Limited Edition',
    price: 720000,
    originalPrice: 770000,
    rating: 5.0,
    reviewCount: 31,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85',
    ],
    description: 'Imperial Jadau choker enriched with soft misty amethyst droplets and unheated Basra seed pearls.',
    story: 'Blends ancient Mughal stone-setting with contemporary royal purple nuances.',
    karat: '22K Solid Gold',
    gemstone: 'Syndicate Polki (24.8 cts), Misty Amethyst drops (42 cts)',
    weight: '156.4 grams',
    badge: 'VIP Masterpiece',
    inStock: true,
    metalsAvailable: ['22K Yellow Gold', 'Antique Jadau Gold'],
    details: {
      craftsmanship: '24K gold foil Jadau inlay with reverse enamel.',
      gemstoneSpecs: '24.8 cts Polki, 42 cts Amethyst.',
      hallmark: 'BIS 916 Assayed.',
      shipping: 'Armored courier.'
    }
  },
  {
    id: 'ame-03',
    name: 'Twilight Violet Sapphire & Diamond Drop Earrings',
    category: 'occasion',
    subCategory: 'VIP Limited Edition',
    price: 340000,
    originalPrice: 365000,
    rating: 4.9,
    reviewCount: 18,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',
    ],
    description: 'Chandelier ear pendants showcasing oval Ceylon violet sapphires and brilliant diamond arches that frame the face with celestial radiance.',
    story: 'Designed with articulated movement to catch evening candlelight.',
    karat: '18K White Gold',
    gemstone: 'Ceylon Violet Sapphires (16.5 cts), Diamonds (8.2 cts)',
    weight: '34.5 grams (pair)',
    badge: 'New Arrival',
    inStock: true,
    metalsAvailable: ['18K White Gold', '18K Rose Gold'],
    details: {
      craftsmanship: 'Hand-pegged stone suspension.',
      gemstoneSpecs: '16.5 cts Sapphires, 8.2 cts Diamonds.',
      hallmark: '18K BIS.',
      shipping: 'Insured express delivery.'
    }
  },
  {
    id: 'ame-04',
    name: 'The Empress Amethyst & Rose Gold Statement Collar',
    category: 'occasion',
    subCategory: 'VIP Limited Edition',
    price: 640000,
    originalPrice: 685000,
    rating: 5.0,
    reviewCount: 27,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85',
    ],
    description: 'A regal collar with geometric baguette-cut amethysts alternating with rose-cut Polki diamonds on a sculptured gold neck-ring.',
    story: 'The crowning jewel of the modern Parijat high-jewellery portfolio.',
    karat: '18K Rose Gold',
    gemstone: 'Orchid Amethysts (32 cts), Polki Diamonds (19.4 cts)',
    weight: '142.0 grams',
    badge: 'VIP Limited Edition',
    inStock: true,
    metalsAvailable: ['18K Rose Gold'],
    details: {
      craftsmanship: 'Precision micro-channel setting.',
      gemstoneSpecs: '32 cts Amethyst, 19.4 cts Polki.',
      hallmark: '18K BIS.',
      shipping: 'Armored escort.'
    }
  },
];

export default function LatestArrivalsAmethyst() {
  const { addToCart, isWishlisted, toggleWishlist, formatPrice } = useCart();
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const offset = direction === 'left' ? -380 : 380;
      carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const openWhatsApp = (prod: JewelleryProduct) => {
    const text = encodeURIComponent(
      `Hello! I would like to inquire about the VIP Limited Edition piece "${prod.name}" from the Orchid Amethyst Collection.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="latest-arrivals" className="py-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden bg-[#2D080E]/70 border-y border-[#A37081]/30">
      {/* Background Orchid Amethyst Aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full opacity-35 blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7A3E65 0%, #4C223E 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#7A3E65]/50 border border-[#A37081]/50 text-[#F4E8C1]">
              <Gem className="w-3.5 h-3.5 text-[#A37081]" />
              <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
                VIP LATEST ARRIVALS • ORCHID AMETHYST & ROSE GOLD
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#F4E8C1] tracking-tight uppercase">
              The Amethyst Vault
            </h2>

            <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/75 max-w-xl leading-relaxed">
              Limited-edition contemporary heirlooms combining rare purple gems, syndicate Polki diamonds, and warm 18K rose gold settings.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full glass-amethyst border border-[#A37081]/40 text-[#F4E8C1] hover:bg-[#7A3E65] transition-all shadow-md"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full glass-amethyst border border-[#A37081]/40 text-[#F4E8C1] hover:bg-[#7A3E65] transition-all shadow-md"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Smooth Carousel */}
        <div
          ref={carouselRef}
          className="flex space-x-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
        >
          {AMETHYST_PIECES.map((piece) => (
            <div
              key={piece.id}
              className="w-[300px] sm:w-[360px] flex-shrink-0 snap-start rounded-3xl glass-amethyst border border-[#A37081]/40 overflow-hidden shadow-amethyst-glow flex flex-col justify-between group hover:border-[#F4E8C1] transition-all duration-500"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#4C223E]/80">
                <Image
                  src={piece.image}
                  alt={piece.name}
                  fill
                  sizes="360px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4C223E] via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#7A3E65]/90 backdrop-blur-md text-[#FFF3B0] border border-[#A37081]/50 shadow-sm">
                    {piece.badge}
                  </span>
                </div>

                <button
                  onClick={() => toggleWishlist(piece)}
                  className={`absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    isWishlisted(piece.id)
                      ? 'bg-[#A37081] text-white'
                      : 'bg-[#4C223E]/80 text-[#F4E8C1] hover:bg-[#A37081]'
                  }`}
                  aria-label="Wishlist toggle"
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted(piece.id) ? 'fill-current' : ''}`} />
                </button>

                <div className="absolute bottom-3 left-3.5 right-3.5 text-left text-white z-10">
                  <span className="text-[9px] font-sans-luxury tracking-widest uppercase text-[#A37081] block">
                    {piece.karat}
                  </span>
                  <h3 className="font-serif-luxury text-lg font-light text-[#F4E8C1] truncate">
                    {piece.name}
                  </h3>
                </div>
              </div>

              {/* Content & Action */}
              <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                <p className="text-xs text-[#F4E8C1]/75 font-sans-luxury line-clamp-2 leading-relaxed">
                  {piece.description}
                </p>

                <div className="p-3 rounded-xl bg-[#4C223E]/60 border border-[#A37081]/30 space-y-1 text-xs text-[#F4E8C1]/80">
                  <div className="flex justify-between">
                    <span className="text-[#A37081]">Gemstones:</span>
                    <span className="font-serif-luxury italic text-right truncate max-w-[170px]">
                      {piece.gemstone}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A37081]">Gross Weight:</span>
                    <strong>{piece.weight}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#A37081]/30 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-[#A37081] block">
                      VIP Investment
                    </span>
                    <span className="font-serif-luxury text-lg font-semibold text-[#F4E8C1]">
                      {formatPrice(piece.price)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => openWhatsApp(piece)}
                      className="px-3.5 py-2 rounded-full border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 text-xs font-sans-luxury uppercase tracking-wider font-semibold flex items-center space-x-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Inquire</span>
                    </button>

                    <button
                      onClick={() => addToCart(piece)}
                      className="btn-royal-gold px-4 py-2 rounded-full text-xs font-sans-luxury uppercase tracking-wider font-semibold flex items-center space-x-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>BAG</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
