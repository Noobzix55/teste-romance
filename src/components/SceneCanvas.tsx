import { useEffect, useRef } from 'react';
import type { LocationId } from '../types/game';

interface SceneCanvasProps {
  location: LocationId;
  pointerX?: number; // -1 to 1
  pointerY?: number; // -1 to 1
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rot: number;
  vrot: number;
  phase: number;
  tint: string;
}

const createParticles = (location: LocationId, count: number): Particle[] => {
  const palette: Record<LocationId, string[]> = {
    courtyard: ['#f5c293', '#d97a5a', '#f7dfb8', '#e3966e'],
    library: ['#f3d69c', '#e8ba6e', '#fff3d4'],
    rooftop: ['#f8d8a8', '#e8a87c', '#fff4df'],
    studio: ['#f59e0b', '#dc2626', '#fbbf24'],
    atelier: ['#e8b67b', '#6cb2d1', '#f3e5d0', '#d97736'],
    greenhouse: ['#9be5b4', '#f7e599', '#d2f5d8'],
    festival: ['#f5c16c', '#ea8f4d', '#ffe3a8', '#f9d494'],
  };
  const colors = palette[location];
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx:
      location === 'festival'
        ? (Math.random() - 0.5) * 0.00018
        : location === 'library'
        ? (Math.random() - 0.5) * 0.00012
        : 0.00025 + Math.random() * 0.0005,
    vy:
      location === 'festival'
        ? -(0.00035 + Math.random() * 0.00055)
        : location === 'courtyard' || location === 'rooftop'
        ? 0.00035 + Math.random() * 0.00045
        : location === 'greenhouse'
        ? (Math.random() - 0.5) * 0.00025
        : -(0.00008 + Math.random() * 0.00018),
    size: location === 'festival' ? 6 + Math.random() * 14 : 2 + Math.random() * 6,
    alpha: 0.25 + Math.random() * 0.6,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.025,
    phase: i * 0.7 + Math.random() * Math.PI * 2,
    tint: colors[i % colors.length],
  }));
};

