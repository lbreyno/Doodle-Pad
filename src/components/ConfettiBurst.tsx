import React, {useEffect, useRef} from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  origin?: {x: number; y: number};
  intensity?: 'small' | 'big';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  shape: 'circle' | 'rect' | 'star';
  alpha: number;
}

const COLORS = ['#F04E4E', '#FF8A34', '#FFCC2E', '#2BB673', '#28C2D1', '#3B82F6', '#F45BA0'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  triggerKey,
  origin,
  intensity = 'big',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    const ox = origin ? origin.x : w * 0.5;
    const oy = origin ? origin.y : h * 0.42;
    const count = intensity === 'big' ? 90 : 28;
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = intensity === 'big' ? 5 + Math.random() * 14 : 3 + Math.random() * 8;
      particles.push({
        x: ox,
        y: oy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (intensity === 'big' ? 5.5 : 3),
        size: 6 + Math.random() * 8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        shape: i % 3 === 0 ? 'star' : i % 2 === 0 ? 'rect' : 'circle',
        alpha: 1,
      });
    }

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.vx *= 0.98;
        p.rotation += p.vr;
        p.alpha -= intensity === 'big' ? 0.011 : 0.025;
        if (p.alpha <= 0) continue;
        alive = true;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.32, p.size, p.size * 0.64);
        } else {
          ctx.beginPath();
          for (let s = 0; s < 5; s++) {
            const a1 = (s * 2 * Math.PI) / 5 - Math.PI / 2;
            const a2 = a1 + Math.PI / 5;
            ctx.lineTo(Math.cos(a1) * p.size * 0.65, Math.sin(a1) * p.size * 0.65);
            ctx.lineTo(Math.cos(a2) * p.size * 0.3, Math.sin(a2) * p.size * 0.3);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerKey, origin, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden="true"
    />
  );
};
