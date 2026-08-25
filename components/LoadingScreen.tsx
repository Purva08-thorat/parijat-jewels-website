'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
  totalFrames?: number;
}

export default function LoadingScreen({ onComplete, totalFrames = 140 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const minTime = 1600; // minimum graceful duration in ms
    const startTime = Date.now();

    // Preload key frames
    const sampleIndices = Array.from({ length: Math.min(35, totalFrames) }, (_, i) => 
      Math.floor((i / 35) * totalFrames)
    );

    sampleIndices.forEach((frameIdx) => {
      const img = new Image();
      img.src = `/sequence/frame_${frameIdx}.webp`;
      img.onload = img.onerror = () => {
        loadedCount++;
        const targetPct = Math.floor((loadedCount / sampleIndices.length) * 100);
        setProgress((prev) => Math.max(prev, targetPct));
      };
    });

    // Fallback simulation timer in case of instant cache
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          const elapsed = Date.now() - startTime;
          const remainingTime = Math.max(0, minTime - elapsed);
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(onComplete, 800);
          }, remainingTime);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8 + 3);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete, totalFrames]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF6F4] text-[#3E2A3A] px-6"
        >
          {/* Subtle Background Radial Glow */}
          <div className="absolute inset-0 pointer-events-none bg-radial-gradient opacity-60" 
               style={{ background: 'radial-gradient(circle at 50% 50%, rgba(242, 215, 220, 0.7) 0%, rgba(250, 246, 244, 1) 70%)' }} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center max-w-md"
          >
            {/* Elegant Royal Motif */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 mb-8 rounded-full border border-[#D49AAA]/40 flex items-center justify-center relative"
            >
              <div className="w-12 h-12 rounded-full border border-[#A8788E]/60 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
              </div>
            </motion.div>

            {/* Brand Title */}
            <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl tracking-[0.2em] uppercase font-light text-[#3E2A3A] mb-2">
              PARIJAT JEWELS
            </h1>
            <p className="font-serif-luxury italic text-lg sm:text-xl text-[#A8788E] tracking-wider mb-8">
              by Meghana
            </p>

            {/* Status message */}
            <p className="font-sans-luxury text-xs tracking-[0.25em] uppercase text-[#6B4A5E] mb-4">
              Preparing your experience...
            </p>

            {/* Progress Bar Container */}
            <div className="w-64 h-[2px] bg-[#F2D7DC] rounded-full overflow-hidden relative mb-3">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D49AAA] via-[#A8788E] to-[#D4AF37]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            {/* Progress Percentage */}
            <span className="font-sans-luxury text-[11px] tracking-widest text-[#A8788E]/80">
              {progress}%
            </span>
          </motion.div>

          {/* Bottom Heritage Note */}
          <div className="absolute bottom-8 text-center">
            <span className="font-serif-luxury text-xs italic tracking-widest text-[#A8788E]/70">
              Indian Heirloom Craftsmanship • Modern Romance
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