export function SceneCanvas({ location, pointerX = 0, pointerY = 0 }: SceneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: pointerX, y: pointerY });

  useEffect(() => {
    pointerRef.current = { x: pointerX, y: pointerY };
  }, [pointerX, pointerY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count =
      location === 'festival'
        ? 44
        : location === 'courtyard'
        ? 38
        : location === 'greenhouse'
        ? 42
        : 32;
    const particles = createParticles(location, count);

    const rainDrops =
      location === 'library'
        ? Array.from({ length: 42 }, () => ({
            x: Math.random(),
            y: Math.random(),
            len: 18 + Math.random() * 28,
            spd: 0.012 + Math.random() * 0.01,
          }))
        : [];

    const stars =
      location === 'festival' || location === 'rooftop'
        ? Array.from({ length: 65 }, () => ({
            x: Math.random(),
            y: Math.random() * 0.56,
            r: 0.7 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
          }))
        : [];

    let rafId = 0;
    let t = 0;

    const drawSky = () => {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (location === 'courtyard') {
        grad.addColorStop(0, '#1e283b');
        grad.addColorStop(0.38, '#4a3d4a');
        grad.addColorStop(0.72, '#a35b4c');
        grad.addColorStop(1, '#2a1e24');
      } else if (location === 'library') {
        grad.addColorStop(0, '#17151c');
        grad.addColorStop(0.5, '#2b2123');
        grad.addColorStop(1, '#141115');
      } else if (location === 'rooftop') {
        grad.addColorStop(0, '#172038');
        grad.addColorStop(0.42, '#41466d');
        grad.addColorStop(0.74, '#b8745e');
        grad.addColorStop(1, '#1e2230');
      } else if (location === 'studio') {
        grad.addColorStop(0, '#141016');
        grad.addColorStop(0.52, '#2d1820');
        grad.addColorStop(1, '#110d12');
      } else if (location === 'atelier') {
        grad.addColorStop(0, '#1f2836');
        grad.addColorStop(0.45, '#3b3742');
        grad.addColorStop(0.85, '#594238');
        grad.addColorStop(1, '#1c181a');
      } else if (location === 'greenhouse') {
        grad.addColorStop(0, '#102424');
        grad.addColorStop(0.5, '#1e423c');
        grad.addColorStop(1, '#0e1b18');
      } else {
        // festival
        grad.addColorStop(0, '#0a0d1b');
        grad.addColorStop(0.46, '#151c36');
        grad.addColorStop(0.78, '#2d2438');
        grad.addColorStop(1, '#13101a');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    const drawCelestialAndGlow = (px: number, py: number) => {
      if (location === 'festival') {
        // Stars
        stars.forEach((s) => {
          const twinkle = 0.4 + 0.5 * Math.sin(t * 1.4 + s.phase);
          ctx.fillStyle = `rgba(255, 241, 212, ${twinkle})`;
          ctx.beginPath();
          ctx.arc(s.x * width + px * 8, s.y * height + py * 5, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        // Warm crescent moon
        const mx = width * 0.78 + px * 12;
        const my = height * 0.2 + py * 8;
        const moonGlow = ctx.createRadialGradient(mx, my, 12, mx, my, 190);
        moonGlow.addColorStop(0, 'rgba(252, 224, 166, 0.34)');
        moonGlow.addColorStop(0.45, 'rgba(212, 163, 89, 0.09)');
        moonGlow.addColorStop(1, 'rgba(212, 163, 89, 0)');
        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 190, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fce8be';
        ctx.beginPath();
        ctx.arc(mx, my, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#11162b';
        ctx.beginPath();
        ctx.arc(mx - 10, my - 5, 28, 0, Math.PI * 2);
        ctx.fill();
      } else if (location === 'rooftop' || location === 'courtyard') {
        const sx = width * (location === 'rooftop' ? 0.62 : 0.72) + px * 16;
        const sy = height * (location === 'rooftop' ? 0.56 : 0.42) + py * 10;
        const sunGlow = ctx.createRadialGradient(sx, sy, 18, sx, sy, width * 0.42);
        sunGlow.addColorStop(0, 'rgba(255, 212, 152, 0.42)');
        sunGlow.addColorStop(0.35, 'rgba(216, 122, 86, 0.16)');
        sunGlow.addColorStop(1, 'rgba(216, 122, 86, 0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, width, height);
        if (location === 'rooftop') {
          stars.forEach((s) => {
            const twinkle = 0.18 + 0.25 * Math.sin(t * 1.1 + s.phase);
            ctx.fillStyle = `rgba(255, 236, 200, ${twinkle})`;
            ctx.beginPath();
            ctx.arc(s.x * width + px * 6, s.y * height * 0.6 + py * 4, s.r, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      } else if (location === 'studio') {
        // Warm tungsten spotlights
        const lights = [0.22, 0.52, 0.8];
        lights.forEach((lx, i) => {
          const x = width * lx + px * 14 + Math.sin(t * 0.6 + i * 2) * 18;
          const beam = ctx.createLinearGradient(x, 0, x, height * 0.9);
          beam.addColorStop(0, i === 1 ? 'rgba(245, 168, 76, 0.24)' : 'rgba(214, 62, 62, 0.18)');
          beam.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(x - 36, 0);
          ctx.lineTo(x + 36, 0);
          ctx.lineTo(x + 210, height);
          ctx.lineTo(x - 210, height);
          ctx.closePath();
          ctx.fill();
        });
      } else if (location === 'atelier' || location === 'library' || location === 'greenhouse') {
        // Diagonal window / skylight light shafts
        const shaftColor =
          location === 'greenhouse'
            ? 'rgba(145, 224, 178, 0.11)'
            : location === 'atelier'
            ? 'rgba(245, 214, 162, 0.13)'
            : 'rgba(242, 198, 128, 0.12)';
        for (let i = 0; i < 3; i++) {
          const bx = width * (0.18 + i * 0.26) + px * 18;
          const grad = ctx.createLinearGradient(bx, 0, bx + 180, height);
          grad.addColorStop(0, shaftColor);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(bx, 0);
          ctx.lineTo(bx + 120, 0);
          ctx.lineTo(bx + 360, height);
          ctx.lineTo(bx + 150, height);
          ctx.closePath();
          ctx.fill();
        }
      }
    };

    const drawArchitecture = (px: number, py: number) => {
      if (location === 'festival') {
        // Distant ocean reflection band
        const horizon = height * 0.72 + py * 12;
        const seaGrad = ctx.createLinearGradient(0, horizon, 0, height);
        seaGrad.addColorStop(0, 'rgba(24, 28, 52, 0.85)');
        seaGrad.addColorStop(1, 'rgba(10, 11, 20, 0.98)');
        ctx.fillStyle = seaGrad;
        ctx.fillRect(0, horizon, width, height - horizon);

        // Shimmering water reflections of lanterns
        for (let i = 0; i < 16; i++) {
          const rx = width * ((i + 0.5) / 16) + Math.sin(t * 1.2 + i) * 14 + px * 16;
          const ry = horizon + 12 + (i % 5) * 18;
          const rw = 26 + Math.sin(t * 2 + i * 1.7) * 10;
          ctx.fillStyle = 'rgba(238, 179, 98, 0.14)';
          ctx.fillRect(rx - rw / 2, ry, rw, 2.5);
        }

        // Cliffside silhouette + school roofline left
        ctx.fillStyle = '#090b14';
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, horizon - 90 + py * 8);
        ctx.lineTo(width * 0.14 + px * 18, horizon - 115 + py * 8);
        ctx.lineTo(width * 0.22 + px * 18, horizon - 62 + py * 8);
        ctx.lineTo(width * 0.36 + px * 18, horizon - 2 + py * 8);
        ctx.lineTo(width * 0.75 + px * 18, horizon + 14 + py * 8);
        ctx.lineTo(width, horizon - 48 + py * 8);
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();

        // String lights overhead
        ctx.strokeStyle = 'rgba(245, 212, 148, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-20, height * 0.08 + py * 14);
        ctx.quadraticCurveTo(width * 0.5 + px * 22, height * 0.23 + py * 14, width + 20, height * 0.06 + py * 14);
        ctx.stroke();
        for (let i = 1; i < 12; i++) {
          const u = i / 12;
          const lx = (1 - u) * (1 - u) * -20 + 2 * (1 - u) * u * (width * 0.5 + px * 22) + u * u * (width + 20);
          const ly =
            (1 - u) * (1 - u) * (height * 0.08 + py * 14) +
            2 * (1 - u) * u * (height * 0.23 + py * 14) +
            u * u * (height * 0.06 + py * 14);
          const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 20);
          g.addColorStop(0, 'rgba(255, 232, 180, 0.85)');
          g.addColorStop(1, 'rgba(232, 158, 72, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(lx, ly, 20, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (location === 'courtyard') {
        // Distant school clocktower silhouette
        ctx.fillStyle = 'rgba(22, 18, 28, 0.62)';
        const tx = width * 0.22 + px * 16;
        const base = height * 0.78 + py * 10;
        ctx.fillRect(tx, base - 230, 84, 230);
        ctx.beginPath();
        ctx.moveTo(tx - 12, base - 230);
        ctx.lineTo(tx + 42, base - 295);
        ctx.lineTo(tx + 96, base - 230);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(248, 212, 152, 0.65)';
        ctx.beginPath();
        ctx.arc(tx + 42, base - 190, 14, 0, Math.PI * 2);
        ctx.fill();

        // Swaying tree canopy silhouettes left & right
        const sway = Math.sin(t * 0.7) * 8;
        ctx.fillStyle = 'rgba(20, 14, 22, 0.72)';
        ctx.beginPath();
        ctx.arc(-40 + px * 26 + sway * 0.4, height * 0.2, width * 0.22, 0, Math.PI * 2);
        ctx.arc(width * 0.12 + px * 26 + sway, height * 0.05, width * 0.14, 0, Math.PI * 2);
        ctx.arc(width + 30 + px * 26 - sway * 0.5, height * 0.16, width * 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Stone ground & horizon
        ctx.fillStyle = '#18121a';
        ctx.fillRect(0, base, width, height - base + 40);
      } else if (location === 'library') {
        // Tall arched gothic-editorial windows + bookshelves
        ctx.fillStyle = 'rgba(14, 11, 16, 0.72)';
        ctx.fillRect(0, 0, width * 0.12 + px * 16, height);
        ctx.fillRect(width * 0.88 + px * 16, 0, width * 0.15, height);
        for (let i = 0; i < 3; i++) {
          const wx = width * (0.24 + i * 0.26) + px * 14;
          const wy = height * 0.12 + py * 8;
          ctx.strokeStyle = 'rgba(220, 178, 118, 0.24)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(wx - 62, height * 0.72);
          ctx.lineTo(wx - 62, wy + 70);
          ctx.arc(wx, wy + 70, 62, Math.PI, 0);
          ctx.lineTo(wx + 62, height * 0.72);
          ctx.stroke();

          // Soft amber window glow
          const wg = ctx.createLinearGradient(wx, wy, wx, height * 0.72);
          wg.addColorStop(0, 'rgba(240, 198, 134, 0.14)');
          wg.addColorStop(1, 'rgba(240, 198, 134, 0.02)');
          ctx.fillStyle = wg;
          ctx.fill();
        }
        // Subtle rain streaks outside windows
        ctx.strokeStyle = 'rgba(220, 230, 245, 0.16)';
        ctx.lineWidth = 1;
        rainDrops.forEach((d) => {
          const ry = (d.y + (prefersReduced ? 0 : t * d.spd * 22)) % 1;
          const rx = d.x * width;
          ctx.beginPath();
          ctx.moveTo(rx, ry * height * 0.72);
          ctx.lineTo(rx - 4, ry * height * 0.72 + d.len);
          ctx.stroke();
        });
      } else if (location === 'rooftop') {
        const horizon = height * 0.66 + py * 10;
        // Sea shimmer
        ctx.fillStyle = 'rgba(28, 34, 56, 0.65)';
        ctx.fillRect(0, horizon, width, height - horizon);
        for (let i = 0; i < 12; i++) {
          const rx = width * 0.45 + Math.sin(t * 0.8 + i) * (width * 0.25) + px * 10;
          const ry = horizon + 10 + i * 7;
          ctx.fillStyle = 'rgba(252, 200, 146, 0.16)';
          ctx.fillRect(rx - 30, ry, 60, 2);
        }
        // Rooftop railing fence
        const railY = height * 0.71 + py * 16;
        ctx.strokeStyle = 'rgba(18, 16, 26, 0.78)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, railY);
        ctx.lineTo(width, railY);
        ctx.moveTo(0, railY + 42);
        ctx.lineTo(width, railY + 42);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(255, 224, 190, 0.08)';
        for (let x = -40; x < width + 40; x += 28) {
          ctx.beginPath();
          ctx.moveTo(x + px * 22, railY - 60);
          ctx.lineTo(x + 28 + px * 22, railY + 120);
          ctx.stroke();
        }
      } else if (location === 'greenhouse') {
        // Arched botanical ironwork glasshouse
        ctx.strokeStyle = 'rgba(148, 218, 178, 0.16)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
          const r = width * (0.18 + i * 0.14);
          ctx.beginPath();
          ctx.arc(width * 0.5 + px * 12, height * 0.92 + py * 8, r, Math.PI, 0);
          ctx.stroke();
        }
        // Foreground leaf silhouettes
        ctx.fillStyle = 'rgba(8, 22, 18, 0.72)';
        const sway = Math.sin(t * 0.9) * 6;
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.ellipse(
            (i < 3 ? width * 0.04 + i * 48 : width * 0.96 - (i - 3) * 48) + px * 28,
            height * 0.88 + py * 14,
            26,
            135,
            (i < 3 ? 0.35 : -0.35) + sway * 0.008,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      } else if (location === 'atelier') {
        // Soft easel silhouette & arched skylight frame
        ctx.strokeStyle = 'rgba(232, 196, 152, 0.16)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(width * 0.16 + px * 12, 0);
        ctx.lineTo(width * 0.42 + px * 12, height * 0.24);
        ctx.lineTo(width * 0.58 + px * 12, height * 0.24);
        ctx.lineTo(width * 0.84 + px * 12, 0);
        ctx.stroke();
      } else if (location === 'studio') {
        // Subtle sound equalizer ambience bars near horizon
        const barCount = 28;
        const barW = width / barCount;
        for (let i = 0; i < barCount; i++) {
          const h = 14 + Math.abs(Math.sin(t * 1.4 + i * 0.45)) * 42;
          ctx.fillStyle = 'rgba(218, 112, 82, 0.08)';
          ctx.fillRect(i * barW + 4, height * 0.74 - h + py * 10, barW - 8, h);
        }
      }
    };

    const drawParticles = (px: number, py: number) => {
      particles.forEach((p) => {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(t + p.phase) * 0.00014;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y < -0.08) {
            p.y = 1.08;
            p.x = Math.random();
          }
          if (p.y > 1.08) {
            p.y = -0.06;
            p.x = Math.random();
          }
          if (p.x > 1.08) p.x = -0.06;
          if (p.x < -0.08) p.x = 1.08;
        }
        const x = p.x * width + px * (10 + p.size * 1.6);
        const y = p.y * height + py * (6 + p.size * 1.1);

        ctx.save();
        ctx.translate(x, y);
        if (location === 'festival') {
          // Glowing floating paper lantern
          const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, p.size * 2.6);
          glow.addColorStop(0, `rgba(255, 224, 152, ${p.alpha * 0.7})`);
          glow.addColorStop(1, 'rgba(232, 138, 62, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = Math.min(1, p.alpha + 0.15);
          ctx.fillStyle = p.tint;
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.48, -p.size * 0.62, p.size * 0.96, p.size * 1.24, 3);
          ctx.fill();
          ctx.fillStyle = '#fff5d8';
          ctx.beginPath();
          ctx.arc(0, p.size * 0.12, p.size * 0.22, 0, Math.PI * 2);
          ctx.fill();
        } else if (location === 'courtyard' || location === 'rooftop') {
          // Autumn petal
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.tint;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Luminous dust mote / firefly / paint sparkle
          const pulse = 0.65 + 0.35 * Math.sin(t * 2 + p.phase);
          ctx.globalAlpha = p.alpha * pulse;
          ctx.fillStyle = p.tint;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.62, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
    };

    const drawVignette = () => {
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        Math.min(width, height) * 0.28,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      vig.addColorStop(0, 'rgba(13, 15, 24, 0)');
      vig.addColorStop(1, 'rgba(8, 9, 16, 0.72)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);
    };

    const render = () => {
      t += prefersReduced ? 0 : 0.016;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      drawSky();
      drawCelestialAndGlow(px, py);
      drawArchitecture(px, py);
      drawParticles(px, py);
      drawVignette();
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [location]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none"
    />
  );
}
