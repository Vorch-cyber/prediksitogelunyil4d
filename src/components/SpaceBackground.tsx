import { useEffect, useRef, useState } from 'react';

type FlagType = 'AU' | 'SG' | 'MY' | 'MO' | 'HK';

interface FallingFlag {
  x: number;
  y: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  wavePhase: number;
  waveSpeed: number;
  width: number;
  height: number;
  tilt: number;
  type: FlagType;
  opacity: number;
}

interface TwinkleStar {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  color: string;
}

interface FlyingAstronaut {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  bobPhase: number;
  bobSpeed: number;
  tilt: number;
  facingRight: boolean;
  visorVariant: 'gold' | 'cyan';
  flamePhase: number;
}

const FLAG_TYPES: FlagType[] = ['AU', 'SG', 'MY', 'MO', 'HK'];
const TWINKLE_COLORS = ['#FFFFFF', '#F3DFEE', '#D5A04D', '#58ABBA'];

// Deep cosmic obsidian & royal violet palette matching the UNYIL4D astronaut banner
const BG_THEMES = [
  { from: '#10061C', via: '#1E0A33', to: '#2E0F4F', glowA: 'rgba(176, 83, 190, 0.22)', glowB: 'rgba(88, 171, 186, 0.14)' },
  { from: '#0D0719', via: '#1A0B2E', to: '#290E47', glowA: 'rgba(106, 53, 144, 0.24)', glowB: 'rgba(213, 160, 77, 0.12)' },
  { from: '#120720', via: '#230D3B', to: '#351256', glowA: 'rgba(155, 96, 157, 0.22)', glowB: 'rgba(88, 171, 186, 0.15)' },
  { from: '#0B0818', via: '#180B2B', to: '#2A0F49', glowA: 'rgba(176, 83, 190, 0.20)', glowB: 'rgba(106, 53, 144, 0.18)' },
];

