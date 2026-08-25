'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sparkles, Check, Copy, ArrowRight, ShieldCheck, Gem } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface PaletteTheme {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  surfaceColor: string;
  accentColor: string;
  swatches: { name: string; hex: string }[];
  featuredPiece: {
    title: string;
    karat: string;
    gemstones: string;
    image: string;
    specs: string;
    price: number;
  };
}

const PALETTE_THEMES: PaletteTheme[] = [
  {
    id: 'mauve-blush',
    name: 'Parijat Signature Mauve & Blush',
    subtitle: 'Deep Obsidian Plum with Blush Gold Accents',
    description: 'The defining visual soul of Parijat Jewels. Combines deep royal velvet wine tones with soft champagne blush gold settings.',
    primaryColor: '#3E2A3A',
    secondaryColor: '#6B4A5E',
    surfaceColor: '#F2D7DC',
    accentColor: '#D49AAA',
    swatches: [
      { name: 'Obsidian Plum Base', hex: '#3E2A3A' },
      { name: 'Antique Wine Mauve', hex: '#6B4A5E' },
      { name: 'Royal Velvet Rose', hex: '#A8788E' },
      { name: 'Blush Gold Accent', hex: '#D49AAA' },
      { name: 'Champagne Silk Surface', hex: '#F2D7DC' },
      { name: 'Soft Alabaster Pearl', hex: '#FAF6F4' },
    ],
    featuredPiece: {
      title: 'The Signature Parijat Polki & Mauve Enamel Choker Suite',
      karat: '22K Solid Gold (916 BIS)',
      gemstones: 'Syndicate Polki Diamonds, Burmese Rubies & Basra Seed Pearls',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85',
      specs: '180 Hours Goldsmithing • Reverse Mauve Lotus Meenakari',
      price: 540000,
    },
  },
  {
    id: 'temple-crimson',
    name: '22K Royal Temple Gold & Crimson',
    subtitle: 'Sacred Antique Temple Gold with Kempu Ruby Inlays',
    description: 'Inspired by the ancient stone sanctums of Tamil Nadu and Madurai. Rich matte 22K antique gold paired with deep pigeon-blood ruby cabochons.',
    primaryColor: '#8A2D38',
    secondaryColor: '#5C1D24',
    surfaceColor: '#FDF8EE',
    accentColor: '#DFAC44',
    swatches: [
      { name: 'Imperial Crimson Ruby', hex: '#8A2D38' },
      { name: 'Deep Temple Wine', hex: '#5C1D24' },
      { name: 'Antique 22K Temple Gold', hex: '#DFAC44' },
      { name: 'Warm Patina Bronze', hex: '#B8860B' },
      { name: 'Ivory Sanctum Surface', hex: '#FDF8EE' },
      { name: 'Sandalwood Base', hex: '#F5E6CC' },
    ],
    featuredPiece: {
      title: 'The 22K Goddess Lakshmi Nakshi Antique Gold Temple Haar',
      karat: '22K Antique Temple Gold (916 BIS)',
      gemstones: 'Natural Burmese Kempu Rubies (18 cts) & South Sea Pearls',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1200&q=85',
      specs: '210 Hours Hand-Nakshi Relief Carving • Madurai Guild',
      price: 490000,
    },
  },
  {
    id: 'emerald-basra',
    name: 'Emerald Green & Basra Pearl',
    subtitle: 'Nizami Heritage Emeralds with Lustrous Basra Strands',
    description: 'The royal grandeur of Hyderabad and the Nizams. Rich forest green Colombian emerald cabochons contrasted with natural ivory Basra pearls.',
    primaryColor: '#2D4B3E',
    secondaryColor: '#1A3027',
    surfaceColor: '#F3F6F4',
    accentColor: '#E8E5DA',
    swatches: [
      { name: 'Zambian Royal Emerald', hex: '#2D4B3E' },
      { name: 'Deep Forest Jade', hex: '#1A3027' },
      { name: 'Basra Pearl Luster', hex: '#E8E5DA' },
      { name: 'Sage Green Enamel', hex: '#4A7C59' },
      { name: 'Pale Mint Silk', hex: '#F3F6F4' },
      { name: 'Champagne Gold Foil', hex: '#E5D392' },
    ],
    featuredPiece: {
      title: 'The Noor Jahan Seven-Strand Basra Pearl & Carved Emerald Haar',
      karat: '22K Solid Gold with Kundan Foil',
      gemstones: '420 Natural Basra Pearls & 45 cts Carved Zambian Emerald',
      image: 'https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=1200&q=85',
      specs: '260 Hours Hand-Strung Micro Knots • Hyderabad Atelier',
      price: 780000,
    },
  },
  {
    id: 'rajputana-meenakari',
    name: 'Royal Rajputana Meenakari & Ivory',
    subtitle: 'Champlevé Multi-Color Enamel with Rose Gold & Ivory',
    description: 'The vibrant courtly aesthetics of Mewar and Jaipur. Intricate reverse lotus enamelling in ruby red, turquoise, and cobalt blue against soft ivory backgrounds.',
    primaryColor: '#5C3A58',
    secondaryColor: '#3B2438',
    surfaceColor: '#FAF4ED',
    accentColor: '#C58B6D',
    swatches: [
      { name: 'Jaipuri Lotus Plum', hex: '#5C3A58' },
      { name: 'Turquoise Enamel Note', hex: '#2E86AB' },
      { name: 'Imperial Ochre Gold', hex: '#C58B6D' },
      { name: 'Pistachio Mint', hex: '#8FB996' },
      { name: 'Ivory Trousseau Base', hex: '#FAF4ED' },
      { name: 'Blush Enamel Ground', hex: '#F5EDE0' },
    ],
    featuredPiece: {
      title: 'The Rajputana Padmavati Champlevé Enamel & Polki Collar',
      karat: '22K Solid Gold (916 BIS)',
      gemstones: 'Syndicate Polki (28.4 cts), Burmese Rubies & Seed Pearls',
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=85',
      specs: '240 Hours Multi-Fire Vitreous Enamel Artistry',
      price: 680000,
    },
  },
];

