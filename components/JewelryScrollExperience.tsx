'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Compass, ShieldCheck } from 'lucide-react';

interface JewelryScrollExperienceProps {
  onShopClick: () => void;
  onStoryClick: () => void;
}

const TOTAL_FRAMES = 140;

export default function JewelryScrollExperience({
  onShopClick,
  onStoryClick,
}: JewelryScrollExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Image cache
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  // Preload all frames
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount >= Math.floor(TOTAL_FRAMES * 0.8)) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= Math.floor(TOTAL_FRAMES * 0.8)) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Canvas drawing function
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Maintain aspect ratio while covering/containing responsive canvas
      const hRatio = canvas.width / img.naturalWidth;
      const vRatio = canvas.height / img.naturalHeight;
      const ratio = Math.max(hRatio, vRatio); // cover mode
      
      const centerShiftX = (canvas.width - img.naturalWidth * ratio) / 2;
      const centerShiftY = (canvas.height - img.naturalHeight * ratio) / 2;

      ctx.drawImage(
        img,
        0,
        0,
        img.naturalWidth,
        img.naturalHeight,
        centerShiftX,
        centerShiftY,
        img.naturalWidth * ratio,
        img.naturalHeight * ratio
      );
    }
  }, []);

  // Resize canvas with devicePixelRatio
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    // Re-render current frame
    const currentFrame = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(scrollProgress * (TOTAL_FRAMES - 1)))
    );
    renderFrame(currentFrame);
  }, [scrollProgress, renderFrame]);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  // Scroll listener tracking 0 to 1 progress within 500vh container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.clientHeight - window.innerHeight;
      
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      
      setScrollProgress(rawProgress);

      // Determine narrative stage
      if (rawProgress < 0.19) {
        setActiveStage(0); // 0–18%: Detail
      } else if (rawProgress < 0.41) {
        setActiveStage(1); // 20–40%: Craft
      } else if (rawProgress < 0.63) {
        setActiveStage(2); // 42–62%: Bridal
      } else if (rawProgress < 0.79) {
        setActiveStage(3); // 64–78%: Collections
      } else if (rawProgress < 0.93) {
        setActiveStage(4); // 80–92%: Signature
      } else {
        setActiveStage(5); // 93–100%: Brand Reveal
      }

      // Map progress to frame index
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(rawProgress * (TOTAL_FRAMES - 1)))
      );
      
      requestAnimationFrame(() => renderFrame(frameIdx));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [renderFrame]);

  // Jump to specific milestone on clicking indicator
  const scrollToMilestone = (stageIdx: number) => {
    if (!containerRef.current) return;
    const stageTargets = [0.08, 0.30, 0.52, 0.71, 0.86, 0.97];
    const targetProgress = stageTargets[stageIdx];
    const totalScrollable = containerRef.current.clientHeight - window.innerHeight;
    const containerTop = containerRef.current.offsetTop;
    
    window.scrollTo({
      top: containerTop + targetProgress * totalScrollable,
      behavior: 'smooth',
    });
  };

  const isDarkAtmosphere = activeStage >= 4;

  return (
    <div
      id="scroll-experience"
      ref={containerRef}
      className="relative w-full"
      style={{ height: '500vh' }}
    >
      {/* Sticky Canvas Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Background transition overlay */}
        <div
          className={`absolute inset-0 transition-colors duration-1000 ${
            isDarkAtmosphere ? 'bg-[#3E2A3A]' : 'bg-[#FAF6F4]'
          }`}
        />

        {/* The Responsive High-Precision HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 w-full h-full object-contain pointer-events-none"
        />

        {/* Ambient Vignette & Depth Shading */}
        <div
          className={`absolute inset-0 pointer-events-none z-15 transition-opacity duration-700 ${
            isDarkAtmosphere
              ? 'bg-gradient-to-t from-[#241721]/80 via-transparent to-[#241721]/60'
              : 'bg-gradient-to-t from-[#FAF6F4]/80 via-transparent to-[#FAF6F4]/50'
          }`}
        />

        {/* Left Side: Stepped Progress Navigation Indicator */}
        <div className="hidden md:flex flex-col space-y-4 absolute left-8 top-1/2 -translate-y-1/2 z-30">
          {[
            { id: 0, label: '01 / DETAIL' },
            { id: 1, label: '02 / CRAFT' },
            { id: 2, label: '03 / BRIDAL' },
            { id: 3, label: '04 / SPECTRUM' },
            { id: 4, label: '05 / SIGNATURE' },
            { id: 5, label: '06 / REVEAL' },
          ].map((stage) => (
            <button
              key={stage.id}
              onClick={() => scrollToMilestone(stage.id)}
              className="group flex items-center space-x-3 text-left transition-all"
            >
              <div
                className={`h-[2px] transition-all duration-500 rounded-full ${
                  activeStage === stage.id
                    ? isDarkAtmosphere
                      ? 'w-10 bg-[#F5D77F]'
                      : 'w-10 bg-[#3E2A3A]'
                    : isDarkAtmosphere
                    ? 'w-4 bg-[#6B4A5E] group-hover:w-6 group-hover:bg-[#A8788E]'
                    : 'w-4 bg-[#D49AAA] group-hover:w-6 group-hover:bg-[#A8788E]'
                }`}
              />
              <span
                className={`text-[10px] font-sans-luxury tracking-[0.2em] uppercase transition-opacity duration-300 ${
                  activeStage === stage.id
                    ? isDarkAtmosphere
                      ? 'text-[#F5D77F] opacity-100 font-semibold'
                      : 'text-[#3E2A3A] opacity-100 font-semibold'
                    : 'opacity-0 group-hover:opacity-60 ' + (isDarkAtmosphere ? 'text-[#D49AAA]' : 'text-[#6B4A5E]')
                }`}
              >
                {stage.label}
              </span>
            </button>
          ))}
        </div>

        {/* Right Side: Circular Scroll Progress Ring */}
        <div className="absolute right-6 sm:right-10 top-28 z-30 flex items-center space-x-2">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={isDarkAtmosphere ? '#6B4A5E' : '#E8BFC8'}
                strokeWidth="2.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={isDarkAtmosphere ? '#F5D77F' : '#6B4A5E'}
                strokeWidth="2.5"
                strokeDasharray={`${scrollProgress * 100}, 100`}
              />
            </svg>
            <span
              className={`absolute text-[9px] font-sans-luxury font-bold ${
                isDarkAtmosphere ? 'text-[#FAF6F4]' : 'text-[#3E2A3A]'
              }`}
            >
              {Math.floor(scrollProgress * 100)}%
            </span>
          </div>
        </div>

        {/* Dynamic Story Narrative Overlays */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-12 md:p-16 pointer-events-none">
          <div className="max-w-3xl w-full mx-auto text-center pointer-events-auto">
            <AnimatePresence mode="wait">
              {/* STAGE 0: 0–18% — DETAIL */}
              {activeStage === 0 && (
                <motion.div
                  key="stage-detail"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF6F4]/80 backdrop-blur-sm border border-[#D49AAA]/30 text-[#6B4A5E]">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                      01 / MACRO DETAIL
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase">
                    EVERY DETAIL HAS A STORY.
                  </h2>
                  <p className="font-sans-luxury text-xs sm:text-sm md:text-base text-[#6B4A5E] tracking-wider max-w-xl mx-auto">
                    Where craftsmanship meets timeless elegance. Hand-cut Polki diamonds, pristine gemstone facets, and chiseled 22K gold.
                  </p>
                </motion.div>
              )}

              {/* STAGE 1: 20–40% — CRAFT */}
              {activeStage === 1 && (
                <motion.div
                  key="stage-craft"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF6F4]/80 backdrop-blur-sm border border-[#D49AAA]/30 text-[#6B4A5E]">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                      02 / HEIRLOOM CRAFT
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase">
                    CRAFTED TO BE REMEMBERED.
                  </h2>
                  <p className="font-sans-luxury text-xs sm:text-sm md:text-base text-[#6B4A5E] tracking-wider max-w-xl mx-auto">
                    Thoughtful design, refined details and an appreciation for timeless beauty. Over 180 hours of hand-setting in our Jaipur atelier.
                  </p>
                </motion.div>
              )}

              {/* STAGE 2: 42–62% — BRIDAL */}
              {activeStage === 2 && (
                <motion.div
                  key="stage-bridal"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF6F4]/80 backdrop-blur-sm border border-[#D49AAA]/30 text-[#6B4A5E]">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                      03 / ROYAL BRIDAL
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3E2A3A] tracking-tight uppercase">
                    FOR HER MOST BEAUTIFUL BEGINNING.
                  </h2>
                  <p className="font-sans-luxury text-xs sm:text-sm md:text-base text-[#6B4A5E] tracking-wider max-w-xl mx-auto">
                    Jewellery created for celebrations that become lifelong memories. Bridal chokers, Rani Haar, Chandbalis, and Matha Patti.
                  </p>
                </motion.div>
              )}

              {/* STAGE 3: 64–78% — COLLECTIONS */}
              {activeStage === 3 && (
                <motion.div
                  key="stage-collections"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF6F4]/80 backdrop-blur-sm border border-[#D49AAA]/30 text-[#6B4A5E]">
                    <Compass className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                      04 / THE THREE REALMS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
                    <div className="p-3 bg-[#FAF6F4]/80 backdrop-blur-md rounded-xl border border-[#D49AAA]/30 text-center">
                      <span className="font-serif-luxury text-base font-bold text-[#3E2A3A] block">
                        BRIDAL
                      </span>
                      <span className="font-sans-luxury text-[11px] text-[#6B4A5E]">
                        Grand • Traditional • Statement
                      </span>
                    </div>
                    <div className="p-3 bg-[#FAF6F4]/80 backdrop-blur-md rounded-xl border border-[#D49AAA]/30 text-center">
                      <span className="font-serif-luxury text-base font-bold text-[#3E2A3A] block">
                        OCCASION
                      </span>
                      <span className="font-sans-luxury text-[11px] text-[#6B4A5E]">
                        Elegant • Sophisticated • Distinctive
                      </span>
                    </div>
                    <div className="p-3 bg-[#FAF6F4]/80 backdrop-blur-md rounded-xl border border-[#D49AAA]/30 text-center">
                      <span className="font-serif-luxury text-base font-bold text-[#3E2A3A] block">
                        EVERYDAY
                      </span>
                      <span className="font-sans-luxury text-[11px] text-[#6B4A5E]">
                        Minimal • Delicate • Effortless
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 4: 80–92% — SIGNATURE */}
              {activeStage === 4 && (
                <motion.div
                  key="stage-signature"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#6B4A5E]/80 backdrop-blur-sm border border-[#D49AAA]/40 text-[#FAF6F4]">
                    <Sparkles className="w-3 h-3 text-[#F5D77F]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">
                      05 / THE MASTERPIECE
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#FAF6F4] tracking-tight uppercase">
                    THE PARIJAT SIGNATURE
                  </h2>
                  <p className="font-sans-luxury text-xs sm:text-sm md:text-base text-[#D49AAA] tracking-wider max-w-xl mx-auto">
                    Jewellery designed to become part of your story. Bespoke heirlooms passed through generations.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={onShopClick}
                      className="btn-luxury btn-luxury-gold px-8 py-3.5 rounded-full text-xs font-semibold tracking-[0.2em] shadow-xl"
                    >
                      DISCOVER COLLECTION
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STAGE 5: 93–100% — BRAND REVEAL */}
              {activeStage === 5 && (
                <motion.div
                  key="stage-reveal"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div>
                    <span className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl tracking-[0.25em] uppercase font-light text-[#FAF6F4] block">
                      PARIJAT JEWELS
                    </span>
                    <span className="font-serif-luxury italic text-sm sm:text-base tracking-[0.28em] text-[#D49AAA] block mt-1">
                      by Meghana
                    </span>
                  </div>
                  <h3 className="font-serif-luxury italic text-xl sm:text-2xl text-[#F2D7DC] tracking-wide">
                    Jewellery That Tells Your Story.
                  </h3>

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                    <button
                      onClick={onShopClick}
                      className="btn-luxury btn-luxury-gold px-8 py-4 rounded-full text-xs font-semibold tracking-[0.2em] shadow-2xl"
                    >
                      SHOP THE COLLECTION
                    </button>
                    <button
                      onClick={onStoryClick}
                      className="btn-luxury bg-transparent border border-[#FAF6F4]/50 text-[#FAF6F4] hover:bg-[#FAF6F4]/15 px-8 py-4 rounded-full text-xs font-medium tracking-[0.2em]"
                    >
                      DISCOVER OUR STORY
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
