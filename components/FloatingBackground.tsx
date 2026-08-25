'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

export default function FloatingBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollY } = useScroll();

  // Mouse position values for 3D parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  // Parallax layers mapped to scroll
  const layer1Y = useTransform(scrollY, [0, 3000], [0, -450]);
  const layer2Y = useTransform(scrollY, [0, 3000], [0, -280]);
  const layer3Y = useTransform(scrollY, [0, 3000], [0, -600]);

  // Rotations for 3D floating effect
  const rotate1 = useTransform(scrollY, [0, 3000], [0, 35]);
  const rotate2 = useTransform(scrollY, [0, 3000], [0, -40]);

  // Mouse listener for tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 40;
      const y = (e.clientY / innerHeight - 0.5) * 40;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Particle Canvas for micro-glitter golden dust
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle definition
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      fadeSpeed: number;
      goldShade: string;
    }

    const goldShades = ['#F4E8C1', '#D4AF37', '#FFF3B0', '#E09F3E', '#F5D77F'];
    const particleCount = 75;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.6,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2, // subtle upward drift
        opacity: Math.random() * 0.7 + 0.2,
        fadeSpeed: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        goldShade: goldShades[Math.floor(Math.random() * goldShades.length)],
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
        ctx.fillStyle = p.goldShade;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, p.opacity));
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.goldShade;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 1. Deep Imperial Scarlet Ambient Background */}
      <div className="absolute inset-0 bg-[#4A0E17]" />

      {/* 2. Radial Volumetric Light Auras */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] rounded-full opacity-40 blur-[130px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #631726 0%, #2D080E 70%)' }}
      />
      <div
        className="absolute top-[35%] right-[-15%] w-[900px] h-[900px] rounded-full opacity-35 blur-[150px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7A3E65 0%, #4A0E17 75%)' }}
      />
      <div
        className="absolute bottom-[-10%] left-[20%] w-[1000px] h-[800px] rounded-full opacity-30 blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E09F3E 0%, #2D080E 70%)' }}
      />

      {/* 3. Micro-Glitter Golden Dust Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full opacity-80" />

      {/* 4. Multi-Layered 3D Parallax Floating Jewellery Cutouts */}
      
      {/* Floating Element 1: Polki Choker Silhouette (Top Left) */}
      <motion.div
        style={{
          y: layer1Y,
          x: springX,
          rotate: rotate1,
        }}
        className="absolute top-[12%] left-[4%] w-48 sm:w-64 aspect-square rounded-full z-10 opacity-25 filter blur-[1px] animate-float-slow"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#D4AF37]/30 bg-gradient-to-br from-[#631726]/40 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=75"
            alt="Floating Polki Choker"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-70"
          />
        </div>
      </motion.div>

      {/* Floating Element 2: Royal Jhumka Accent (Top Right) */}
      <motion.div
        style={{
          y: layer2Y,
          x: springX,
          rotate: rotate2,
        }}
        className="absolute top-[28%] right-[5%] w-40 sm:w-56 aspect-square rounded-full z-10 opacity-30 filter blur-[0.5px] animate-float-medium"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#FFF3B0]/35 bg-gradient-to-bl from-[#7A3E65]/40 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=400&q=75"
            alt="Floating Temple Jhumka"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-75"
          />
        </div>
      </motion.div>

      {/* Floating Element 3: Gold Bangle Stack (Mid-Left) */}
      <motion.div
        style={{
          y: layer3Y,
          x: springX,
          rotate: rotate1,
        }}
        className="absolute top-[60%] left-[6%] w-44 sm:w-60 aspect-square rounded-full z-10 opacity-20 filter blur-[1px] animate-float-slow"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#E09F3E]/30 bg-gradient-to-tr from-[#2D080E]/60 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=75"
            alt="Floating Bangles"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-65"
          />
        </div>
      </motion.div>

      {/* Floating Element 4: Amethyst Pendant Orbit (Bottom Right) */}
      <motion.div
        style={{
          y: layer1Y,
          x: springX,
          rotate: rotate2,
        }}
        className="absolute top-[78%] right-[8%] w-52 sm:w-72 aspect-square rounded-full z-10 opacity-25 filter blur-[0.8px] animate-float-medium"
      >
        <div className="relative w-full h-full rounded-full p-2 border border-[#A37081]/35 bg-gradient-to-br from-[#4C223E]/50 to-transparent backdrop-blur-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1611591475152-477038e83be6?auto=format&fit=crop&w=400&q=75"
            alt="Floating Amethyst Pendant"
            fill
            className="object-cover rounded-full mix-blend-screen opacity-70"
          />
        </div>
      </motion.div>

      {/* Vignette Overlay for Depth */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#2D080E]/70 pointer-events-none" />
    </div>
  );
}