export default function JewelleryPaletteStudio() {
  const [activeThemeId, setActiveThemeId] = useState<string>('mauve-blush');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const { formatPrice } = useCart();

  const activeTheme = PALETTE_THEMES.find((t) => t.id === activeThemeId) || PALETTE_THEMES[0];

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const scrollToGallery = (categoryAnchor: string) => {
    const el = document.getElementById(categoryAnchor);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="palette-studio" className="py-24 px-4 sm:px-6 lg:px-12 bg-[#FAF6F4] relative overflow-hidden">
      {/* Background Decorative Lighting */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none opacity-30 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activeTheme.surfaceColor} 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F2D7DC]/70 border border-[#D49AAA]/40 text-[#6B4A5E] mb-3">
            <Palette className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-semibold">
              COLOR & CRAFT STUDIO
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-light text-[#3E2A3A] tracking-tight uppercase mb-3">
            The Parijat Palette Studio
          </h2>
          <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] leading-relaxed max-w-2xl mx-auto">
            Explore the four sovereign color harmonies of royal Indian jewellery. Select any theme to view matching heirloom pieces, artisanal gemstones, and color specifications.
          </p>

          {/* 4 Theme Selection Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {PALETTE_THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setActiveThemeId(theme.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                  activeThemeId === theme.id
                    ? 'bg-white shadow-xl border-2'
                    : 'bg-white/70 hover:bg-white border-[#D49AAA]/30'
                }`}
                style={{
                  borderColor: activeThemeId === theme.id ? theme.primaryColor : undefined,
                }}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <div
                    className="w-4 h-4 rounded-full border shadow-sm flex-shrink-0"
                    style={{ backgroundColor: theme.primaryColor }}
                  />
                  <div
                    className="w-4 h-4 rounded-full border shadow-sm -ml-2 flex-shrink-0"
                    style={{ backgroundColor: theme.accentColor }}
                  />
                </div>
                <span className="font-serif-luxury text-sm font-semibold text-[#3E2A3A] block truncate">
                  {theme.name}
                </span>
                <span className="text-[10px] font-sans-luxury text-[#A8788E] block truncate mt-0.5">
                  {theme.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Showcase Stage for Active Palette */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTheme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-10 rounded-3xl bg-white border-2 shadow-2xl transition-all"
            style={{ borderColor: activeTheme.accentColor }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Color Swatches & Specs */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span
                    className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold block mb-1"
                    style={{ color: activeTheme.primaryColor }}
                  >
                    PALETTE ARCHIVE: {activeTheme.subtitle}
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#3E2A3A] uppercase">
                    {activeTheme.name}
                  </h3>
                  <p className="font-sans-luxury text-xs sm:text-sm text-[#6B4A5E] leading-relaxed mt-2">
                    {activeTheme.description}
                  </p>
                </div>

                {/* Swatch Grid with Click-to-Copy */}
                <div>
                  <span className="text-[10px] font-sans-luxury tracking-widest uppercase font-semibold text-[#A8788E] block mb-3">
                    Curated Hex Color Tokens (Click to Copy):
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {activeTheme.swatches.map((swatch) => (
                      <button
                        key={swatch.hex}
                        onClick={() => handleCopyHex(swatch.hex)}
                        className="p-2.5 rounded-xl border border-[#D49AAA]/30 bg-[#FAF6F4] hover:bg-white transition-all flex items-center space-x-2.5 text-left group shadow-sm"
                      >
                        <div
                          className="w-6 h-6 rounded-lg border shadow-sm flex-shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-sans-luxury font-semibold text-[#3E2A3A] block truncate">
                            {swatch.name}
                          </span>
                          <span className="text-[9px] font-mono text-[#A8788E] block uppercase">
                            {copiedHex === swatch.hex ? (
                              <span className="text-emerald-700 font-bold flex items-center space-x-1">
                                <Check className="w-2.5 h-2.5" />
                                <span>COPIED</span>
                              </span>
                            ) : (
                              swatch.hex
                            )}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specifications Box */}
                <div className="p-4 rounded-2xl bg-[#FAF6F4] border border-[#D49AAA]/30 space-y-1.5 text-xs text-[#3E2A3A]">
                  <div className="flex justify-between">
                    <span className="text-[#A8788E]">Hallmarked Purity:</span>
                    <strong>{activeTheme.featuredPiece.karat}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A8788E]">Gemstones:</span>
                    <span className="font-serif-luxury italic text-right">{activeTheme.featuredPiece.gemstones}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A8788E]">Craft Details:</span>
                    <span className="text-right">{activeTheme.featuredPiece.specs}</span>
                  </div>
                </div>

                {/* Jump to Relevant Gallery */}
                <button
                  onClick={() => scrollToGallery('traditional-sets')}
                  className="btn-luxury btn-luxury-primary px-6 py-3 rounded-full text-xs font-sans-luxury tracking-[0.18em] uppercase font-semibold flex items-center space-x-2 shadow-md"
                >
                  <span>EXPLORE MATCHING TRADITIONAL PIECES</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Column: High-Res Masterpiece Preview */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D49AAA]/40 bg-white group">
                  <Image
                    src={activeTheme.featuredPiece.image}
                    alt={activeTheme.featuredPiece.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A3A]/75 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-[9px] font-sans-luxury tracking-widest uppercase font-semibold bg-[#FAF6F4]/90 backdrop-blur-md text-[#3E2A3A] shadow-sm">
                      {activeTheme.featuredPiece.karat}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                    <span className="text-[10px] font-sans-luxury tracking-widest uppercase text-[#D49AAA] block">
                      FEATURED ATELIER PIECE
                    </span>
                    <h4 className="font-serif-luxury text-xl font-medium text-[#FAF6F4] truncate">
                      {activeTheme.featuredPiece.title}
                    </h4>
                    <span className="font-serif-luxury text-lg font-semibold text-[#FAF6F4] block mt-1">
                      {formatPrice(activeTheme.featuredPiece.price)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
