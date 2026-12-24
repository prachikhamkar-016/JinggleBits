import { useEffect, useRef } from 'react';

interface SnowCanvasProps {
  /** Momentarily accelerates snowfall into a soft luminous flurry during transitions */
  intensify?: boolean;
  /** Subtle ambient snow layer when inside the hero vs lighter overlay across page */
  density?: 'hero' | 'subtle';
  className?: string;
}

interface SnowflakeParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayPhase: number;
  swaySpeed: number;
  blur: boolean;
}

export function SnowCanvas({
  intensify = false,
  density = 'hero',
  className = '',
}: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensifyRef = useRef(intensify);

  useEffect(() => {
    intensifyRef.current = intensify;
  }, [intensify]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerOffsetX = 0;
    let currentDrift = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 768;
    const baseCount =
      density === 'hero' ? (isMobile ? 42 : 92) : isMobile ? 22 : 44;

    const flakes: SnowflakeParticle[] = Array.from({ length: baseCount }, (_, idx) => {
      const depth = Math.random();
      const isForeground = idx % 7 === 0 && depth > 0.65;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isForeground ? 2.4 + Math.random() * 2.2 : 0.7 + depth * 1.6,
        speedY: isForeground ? 0.55 + Math.random() * 0.45 : 0.22 + depth * 0.52,
        speedX: -0.18 + Math.random() * 0.36,
        opacity: isForeground ? 0.22 + Math.random() * 0.25 : 0.28 + depth * 0.48,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.014,
        blur: isForeground,
      };
    });

    const handlePointerMove = (e: PointerEvent) => {
      const norm = (e.clientX / window.innerWidth) * 2 - 1;
      pointerOffsetX = norm * 0.45;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const speedBoost = intensifyRef.current ? 4.8 : 1;
      const windBoost = intensifyRef.current ? 2.6 : 0;

      currentDrift += (pointerOffsetX - currentDrift) * 0.025;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.swayPhase += f.swaySpeed * (intensifyRef.current ? 2 : 1);
        f.y += f.speedY * speedBoost;
        f.x += f.speedX + Math.sin(f.swayPhase) * 0.32 + currentDrift + windBoost;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = width + 10;
        }

        const alpha = intensifyRef.current ? Math.min(f.opacity * 1.45, 0.92) : f.opacity;
        ctx.beginPath();
        if (f.blur) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.9);
          grad.addColorStop(0, `rgba(255, 248, 235, ${alpha})`);
          grad.addColorStop(1, 'rgba(255, 248, 235, 0)');
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.radius * 1.9, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(255, 248, 235, ${alpha})`;
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
