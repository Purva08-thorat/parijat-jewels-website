'use client';

import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Instagram, MessageCircle, MapPin, Clock, Send, Check, Phone } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/pj_jewels_by_meghana/', '_blank');
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent('Hello PJ Jewels by Meghana! I would like to inquire about your traditional jewellery collections.');
    window.open(`https://wa.me/919005313005?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-[#2D080E] text-[#F4E8C1] pt-20 pb-12 px-4 sm:px-6 lg:px-12 relative z-10 border-t-2 border-[#D4AF37]/40 overflow-hidden">
      {/* Ambient Glow */}
      <div
        className="absolute top-0 right-1/4 w-[700px] h-[350px] rounded-full pointer-events-none opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Newsletter & Brand Statement */}
        <div className="p-8 sm:p-12 rounded-3xl glass-scarlet border border-[#D4AF37]/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3 text-left">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-sans-luxury tracking-[0.25em] uppercase font-bold text-[#FFF3B0]">
                VIP PRIVILEGE CIRCLE
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] font-sans-luxury tracking-widest uppercase bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#FFF3B0]">
                पारिजात
              </span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-light text-[#F4E8C1] uppercase leading-tight">
              Join the PJ Jewels by Meghana Circle
            </h3>
            <p className="font-serif-luxury italic text-xs sm:text-sm text-[#FFF3B0]">
              &ldquo;परंपरा आमची, विश्वास तुमचा — हर सुंदरता, एक खास एहसास&rdquo;
            </p>
            <p className="font-sans-luxury text-xs sm:text-sm text-[#F4E8C1]/80 max-w-xl">
              Receive private invitations to confidential high-jewellery showcases, new seasonal releases, and bespoke bridal consultations.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your VIP email address..."
                className="flex-1 px-4 py-3.5 rounded-full bg-[#2D080E]/90 border border-[#D4AF37]/40 text-xs text-[#F4E8C1] placeholder:text-[#F4E8C1]/40 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="btn-royal-gold px-6 py-3.5 rounded-full text-xs font-sans-luxury uppercase tracking-widest font-bold flex items-center justify-center space-x-2 shadow-gold-glow"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>ENROLLED</span>
                  </>
                ) : (
                  <>
                    <span>ENROLL</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Navigation & Coordinates Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif-luxury text-2xl tracking-[0.22em] uppercase font-light text-[#F4E8C1] block">
                  PJ JEWELS
                </span>
                <span className="px-2 py-0.5 rounded text-[9px] font-sans-luxury tracking-widest uppercase bg-[#D4AF37]/25 border border-[#D4AF37]/50 text-[#FFF3B0] font-semibold">
                  पारिजात
                </span>
              </div>
              <span className="font-serif-luxury italic text-xs tracking-[0.26em] text-[#D4AF37] block -mt-1">
                by Meghana
              </span>
            </div>

            <p className="font-sans-luxury text-xs text-[#F4E8C1]/80 leading-relaxed">
              <strong>साज तुमचा, ओळख तुमची.</strong> Handcrafted traditional Indian jewellery curated for bridehood, festive occasions, and everyday luxury. 100% BIS 916 hallmarked trust and lightweight comfort.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={openInstagram}
                className="p-2.5 rounded-full bg-[#631726] hover:bg-[#D4AF37] hover:text-[#2D080E] border border-[#D4AF37]/35 text-[#FFF3B0] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                onClick={openWhatsApp}
                className="p-2.5 rounded-full bg-[#631726] hover:bg-[#25D366] hover:text-white border border-[#D4AF37]/35 text-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-serif-luxury text-sm uppercase tracking-widest text-[#FFF3B0] font-bold">
              Collections
            </h5>
            <ul className="space-y-2 text-xs font-sans-luxury text-[#F4E8C1]/80">
              <li>
                <button onClick={() => scrollToAnchor('bridal')} className="hover:text-[#FFF3B0] transition-colors">
                  • The Bridal Edit (Polki & Jadau)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchor('occasional')} className="hover:text-[#FFF3B0] transition-colors">
                  • Occasional & Temple Gold
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchor('casual')} className="hover:text-[#FFF3B0] transition-colors">
                  • Casual & Daily Minimal
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchor('party-wear')} className="hover:text-[#FFF3B0] transition-colors">
                  • Party Wear & Evening Collars
                </button>
              </li>
              <li>
                <button onClick={() => scrollToAnchor('latest-arrivals')} className="text-[#D8A4BF] hover:text-[#FFF3B0] transition-colors font-medium">
                  • VIP Orchid Amethyst Vault
                </button>
              </li>
            </ul>
          </div>

          {/* Boutique Coordinates */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-serif-luxury text-sm uppercase tracking-widest text-[#FFF3B0] font-bold">
              Contact & Studio
            </h5>
            <div className="space-y-2.5 text-xs font-sans-luxury text-[#F4E8C1]/80">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>Flagship Studio, Maharashtra, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span>10:30 AM – 8:30 PM (Daily)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <button onClick={openWhatsApp} className="hover:text-[#FFF3B0] underline">
                  +91 9005313005
                </button>
              </div>
            </div>
          </div>

          {/* Official Instagram */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-serif-luxury text-sm uppercase tracking-widest text-[#FFF3B0] font-bold">
              Instagram
            </h5>
            <p className="text-xs text-[#F4E8C1]/75 font-sans-luxury leading-relaxed">
              Follow our daily releases and styling stories:
            </p>
            <button
              onClick={openInstagram}
              className="w-full btn-royal-gold py-2.5 rounded-full text-xs font-sans-luxury tracking-wider font-bold flex items-center justify-center space-x-1.5 shadow-gold-glow"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@pj_jewels_by_meghana</span>
            </button>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 border-t border-[#D4AF37]/25 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F4E8C1]/70 font-sans-luxury gap-3">
          <p>© {new Date().getFullYear()} PJ JEWELS BY MEGHANA (पारिजात). All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <span>BIS 916 Hallmarked Trust</span>
            <span>•</span>
            <span>Handcrafted Artisanal Designs</span>
            <span>•</span>
            <span>WhatsApp: +91 9005313005</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