function createFlagCanvas(type: FlagType, w = 96, h = 64): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) return c;

  const drawStar = (cx: number, cy: number, spikes: number, outerR: number, innerR: number, color: string) => {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    g.beginPath();
    g.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      g.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      g.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    g.closePath();
    g.fillStyle = color;
    g.fill();
  };

  if (type === 'SG') {
    g.fillStyle = '#EF3340';
    g.fillRect(0, 0, w, h / 2);
    g.fillStyle = '#FFFFFF';
    g.fillRect(0, h / 2, w, h / 2);

    g.fillStyle = '#FFFFFF';
    g.beginPath();
    g.arc(w * 0.24, h * 0.25, h * 0.17, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#EF3340';
    g.beginPath();
    g.arc(w * 0.285, h * 0.25, h * 0.145, 0, Math.PI * 2);
    g.fill();

    const cx = w * 0.31;
    const cy = h * 0.25;
    const ringR = h * 0.1;
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      drawStar(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, 5, 3.2, 1.3, '#FFFFFF');
    }
  } else if (type === 'MY') {
    const stripeH = h / 14;
    for (let i = 0; i < 14; i++) {
      g.fillStyle = i % 2 === 0 ? '#CC0001' : '#FFFFFF';
      g.fillRect(0, i * stripeH, w, stripeH + 0.5);
    }
    g.fillStyle = '#010066';
    g.fillRect(0, 0, w * 0.5, stripeH * 8);

    g.fillStyle = '#FFCC00';
    g.beginPath();
    g.arc(w * 0.21, h * 0.28, h * 0.17, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#010066';
    g.beginPath();
    g.arc(w * 0.245, h * 0.28, h * 0.14, 0, Math.PI * 2);
    g.fill();

    drawStar(w * 0.34, h * 0.28, 14, h * 0.12, h * 0.055, '#FFCC00');
  } else if (type === 'AU') {
    g.fillStyle = '#012169';
    g.fillRect(0, 0, w, h);

    const uw = w * 0.48;
    const uh = h * 0.5;
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(uw, uh);
    g.moveTo(uw, 0);
    g.lineTo(0, uh);
    g.stroke();

    g.strokeStyle = '#C8102E';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(uw, uh);
    g.moveTo(uw, 0);
    g.lineTo(0, uh);
    g.stroke();

    g.fillStyle = '#FFFFFF';
    g.fillRect(uw * 0.4, 0, uw * 0.2, uh);
    g.fillRect(0, uh * 0.36, uw, uh * 0.28);

    g.fillStyle = '#C8102E';
    g.fillRect(uw * 0.44, 0, uw * 0.12, uh);
    g.fillRect(0, uh * 0.42, uw, uh * 0.16);

    drawStar(w * 0.24, h * 0.74, 7, 6.5, 2.8, '#FFFFFF');
    drawStar(w * 0.74, h * 0.22, 7, 4.2, 1.8, '#FFFFFF');
    drawStar(w * 0.63, h * 0.44, 7, 4.2, 1.8, '#FFFFFF');
    drawStar(w * 0.85, h * 0.41, 7, 4.2, 1.8, '#FFFFFF');
    drawStar(w * 0.75, h * 0.77, 7, 4.2, 1.8, '#FFFFFF');
    drawStar(w * 0.81, h * 0.58, 5, 2.8, 1.2, '#FFFFFF');
  } else if (type === 'HK') {
    g.fillStyle = '#DE2910';
    g.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let i = 0; i < 5; i++) {
      g.save();
      g.translate(cx, cy);
      g.rotate((i * Math.PI * 2) / 5);
      g.fillStyle = '#FFFFFF';
      g.beginPath();
      g.ellipse(0, -h * 0.18, h * 0.085, h * 0.17, 0.25, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#DE2910';
    g.beginPath();
    g.arc(cx, cy, 3, 0, Math.PI * 2);
    g.fill();
  } else if (type === 'MO') {
    g.fillStyle = '#00785E';
    g.fillRect(0, 0, w, h);

    drawStar(w * 0.5, h * 0.21, 5, 4.8, 2.0, '#FFDF00');
    drawStar(w * 0.36, h * 0.28, 5, 3.3, 1.4, '#FFDF00');
    drawStar(w * 0.64, h * 0.28, 5, 3.3, 1.4, '#FFDF00');
    drawStar(w * 0.28, h * 0.39, 5, 3.0, 1.3, '#FFDF00');
    drawStar(w * 0.72, h * 0.39, 5, 3.0, 1.3, '#FFDF00');

    const cx = w * 0.5;
    const cy = h * 0.62;
    g.fillStyle = '#FFFFFF';
    g.beginPath();
    g.ellipse(cx, cy - 3, 5.5, 11, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(cx - 8, cy, 5, 9.5, -0.55, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(cx + 8, cy, 5, 9.5, 0.55, 0, Math.PI * 2);
    g.fill();
    g.fillRect(cx - 14, cy + 10, 28, 2.5);
  }

  return c;
}

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [themeIndex, setThemeIndex] = useState(0);

  // Slow, smooth cosmic background color shift every 3 seconds
  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % BG_THEMES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = Math.max(1, window.innerWidth || 1280);
    let height = Math.max(1, window.innerHeight || 800);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateSize = () => {
      width = Math.max(1, window.innerWidth || 1280);
      height = Math.max(1, window.innerHeight || 800);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    const flagSprites: Record<FlagType, HTMLCanvasElement> = {
      AU: createFlagCanvas('AU'),
      SG: createFlagCanvas('SG'),
      MY: createFlagCanvas('MY'),
      MO: createFlagCanvas('MO'),
      HK: createFlagCanvas('HK'),
    };

    // Subtle slow twinkling starlight ("kelap kelip selu")
    const starCount = width < 768 ? 18 : 28;
    const stars: TwinkleStar[] = Array.from({ length: starCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1.3 + (idx % 3) * 0.85,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + (idx % 4) * 0.005,
      color: TWINKLE_COLORS[idx % TWINKLE_COLORS.length],
    }));

    // Clean, sparse waving flags (1 of each market flag on desktop)
    const flagCount = width < 768 ? 4 : 5;
    const flags: FallingFlag[] = Array.from({ length: flagCount }, (_, idx) => {
      const fw = width < 768 ? 46 : 56;
      const fh = width < 768 ? 30 : 37;
      return {
        x: ((idx + 0.5) / flagCount) * Math.max(120, width - fw),
        y: -fh - idx * (height / flagCount),
        vy: 0.52 + (idx % 3) * 0.16,
        swayAmp: 12 + (idx % 3) * 6,
        swayFreq: 0.012 + (idx % 3) * 0.003,
        phase: idx * 1.3,
        wavePhase: idx * 0.9,
        waveSpeed: 0.08 + (idx % 3) * 0.02,
        width: fw,
        height: fh,
        tilt: (Math.random() - 0.5) * 0.14,
        type: FLAG_TYPES[idx % FLAG_TYPES.length],
        opacity: 0.78,
      };
    });

    // Flying Astronauts matching the UNYIL4D banner aesthetic (pearl suit, violet/cyan/gold trim)
    const astronautCount = width < 768 ? 3 : 4;
    const astronauts: FlyingAstronaut[] = Array.from({ length: astronautCount }, (_, idx) => {
      const facingRight = idx % 2 === 0;
      const baseSpeed = 0.75 + (idx % 3) * 0.25;
      return {
        x: facingRight
          ? -80 - idx * 180
          : width + 80 + idx * 180,
        y: height * (0.18 + (idx / astronautCount) * 0.62),
        vx: facingRight ? baseSpeed : -baseSpeed,
        vy: (idx % 2 === 0 ? -1 : 1) * 0.12,
        scale: width < 768 ? 0.65 + (idx % 2) * 0.12 : 0.78 + (idx % 3) * 0.14,
        bobPhase: idx * 1.7,
        bobSpeed: 0.028 + (idx % 2) * 0.008,
        tilt: facingRight ? 0.22 : -0.22,
        facingRight,
        visorVariant: idx % 2 === 0 ? 'gold' : 'cyan',
        flamePhase: idx * 1.1,
      };
    });

    const drawTwinkleStar = (star: TwinkleStar) => {
      const alpha = 0.08 + ((Math.sin(star.phase) + 1) * 0.5) * 0.67;
      const glowR = star.size * 3.4;

      ctx.save();
      ctx.globalAlpha = alpha;

      const grad = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, glowR);
      grad.addColorStop(0, star.color);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(star.x, star.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      if (star.size > 2) {
        ctx.strokeStyle = star.color;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(star.x - star.size * 1.8, star.y);
        ctx.lineTo(star.x + star.size * 1.8, star.y);
        ctx.moveTo(star.x, star.y - star.size * 1.8);
        ctx.lineTo(star.x, star.y + star.size * 1.8);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawWavingFlag = (flag: FallingFlag) => {
      const sprite = flagSprites[flag.type];
      const swayX = Math.sin(flag.phase) * flag.swayAmp;
      const drawX = flag.x + swayX;
      const drawY = flag.y;
      const strips = 14;
      const srcSliceW = sprite.width / strips;
      const dstSliceW = flag.width / strips;

      ctx.save();
      ctx.globalAlpha = flag.opacity;
      ctx.translate(drawX + flag.width / 2, drawY + flag.height / 2);
      ctx.rotate(flag.tilt + Math.cos(flag.phase) * 0.07);
      ctx.translate(-flag.width / 2, -flag.height / 2);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(2, 4, flag.width, flag.height);

      for (let s = 0; s < strips; s++) {
        const t = s / strips;
        const rippleY = Math.sin(flag.wavePhase + t * Math.PI * 2.4) * (1.8 + t * 2.2);
        ctx.drawImage(
          sprite,
          s * srcSliceW,
          0,
          srcSliceW + 0.5,
          sprite.height,
          s * dstSliceW,
          rippleY,
          dstSliceW + 0.6,
          flag.height
        );
      }

      const shimmerGrad = ctx.createLinearGradient(0, 0, flag.width, 0);
      const foldPos = (Math.sin(flag.wavePhase) + 1) * 0.35 + 0.15;
      shimmerGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
      shimmerGrad.addColorStop(Math.min(0.9, foldPos), 'rgba(255,255,255,0.22)');
      shimmerGrad.addColorStop(1, 'rgba(0,0,0,0.08)');
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(0, -2, flag.width, flag.height + 4);

      ctx.restore();
    };

    const roundRectPath = (x: number, y: number, w: number, h: number, r: number) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    const drawAstronaut = (astro: FlyingAstronaut) => {
      const bobY = Math.sin(astro.bobPhase) * 14;
      const swayRot = Math.cos(astro.bobPhase * 0.8) * 0.08;
      const armSwing = Math.sin(astro.bobPhase * 1.1) * 0.18;
      const legSwing = Math.cos(astro.bobPhase * 1.1) * 0.15;
      const flameFlicker = 0.8 + Math.sin(astro.flamePhase) * 0.25;

      ctx.save();
      ctx.translate(astro.x, astro.y + bobY);
      ctx.scale(astro.facingRight ? astro.scale : -astro.scale, astro.scale);
      ctx.rotate(astro.tilt + swayRot);

      // Soft outer aura around flying astronaut
      const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 68);
      aura.addColorStop(0, astro.visorVariant === 'gold' ? 'rgba(213, 160, 77, 0.22)' : 'rgba(88, 171, 186, 0.22)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();

      // Jetpack thruster flame (cyan/violet/gold exhaust)
      ctx.save();
      ctx.translate(-22, 10);
      ctx.rotate(0.45);
      const flameGrad = ctx.createLinearGradient(0, 0, 0, 32 * flameFlicker);
      flameGrad.addColorStop(0, '#FFFFFF');
      flameGrad.addColorStop(0.3, astro.visorVariant === 'gold' ? '#D5A04D' : '#58ABBA');
      flameGrad.addColorStop(0.7, '#B053BE');
      flameGrad.addColorStop(1, 'rgba(176, 83, 190, 0)');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.quadraticCurveTo(0, 36 * flameFlicker, 6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Jetpack backpack
      ctx.fillStyle = '#6A3590';
      ctx.strokeStyle = '#CBA2C9';
      ctx.lineWidth = 2;
      roundRectPath(-26, -12, 16, 28, 6);
      ctx.fill();
      ctx.stroke();

      // Back arm
      ctx.save();
      ctx.translate(-6, -4);
      ctx.rotate(-0.5 - armSwing);
      ctx.fillStyle = '#CBA2C9';
      roundRectPath(-4, 0, 10, 22, 5);
      ctx.fill();
      ctx.fillStyle = '#6A3590';
      ctx.beginPath();
      ctx.arc(1, 22, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Back leg
      ctx.save();
      ctx.translate(-6, 18);
      ctx.rotate(0.45 - legSwing);
      ctx.fillStyle = '#CBA2C9';
      roundRectPath(-5, 0, 11, 24, 5);
      ctx.fill();
      // Boot
      ctx.fillStyle = '#5A2060';
      roundRectPath(-5, 19, 14, 8, 4);
      ctx.fill();
      ctx.restore();

      // Front leg
      ctx.save();
      ctx.translate(4, 18);
      ctx.rotate(0.15 + legSwing);
      ctx.fillStyle = '#F3DFEE';
      roundRectPath(-5, 0, 12, 25, 6);
      ctx.fill();
      // Violet knee stripe
      ctx.fillStyle = '#B053BE';
      ctx.fillRect(-4, 10, 10, 4);
      // Boot
      ctx.fillStyle = '#6A3590';
      roundRectPath(-5, 20, 15, 8, 4);
      ctx.fill();
      ctx.restore();

      // Torso spacesuit
      ctx.fillStyle = '#F3DFEE';
      ctx.strokeStyle = '#CBA2C9';
      ctx.lineWidth = 2;
      roundRectPath(-14, -12, 28, 33, 12);
      ctx.fill();
      ctx.stroke();

      // Chest control unit (matching banner gold/cyan/purple accents)
      ctx.fillStyle = '#2E0F4F';
      roundRectPath(-6, -3, 14, 11, 3);
      ctx.fill();
      ctx.fillStyle = '#58ABBA';
      ctx.fillRect(-3, 0, 4, 4);
      ctx.fillStyle = '#D5A04D';
      ctx.fillRect(3, 0, 3, 4);

      // Front arm reaching forward dynamically
      ctx.save();
      ctx.translate(8, -4);
      ctx.rotate(-1.05 + armSwing);
      ctx.fillStyle = '#F3DFEE';
      ctx.strokeStyle = '#CBA2C9';
      ctx.lineWidth = 1.5;
      roundRectPath(-4, 0, 11, 23, 5);
      ctx.fill();
      ctx.stroke();
      // Glove
      ctx.fillStyle = '#B053BE';
      ctx.beginPath();
      ctx.arc(1.5, 23, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Helmet outer shell
      ctx.fillStyle = '#F3DFEE';
      ctx.strokeStyle = '#CBA2C9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(2, -23, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing reflective visor (gold or cyan matching banner)
      const visorGrad = ctx.createLinearGradient(-4, -34, 18, -14);
      if (astro.visorVariant === 'gold') {
        visorGrad.addColorStop(0, '#FDE68A');
        visorGrad.addColorStop(0.5, '#D5A04D');
        visorGrad.addColorStop(1, '#6A3590');
      } else {
        visorGrad.addColorStop(0, '#A5F3FC');
        visorGrad.addColorStop(0.5, '#58ABBA');
        visorGrad.addColorStop(1, '#2E0F4F');
      }
      ctx.fillStyle = visorGrad;
      ctx.beginPath();
      ctx.ellipse(6, -23, 12.5, 11, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Crisp specular highlight on helmet visor
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(3, -28, 5, 2.3, -0.35, 0, Math.PI * 2);
      ctx.fill();

      // Tiny helmet antenna on side
      ctx.strokeStyle = '#CBA2C9';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-12, -26);
      ctx.lineTo(-15, -38);
      ctx.stroke();
      ctx.fillStyle = '#58ABBA';
      ctx.beginPath();
      ctx.arc(-15, -39, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Slow calm twinkling starlight ("kelap kelip selu")
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.phase += s.speed;
        }
        drawTwinkleStar(s);
      }

      // 2. Gentle waving falling flags
      for (let i = 0; i < flags.length; i++) {
        const f = flags[i];
        if (!prefersReducedMotion) {
          f.y += f.vy;
          f.phase += f.swayFreq;
          f.wavePhase += f.waveSpeed;

          if (f.y > height + f.height + 20) {
            f.y = -f.height - Math.random() * 40;
            f.x = Math.random() * Math.max(80, width - f.width);
          }
        }
        drawWavingFlag(f);
      }

      // 3. Flying astronauts floating across the space canvas
      for (let i = 0; i < astronauts.length; i++) {
        const a = astronauts[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          a.bobPhase += a.bobSpeed;
          a.flamePhase += 0.22;

          // Wrap smoothly around screen edges
          if (a.facingRight && a.x > width + 120) {
            a.x = -120;
            a.y = height * (0.15 + Math.random() * 0.7);
          } else if (!a.facingRight && a.x < -120) {
            a.x = width + 120;
            a.y = height * (0.15 + Math.random() * 0.7);
          }

          if (a.y < height * 0.12 || a.y > height * 0.88) {
            a.vy = -a.vy;
          }
        }
        drawAstronaut(a);
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    window.addEventListener('resize', updateSize);
    step();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  const currentTheme = BG_THEMES[themeIndex];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-[background-color] duration-[2200ms] ease-in-out"
      style={{
        backgroundColor: currentTheme.via,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(135deg, ${currentTheme.from}CC 0%, transparent 50%, ${currentTheme.to}DD 100%), radial-gradient(circle at 20% 25%, ${currentTheme.glowA}, transparent 55%), radial-gradient(circle at 80% 75%, ${currentTheme.glowB}, transparent 55%)`,
        }}
      />
      <canvas ref={canvasRef} className="relative block h-full w-full opacity-90" />
    </div>
  );
}
