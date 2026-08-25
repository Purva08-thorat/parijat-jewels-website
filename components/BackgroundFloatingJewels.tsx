'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

export default function BackgroundFloatingJewels() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();

  // Smooth scroll spring physics
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  // Mouse tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springMouseY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  // Parallax Layer Transforms
  const yNecklace1 = useTransform(smoothProgress, [0, 1], [0, -600]);
  const yJhumka = useTransform(smoothProgress, [0, 1], [0, -450]);
  const yRaniHaar = useTransform(smoothProgress, [0, 1], [0, -800]);
  const yBangles = useTransform(smoothProgress, [0, 1], [0, -500]);
  const yChoker2 = useTransform(smoothProgress, [0, 1], [0, -700]);

  // Rotations for 3D dynamic drift
  const rotateLeft = useTransform(smoothProgress, [0, 1], [0, 45]);
  const rotateRight = useTransform(smoothProgress, [0, 1], [0, -50]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 50;
      const y = (e.clientY / innerHeight - 0.5) * 50;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Canvas Micro-Glitter Golden Dust Particle Field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
      color: string;
    }

    const goldColors = ['#F4E8C1', '#D4AF37', '#FFF3B0', '#E09F3E', '#FFFFFF'];
    const particleCount = 85;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35 - 0.15, // gentle upward drift
        opacity: Math.random() * 0.7 + 0.2,
        fadeSpeed: (Math.random() * 0.012 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
        color: goldColors[Math.floor(Math.random() * goldColors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += p.fadeSpeed;

        if (p.opacity > 0.9 || p.opacity < 0.15) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, p.opacity));
        ctx.shadowBlur = 9;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 1. Deep Imperial Scarlet Ambient Background */}
      <div className="absolute inset-0 bg-[#4A0E17]" />

      {/* 2. Volumetric Glow Radiance Behind Sections */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] rounded-full opacity-40 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #631726 0%, #2D080E 70%)' }}
      />
      <div
        className="absolute top-[30%] right-[-15%] w-[900px] h-[900px] rounded-full opacity-35 blur-[160px]"
        style={{ background: 'radial-gradient(circle, #5C2D4E 0%, #4A0E17 75%)' }}
      />
      <div
        className="absolute top-[65%] left-[-10%] w-[900px] h-[900px] rounded-full opacity-30 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #E09F3E 0%, #2D080E 70%)' }}
      />
      <div
        className="absolute bottom-[-10%] right-[10%] w-[1000px] h-[800px] rounded-full opacity-35 blur-[150px]"
        style={{ background: 'radial-gradient(circle, #631726 0%, #2D080E 70%)' }}
      />

      {/* 3. Golden Dust Micro-Glitter Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full opacity-75" />

      {/* 4. 3D Floating Traditional Jewellery Pieces with Parallax */}
      
      {/* Piece 1: Royal Jadau Choker (Top Left) */}
      <motion.div
        style={{
          y: yNecklace1,
          x: springMouseX,
          rotate: rotateLeft,
        }}
        className="absolute top-[10%] left-[3%] w-48 sm:w-64 aspect-square rounded-full z-10 opacity-30 filter blur-[0.6px] animate-float-slow"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#D4AF37]/40 bg-gradient-to-br from-[#631726]/50 to-transparent backdrop-blur-sm overflow-hidden shadow-gold-glow">
          <Image
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=75"
            alt="Floating Polki Choker"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-75"
          />
        </div>
      </motion.div>

      {/* Piece 2: Temple Nagas Jhumka (Top Right) */}
      <motion.div
        style={{
          y: yJhumka,
          x: springMouseX,
          rotate: rotateRight,
        }}
        className="absolute top-[26%] right-[4%] w-40 sm:w-56 aspect-square rounded-full z-10 opacity-35 filter blur-[0.4px] animate-float-medium"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#FFF3B0]/45 bg-gradient-to-bl from-[#E09F3E]/40 to-transparent backdrop-blur-sm overflow-hidden shadow-gold-glow">
          <Image
            src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=400&q=75"
            alt="Floating Temple Jhumka"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-80"
          />
        </div>
      </motion.div>

      {/* Piece 3: Grand Kundan Rani Haar (Mid Left) */}
      <motion.div
        style={{
          y: yRaniHaar,
          x: springMouseX,
          rotate: rotateLeft,
        }}
        className="absolute top-[52%] left-[4%] w-52 sm:w-72 aspect-square rounded-full z-10 opacity-25 filter blur-[0.8px] animate-float-slow"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#D8A4BF]/35 bg-gradient-to-tr from-[#5C2D4E]/50 to-transparent backdrop-blur-sm overflow-hidden shadow-amethyst-glow">
          <Image
            src="https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=400&q=75"
            alt="Floating Rani Haar"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-70"
          />
        </div>
      </motion.div>

      {/* Piece 4: Nakshi Gold Bangles (Mid Right) */}
      <motion.div
        style={{
          y: yBangles,
          x: springMouseX,
          rotate: rotateRight,
        }}
        className="absolute top-[70%] right-[5%] w-44 sm:w-60 aspect-square rounded-full z-10 opacity-30 filter blur-[0.5px] animate-float-medium"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#E09F3E]/40 bg-gradient-to-br from-[#2D080E]/60 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=75"
            alt="Floating Gold Bangles"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-75"
          />
        </div>
      </motion.div>

      {/* Piece 5: Basra Pearl Choker (Bottom Left) */}
      <motion.div
        style={{
          y: yChoker2,
          x: springMouseX,
          rotate: rotateLeft,
        }}
        className="absolute top-[88%] left-[6%] w-48 sm:w-64 aspect-square rounded-full z-10 opacity-25 filter blur-[0.7px] animate-float-slow"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#D4AF37]/35 bg-gradient-to-br from-[#631726]/50 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=400&q=75"
            alt="Floating Pearl Choker"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-70"
          />
        </div>
      </motion.div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#2D080E]/75 pointer-events-none" />
    </div>
  );
}
