import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Imperial Scarlet & Pearl Gold
        imperialScarlet: "#4A0E17",
        obsidianGarnet: "#2D080E",
        pearlGold: "#F4E8C1",
        regalGold: "#D4AF37",
        crimsonCard: "#631726",

        // Pastel Yellow & Royal Marigold
        pastelYellow: "#FFF3B0",
        warmAmber: "#E09F3E",

        // Orchid Amethyst & Misty Amethyst
        orchidAmethyst: "#7A3E65",
        mistyAmethyst: "#A37081",
        amethystPlum: "#4C223E",

        // Romantic Mauve System
        blush: "#F2D7DC",
        dustyRose: "#D49AAA",
        mauveWood: "#A8788E",
        deepPlum: "#6B4A5E",
        mulberry: "#3E2A3A",
        warmIvory: "#FAF6F4",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'amethyst-glow': '0 0 30px rgba(122, 62, 101, 0.45)',
        'scarlet-depth': '0 20px 40px -15px rgba(45, 8, 14, 0.7)',
      }
    },
  },
  plugins: [],
};
export default config;
