const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const FRAME_COUNT = 140;
const WIDTH = 1200;
const HEIGHT = 800;
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'sequence');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function generateSvgFrame(index, total) {
  const progress = index / (total - 1); // 0 to 1

  // Color transitions based on the romantic mauve palette
  let bgGrad1, bgGrad2, bgGrad3, ambientGlow;
  
  if (progress < 0.20) {
    // 0 - 20%: Macro detail (Soft Ivory to Blush Pink)
    bgGrad1 = '#FAF6F4';
    bgGrad2 = '#F2D7DC';
    bgGrad3 = '#EBD0D7';
    ambientGlow = 'rgba(212, 154, 170, 0.35)';
  } else if (progress < 0.45) {
    // 20 - 45%: Craft & Assembly (Blush to Dusty Rose)
    const t = (progress - 0.20) / 0.25;
    bgGrad1 = '#F9F1F3';
    bgGrad2 = '#EBCDD5';
    bgGrad3 = '#D49AAA';
    ambientGlow = 'rgba(168, 120, 142, 0.4)';
  } else if (progress < 0.65) {
    // 45 - 65%: Bridal Grandeur (Dusty Rose & Mauve Wood)
    bgGrad1 = '#FAF4F6';
    bgGrad2 = '#DDAEBC';
    bgGrad3 = '#A8788E';
    ambientGlow = 'rgba(212, 175, 55, 0.45)';
  } else if (progress < 0.80) {
    // 65 - 80%: Collections Transition
    bgGrad1 = '#F4EBEE';
    bgGrad2 = '#B98A9E';
    bgGrad3 = '#7B546D';
    ambientGlow = 'rgba(212, 154, 170, 0.4)';
  } else {
    // 80 - 100%: Deep Plum / Mulberry Signature Reveal
    const t = (progress - 0.80) / 0.20;
    bgGrad1 = '#4A3245';
    bgGrad2 = '#3E2A3A';
    bgGrad3 = '#281A25';
    ambientGlow = 'rgba(212, 175, 55, 0.55)';
  }

  const isDark = progress >= 0.80;
  const goldColor = isDark ? '#F5D77F' : '#D4AF37';
  const goldAccent = isDark ? '#FFF0B8' : '#F9E599';
  const emeraldColor = '#1B6B4D';
  const rubyColor = '#9E1B32';
  const pearlColor = '#FDFBF7';
  const textColor = isDark ? '#FAF6F4' : '#3E2A3A';
  const subtextColor = isDark ? '#D49AAA' : '#6B4A5E';

  // Dynamic parameters calculated by scroll progress
  const rotation = progress * 720; // 2 full revolutions over scroll
  const scale = 0.7 + Math.sin(progress * Math.PI) * 0.45;
  const pulse = Math.sin(progress * 16) * 10;
  const shimmerX = (progress * 1800) % 1400 - 100;
  
  // Center coordinates
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;

  // Generate faceted gemstone sparkle points
  let sparkles = '';
  const numSparkles = 12;
  for (let i = 0; i < numSparkles; i++) {
    const angle = (i / numSparkles) * Math.PI * 2 + (progress * 4);
    const dist = 140 + Math.sin(progress * 8 + i) * 80;
    const sx = cx + Math.cos(angle) * dist;
    const sy = cy + Math.sin(angle) * dist * 0.65;
    const sOpacity = Math.max(0, Math.sin(progress * 12 + i * 2));
    const sSize = 4 + sOpacity * 8;
    sparkles += `
      <g transform="translate(${sx}, ${sy})" opacity="${sOpacity}">
        <path d="M 0,-${sSize} L ${sSize*0.25},-${sSize*0.25} L ${sSize},0 L ${sSize*0.25},${sSize*0.25} L 0 revolutionary,${sSize} L -${sSize*0.25},${sSize*0.25} L -${sSize},0 L -${sSize*0.25},-${sSize*0.25} Z" fill="${goldAccent}" />
        <circle cx="0" cy="0" r="${sSize*0.3}" fill="#FFFFFF" />
      </g>
    `;
  }

  // Generate Choker Arc & Emerald droplets
  let chokerElements = '';
  const arcCount = 18;
  for (let i = 0; i < arcCount; i++) {
    const t = i / (arcCount - 1);
    const theta = Math.PI * 0.15 + t * Math.PI * 0.70;
    const r = 240 + Math.sin(t * Math.PI) * 30;
    const px = cx + Math.cos(theta) * r;
    const py = cy + 40 + Math.sin(theta) * (r * 0.65);
    
    // Emerald bead drop
    const dropY = py + 24 + Math.sin(progress * 10 + i) * 4;
    chokerElements += `
      <!-- Polki Setting Unit -->
      <g transform="translate(${px}, ${py})">
        <rect x="-12" y="-12" width="24" height="24" rx="4" fill="${goldColor}" stroke="${goldAccent}" stroke-width="1.5" />
        <circle cx="0" cy="0" r="8" fill="#FFFFFF" opacity="0.9" />
        <circle cx="-2" cy="-2" r="3" fill="#FFFFFF" />
        
        <!-- Suspended Emerald Droplet -->
        <line x1="0" y1="12" x2="0" y2="22" stroke="${goldColor}" stroke-width="2" />
        <ellipse cx="0" cy="${dropY - py}" rx="5" ry="8" fill="${emeraldColor}" stroke="${goldColor}" stroke-width="1" />
        <ellipse cx="-1" cy="${dropY - py - 2}" rx="2" ry="3" fill="#A8F5D2" opacity="0.7" />
        
        <!-- Pearl bead -->
        <circle cx="0" cy="${dropY - py + 12}" r="3" fill="${pearlColor}" stroke="#E0D7D0" stroke-width="0.5" />
      </g>
    `;
  }

  // Center Grand Medallion / Pendant
  const pendantSize = 75 + Math.sin(progress * Math.PI) * 15;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
      <defs>
        <!-- Background Radial Gradient -->
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="${bgGrad1}" />
          <stop offset="50%" stop-color="${bgGrad2}" />
          <stop offset="100%" stop-color="${bgGrad3}" />
        </radialGradient>

        <!-- Luxury Gold Gradient -->
        <linearGradient id="goldLuster" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${goldAccent}" />
          <stop offset="35%" stop-color="${goldColor}" />
          <stop offset="70%" stop-color="#9E7822" />
          <stop offset="100%" stop-color="${goldAccent}" />
        </linearGradient>

        <!-- Diamond Shimmer Gradient -->
        <linearGradient id="shimmerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(255,255,255,0)" />
          <stop offset="50%" stop-color="rgba(255,255,255,0.7)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </linearGradient>

        <!-- Ambient Glow Filter -->
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="15" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        
        <filter id="goldShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="${isDark ? 'rgba(0,0,0,0.6)' : 'rgba(107, 74, 94, 0.25)'}" />
        </filter>
      </defs>

      <!-- Background Atmosphere -->
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bgGrad)" />

      <!-- Romantic Radial Aura -->
      <circle cx="${cx}" cy="${cy}" r="320" fill="${ambientGlow}" filter="url(#glow)" />
      <circle cx="${cx}" cy="${cy}" r="180" fill="${goldAccent}" opacity="${isDark ? '0.18' : '0.12'}" filter="url(#glow)" />

      <!-- Concentric Ornate Filigree Rings (Rotating with scroll) -->
      <g transform="translate(${cx}, ${cy}) rotate(${rotation * 0.15}) scale(${scale})" filter="url(#goldShadow)">
        <!-- Outer Floral Ring -->
        <circle cx="0" cy="0" r="260" fill="none" stroke="url(#goldLuster)" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.65" />
        <circle cx="0" cy="0" r="240" fill="none" stroke="${goldColor}" stroke-width="2" opacity="0.8" />
        
        <!-- Sacred Geometry / Mandala Petals -->
        ${Array.from({ length: 12 }).map((_, i) => {
          const deg = (i * 30);
          return `
            <g transform="rotate(${deg})">
              <path d="M 0,-140 C 25,-180 25,-220 0,-240 C -25,-220 -25,-180 0,-140 Z" fill="none" stroke="url(#goldLuster)" stroke-width="1.5" />
              <circle cx="0" cy="-210" r="4" fill="${rubyColor}" stroke="${goldAccent}" stroke-width="0.8" />
              <circle cx="0" cy="-240" r="3" fill="${pearlColor}" />
            </g>
          `;
        }).join('')}
      </g>

      <!-- Royal Choker Ensemble -->
      <g filter="url(#goldShadow)" transform="scale(${0.85 + progress * 0.15}) translate(${(1 - (0.85 + progress * 0.15)) * cx * 0.2}, 0)">
        ${chokerElements}
      </g>

      <!-- Central Grand Medallion / Solitaire / Jadau Centerpiece -->
      <g transform="translate(${cx}, ${cy + 30 + pulse * 0.3}) scale(${scale})" filter="url(#goldShadow)">
        <!-- Outer Jadau Gold Halo -->
        <polygon points="
          0,-${pendantSize} ${pendantSize*0.38},-${pendantSize*0.92} ${pendantSize*0.71},-${pendantSize*0.71} 
          ${pendantSize*0.92},-${pendantSize*0.38} ${pendantSize},0 ${pendantSize*0.92},${pendantSize*0.38} 
          ${pendantSize*0.71},${pendantSize*0.71} ${pendantSize*0.38},${pendantSize*0.92} 0,${pendantSize} 
          -${pendantSize*0.38},${pendantSize*0.92} -${pendantSize*0.71},${pendantSize*0.71} -${pendantSize*0.92},${pendantSize*0.38} 
          -${pendantSize},0 -${pendantSize*0.92},-${pendantSize*0.38} -${pendantSize*0.71},-${pendantSize*0.71} 
          -${pendantSize*0.38},-${pendantSize*0.92}
        " fill="url(#goldLuster)" stroke="${goldAccent}" stroke-width="2.5" />

        <!-- Emerald Frame Tier -->
        <circle cx="0" cy="0" r="${pendantSize * 0.68}" fill="none" stroke="${emeraldColor}" stroke-width="6" />
        <circle cx="0" cy="0" r="${pendantSize * 0.68}" fill="none" stroke="${goldAccent}" stroke-width="1" stroke-dasharray="3 4" />

        <!-- Inner Faceted Polki Diamond / Solitaire Centerpiece -->
        <polygon points="
          0,-${pendantSize*0.52} ${pendantSize*0.37},-${pendantSize*0.37} ${pendantSize*0.52},0 
          ${pendantSize*0.37},${pendantSize*0.37} 0,${pendantSize*0.52} -${pendantSize*0.37},${pendantSize*0.37} 
          -${pendantSize*0.52},0 -${pendantSize*0.37},-${pendantSize*0.37}
        " fill="#FFFFFF" stroke="${goldColor}" stroke-width="2" />
        
        <!-- Diamond Facet Table & Reflections -->
        <polygon points="
          0,-${pendantSize*0.28} ${pendantSize*0.20},-${pendantSize*0.20} ${pendantSize*0.28},0 
          ${pendantSize*0.20},${pendantSize*0.20} 0,${pendantSize*0.28} -${pendantSize*0.20},${pendantSize*0.20} 
          -${pendantSize*0.28},0 -${pendantSize*0.20},-${pendantSize*0.20}
        " fill="#F8FAFC" opacity="0.95" />

        <!-- Diamond Prismatic Light Reflections -->
        <line x1="0" y1="-${pendantSize*0.52}" x2="0" y2="-${pendantSize*0.28}" stroke="#E2E8F0" stroke-width="1.5" />
        <line x1="${pendantSize*0.52}" y1="0" x2="${pendantSize*0.28}" y2="0" stroke="#E2E8F0" stroke-width="1.5" />
        <line x1="0" y1="${pendantSize*0.52}" x2="0" y2="${pendantSize*0.28}" stroke="#E2E8F0" stroke-width="1.5" />
        <line x1="-${pendantSize*0.52}" y1="0" x2="-${pendantSize*0.28}" y2="0" stroke="#E2E8F0" stroke-width="1.5" />

        <!-- Light Glint Center -->
        <circle cx="-${pendantSize*0.08}" cy="-${pendantSize*0.08}" r="${pendantSize*0.07}" fill="#FFFFFF" />

        <!-- Suspended Master Emerald Tear Drop -->
        <g transform="translate(0, ${pendantSize + 8})">
          <ellipse cx="0" cy="18" rx="14" ry="24" fill="${emeraldColor}" stroke="${goldColor}" stroke-width="2" />
          <ellipse cx="-3" cy="12" rx="5" ry="10" fill="#A8F5D2" opacity="0.75" />
          <circle cx="0" cy="46" r="6" fill="${pearlColor}" stroke="#D1C4B8" stroke-width="1" />
        </g>
      </g>

      <!-- Sparkles Layer -->
      ${sparkles}

      <!-- Sweeping Luxury Light Beam -->
      <rect x="${shimmerX}" y="0" width="120" height="${HEIGHT}" fill="url(#shimmerGrad)" transform="skewX(-25)" opacity="${0.25 + Math.sin(progress * Math.PI) * 0.35}" />

      <!-- Subtle Luxury Watermark Signature -->
      <text x="${WIDTH / 2}" y="${HEIGHT - 32}" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="14" letter-spacing="4" fill="${subtextColor}" opacity="0.6">
        PARIJAT HEIRLOOM ATELIER • NO. ${String(index + 1).padStart(3, '0')}
      </text>
    </svg>
  `;
}

async function run() {
  console.log(`Generating ${FRAME_COUNT} cinematic luxury frames into ${OUTPUT_DIR}...`);
  const startTime = Date.now();

  for (let i = 0; i < FRAME_COUNT; i++) {
    const svg = generateSvgFrame(i, FRAME_COUNT);
    const fileName = `frame_${i}.webp`;
    const filePath = path.join(OUTPUT_DIR, fileName);

    await sharp(Buffer.from(svg))
      .webp({ quality: 90, lossless: false })
      .toFile(filePath);

    if (i % 25 === 0 || i === FRAME_COUNT - 1) {
      console.log(`Rendered frame ${i + 1}/${FRAME_COUNT} -> ${fileName}`);
    }
  }

  console.log(`✅ Successfully generated all ${FRAME_COUNT} frames in ${((Date.now() - startTime) / 1000).toFixed(2)}s`);
}

run().catch(console.error);
