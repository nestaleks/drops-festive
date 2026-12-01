import { useEffect, useRef } from 'react';
import { SnowIntensity } from '../types';

interface WinterCanvasProps {
  intensity: SnowIntensity;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  cyanTint: boolean;
}

export function WinterCanvas({ intensity }: WinterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (intensity === 'off') return;
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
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

    const count = intensity === 'blizzard' ? 115 : 52;
    const speedFactor = intensity === 'blizzard' ? 1.85 : 0.85;

    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.7,
      speedY: (Math.random() * 0.85 + 0.35) * speedFactor,
      driftX: (Math.random() * 0.55 - 0.15) * speedFactor,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.15,
      cyanTint: Math.random() > 0.72,
    }));

    let tick = 0;

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.driftX + Math.sin(tick + f.phase) * (intensity === 'blizzard' ? 0.65 : 0.25);

        if (f.y > height + 10) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) {
          f.x = -8;
        } else if (f.x < -10) {
          f.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.cyanTint
          ? `rgba(125, 227, 255, ${f.alpha})`
          : `rgba(232, 242, 255, ${f.alpha})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  if (intensity === 'off') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-85"
    />
  );
}
