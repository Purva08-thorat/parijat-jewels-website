'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
  Gem,
  Calendar,
  MessageCircle,
  Compass,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenConsultation: () => void;
}

export default function Navbar({
  onOpenSearch,
  onOpenWishlist,
  onOpenConsultation,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { wishlistIds, openCart, totalItems, currency, toggleCurrency } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAnchor = (id: string) => {
    setIsMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: '360° Orbital', href: 'orbital-showcase', isOrbit: true },
    { label: 'Bridal', href: 'bridal' },
    { label: 'Occasional', href: 'occasional' },
    { label: 'Casual & Daily', href: 'casual' },
    { label: 'Party Wear', href: 'party-wear' },
    { label: 'Latest Arrivals', href: 'latest-arrivals', isSpecial: true },
    { label: 'Brand Story', href: 'about' },
    { label: 'Boutique Location', href: 'contact-location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#2D080E]/95 backdrop-blur-md border-b border-[#D4AF37]/35 shadow-2xl py-3'
          : 'bg-gradient-to-b from-[#2D080E]/95 via-[#2D080E]/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Left: Brand Mark & पारिजात Badge with Extracted Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -ml-2 lg:hidden text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#F4E8C1]" />}
            </button>

            <Link href="/" className="group flex items-center space-x-3 text-left">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-[#631726] border border-[#D4AF37]/50 flex-shrink-0 shadow-md">
                <Image
                  src="/assets/pj/logo.png"
                  alt="PJ Jewels Crown Logo"
                  fill
                  className="object-contain p-1"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="font-serif-luxury text-lg sm:text-xl md:text-2xl tracking-[0.2em] uppercase font-light text-[#F4E8C1] group-hover:text-[#FFF3B0] transition-colors">
                    PJ JEWELS
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-sans-luxury tracking-widest uppercase bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[#FFF3B0] font-semibold">
                    पारिजात
                  </span>
                </div>
                <span className="font-serif-luxury italic text-[10px] sm:text-[11px] tracking-[0.26em] text-[#D4AF37] -mt-1 group-hover:text-[#F4E8C1] transition-colors">
                  by Meghana
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Navigation Anchor Links */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToAnchor(link.href)}
                className={`font-sans-luxury text-xs tracking-[0.14em] uppercase transition-colors font-medium ${
                  link.isOrbit
                    ? 'text-[#FFF3B0] font-bold flex items-center space-x-1 border-b border-[#D4AF37]'
                    : link.isSpecial
                    ? 'text-[#D8A4BF] hover:text-[#FFF3B0] font-bold flex items-center space-x-1'
                    : 'text-[#F4E8C1]/85 hover:text-[#FFF3B0]'
                }`}
              >
                {link.isOrbit && <Compass className="w-3 h-3 text-[#D4AF37]" />}
                {link.isSpecial && <Gem className="w-3 h-3 text-[#D8A4BF]" />}
                <span>{link.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Direct Order Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* VIP Viewing CTA */}
            <button
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full btn-royal-gold text-[10px] font-sans-luxury tracking-[0.15em] uppercase font-bold shadow-gold-glow"
            >
              <Calendar className="w-3 h-3" />
              <span>Book VIP Viewing</span>
            </button>

            {/* Currency Switcher */}
            <button
              onClick={toggleCurrency}
              className="px-2.5 py-1 text-xs font-sans-luxury font-semibold text-[#FFF3B0] bg-[#631726]/70 rounded-lg hover:bg-[#631726] transition-colors border border-[#D4AF37]/35"
              title="Toggle Currency"
            >
              {currency === 'INR' ? '₹ INR' : '$ USD'}
            </button>

            {/* Search */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D4AF37] text-[9px] text-[#2D080E] flex items-center justify-center font-bold">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Cart Drawer */}
            <button
              onClick={openCart}
              className="p-2 text-[#F4E8C1] hover:bg-[#631726] rounded-full transition-colors relative"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#FFF3B0] text-[9px] text-[#2D080E] flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#2D080E] border-b border-[#D4AF37]/35 px-6 py-6 space-y-4 shadow-2xl"
          >
            <div className="space-y-3 font-sans-luxury text-xs uppercase tracking-wider text-[#F4E8C1]">
              {navLinks.map((link, idx) => (
                <button
                  key={link.href}
                  onClick={() => scrollToAnchor(link.href)}
                  className={`block w-full text-left py-2 hover:text-[#FFF3B0] ${
                    link.isSpecial ? 'text-[#D8A4BF] font-bold' : ''
                  }`}
                >
                  0{idx + 1}. {link.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[#D4AF37]/30 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full btn-royal-gold py-3 rounded-full text-xs font-sans-luxury tracking-widest uppercase font-bold flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book VIP Viewing</span>
              </button>

              <button
                onClick={() => {
                  const text = encodeURIComponent('Hello PJ Jewels! I would like to place an inquiry directly.');
                  window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
                }}
                className="w-full py-3 rounded-full border border-[#25D366]/60 text-[#25D366] text-xs font-sans-luxury tracking-widest uppercase font-bold flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Order (+91 9005313005)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
