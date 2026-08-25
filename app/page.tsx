'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicIntro from '@/components/CinematicIntro';
import CustomCursor from '@/components/CustomCursor';
import GlitterDustBackground from '@/components/GlitterDustBackground';
import BackgroundFloatingJewels from '@/components/BackgroundFloatingJewels';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CraftsmanshipBanner from '@/components/CraftsmanshipBanner';
import OrbitalShowcase from '@/components/OrbitalShowcase';
import FloatingJewelleryStage from '@/components/FloatingJewelleryStage';
import CollectionsGrid from '@/components/CollectionsGrid';
import LatestArrivalsSection from '@/components/LatestArrivalsSection';
import AboutSection from '@/components/AboutSection';
import JewelryScrollExperience from '@/components/JewelryScrollExperience';
import RealBridesGallery from '@/components/RealBridesGallery';
import ReviewsSection from '@/components/ReviewsSection';
import ContactLocationSection from '@/components/ContactLocationSection';
import Footer from '@/components/Footer';
import CheckoutDrawer from '@/components/CheckoutDrawer';
import ConsultationModal from '@/components/ConsultationModal';
import WishlistDrawer from '@/components/WishlistDrawer';
import SearchModal from '@/components/SearchModal';
import ProductDetailModal from '@/components/ProductDetailModal';
import { PRODUCTS } from '@/data/products';
import { JewelleryProduct } from '@/types';
import { CartProvider, useCart } from '@/context/CartContext';

function ParijatHeirloomApp() {
  const [showIntro, setShowIntro] = useState(true);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<JewelleryProduct | null>(null);

  const {
    wishlistIds,
    currency,
    addToCart,
    toggleWishlist,
  } = useCart();

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnterStore = () => {
    setShowIntro(false);
  };

  const handleExploreTraditional = () => {
    setShowIntro(false);
    setTimeout(() => {
      scrollToAnchor('orbital-showcase');
    }, 150);
  };

  return (
    <main className="min-h-screen bg-[#4A0E17] text-[#F4E8C1] relative selection:bg-[#D4AF37]/30 selection:text-[#FFF3B0] overflow-x-hidden">
      {/* 1. Opening Cinematic Intro: 7-8 Simultaneous Jewellery Photo Video Experience */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="cinematic-intro-curtain"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <CinematicIntro
              onEnterStore={handleEnterStore}
              onExploreTraditional={handleExploreTraditional}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Interactive Custom Cursor */}
      <CustomCursor />

      {/* 3. Glittering Golden Dust Particles Canvas */}
      <GlitterDustBackground />

      {/* 4. Full-Page 3D Floating Background Canvas & Parallax Traditional Jewellery */}
      <BackgroundFloatingJewels />

      {/* 5. Luxury Navigation with Working Anchors, Live Cart & Extracted Brand Mark */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* 6. 3D Floating Orbital Scrollytelling Hero Stage */}
      <HeroSection
        onExploreHeritage={() => scrollToAnchor('orbital-showcase')}
        onBookAppointment={() => scrollToAnchor('contact-location')}
      />

      {/* 7. Tactile Craftsmanship & Hallmarking Bar */}
      <CraftsmanshipBanner />

      {/* 8. Circular Orbital Turntable Showcase (FIGMA / YOUTUBE MOTION REFERENCE) */}
      <OrbitalShowcase
        onQuickView={(p) => setActiveQuickViewProduct(p)}
      />

      {/* 9. Movable Pastel Yellow & Amber Temple Jewellery Showcase */}
      <FloatingJewelleryStage />

      {/* 10. Curated Collections Grid with #bridal, #occasional, #casual, #party-wear */}
      <CollectionsGrid />

      {/* 11. VIP Latest Arrivals Zone with Lighting Switcher #latest-arrivals */}
      <LatestArrivalsSection />

      {/* 12. The Atelier Legacy & Philosophy #about */}
      <AboutSection />

      {/* 13. Sticky Scrollytelling Canvas Experience */}
      <JewelryScrollExperience
        onShopClick={() => scrollToAnchor('bridal')}
        onStoryClick={() => scrollToAnchor('about')}
      />

      {/* 14. Real Brides Gallery & Verified Reviews */}
      <RealBridesGallery />
      <ReviewsSection />

      {/* 15. Flagship Studio Contact, Store Hours & VIP Appointment #contact-location */}
      <ContactLocationSection />

      {/* 16. Imperial Scarlet Footer with Extracted Branding */}
      <Footer />

      {/* Interactive 2-Step Checkout Drawer with WhatsApp integration & Extracted Thank You Asset */}
      <CheckoutDrawer />

      {/* VIP Consultation & Viewing Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        allProducts={PRODUCTS}
        onRemoveWishlist={toggleWishlist}
        onMoveToBag={(p) => addToCart(p)}
        currency={currency}
      />

      {/* Live Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setActiveQuickViewProduct(p)}
        currency={currency}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeQuickViewProduct}
        currency={currency}
        isWishlisted={
          activeQuickViewProduct ? wishlistIds.includes(activeQuickViewProduct.id) : false
        }
        onClose={() => setActiveQuickViewProduct(null)}
        onToggleWishlist={toggleWishlist}
        onAddToCart={(product, metal, size, qty) => addToCart(product, metal, size, qty)}
        onBuyNow={(product, metal, size, qty) => {
          addToCart(product, metal, size, qty);
          setActiveQuickViewProduct(null);
        }}
        onSelectProduct={(p) => setActiveQuickViewProduct(p)}
        allProducts={PRODUCTS}
      />
    </main>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <ParijatHeirloomApp />
    </CartProvider>
  );
}
