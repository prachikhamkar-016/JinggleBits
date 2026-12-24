import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';
import { SnowCanvas } from './SnowCanvas';

interface CinematicHeroProps {
  onEnterMarket: () => void;
  onExploreMagic: () => void;
  isTransitioning: boolean;
}

export function CinematicHero({
  onEnterMarket,
  onExploreMagic,
  isTransitioning,
}: CinematicHeroProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: -nx, y: -ny });
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  return (
    <section
      id="wonderland"
      aria-label="Santora winter wonderland entrance"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0F1419]"
    >
      {/* Full-bleed atmospheric winter background with subtle parallax & zoom on enter */}
      <div
        className={`absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isTransitioning ? 'scale-110 blur-[2px]' : 'scale-100 blur-0'
        }`}
      >
        <div
          className="h-full w-full transition-transform duration-700 ease-out will-change-transform"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
                }
          }
        >
          <div className="h-full w-full animate-hero-reveal">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="SANTORA Winter Wonderland"
              fallbackTone="dark"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center animate-ken-burns"
            />
          </div>
        </div>
      </div>

      {/* Measured cinematic twilight scrims for crisp legibility while preserving warm lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C1218]/68 via-[#0C1218]/28 to-[#0F1419]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(12, 18, 24, 0.56) 0%, rgba(12, 18, 24, 0.22) 60%, rgba(12, 18, 24, 0.48) 100%)',
        }}
      />
      {/* Warm subtle amber lantern bloom echoing the glowing chalets */}
      <div
        aria-hidden="true"
        className="animate-warm-glow pointer-events-none absolute bottom-[12%] left-1/2 h-[38vh] w-[72vw] -translate-x-1/2 rounded-full opacity-55 blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(213, 180, 106, 0.24) 0%, rgba(213, 180, 106, 0) 70%)',
        }}
      />

      {/* Foreground gentle falling snow canvas */}
      <SnowCanvas
        intensify={isTransitioning}
        density="hero"
        className="absolute inset-0 z-10 h-full w-full"
      />

      {/* Spacer for fixed top navbar */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Centered editorial hero content */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-10 text-center transition-[opacity,transform] duration-700 ease-out md:px-10 ${
          isTransitioning ? 'translate-y-[-14px] opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <p
          className="animate-fade-up mb-5 font-serif text-[15px] italic tracking-[0.2em] text-[#D5B46A] sm:text-base"
          style={{ animationDelay: '0.18s' }}
        >
          The Magic of the Season
        </p>

        <h1
          className="animate-fade-up max-w-3xl font-serif text-[clamp(2.75rem,6.4vw,5.4rem)] font-light leading-[1.03] tracking-[-0.015em] text-[#FFF8EB] [text-wrap:balance] drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)]"
          style={{ animationDelay: '0.32s' }}
        >
          Step Into a Winter Wonderland
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-xl text-[15px] font-light leading-[1.7] tracking-[0.01em] text-[#FFF8EB]/88 sm:text-[16px]"
          style={{ animationDelay: '0.48s' }}
        >
          Where every little detail carries the magic of Christmas. Discover a world
          filled with beautiful decorations, thoughtful gifts and festive wonders.
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          className="animate-fade-up mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5"
          style={{ animationDelay: '0.64s' }}
        >
          <button
            type="button"
            onClick={onEnterMarket}
            disabled={isTransitioning}
            className="cta-gold-sweep group relative inline-flex min-h-[52px] w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D5B46A]/80 bg-[#FFF8EB] px-8 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#0F1419] uppercase shadow-[0_10px_34px_rgba(0,0,0,0.34)] transition-[transform,box-shadow,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#D5B46A] hover:bg-[#D5B46A] hover:shadow-[0_0_38px_rgba(213,180,106,0.48),0_14px_40px_rgba(0,0,0,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1419] disabled:opacity-70 whitespace-nowrap sm:w-auto"
          >
            <span>Enter the Christmas Market</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onExploreMagic}
            disabled={isTransitioning}
            className="group inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-[#FFF8EB]/38 bg-[#0F1419]/24 px-7 py-3.5 text-[12px] font-normal tracking-[0.14em] text-[#FFF8EB] uppercase backdrop-blur-sm transition-[background-color,border-color,color] duration-300 hover:border-[#D5B46A] hover:bg-[#FFF8EB]/10 hover:text-[#D5B46A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A] whitespace-nowrap sm:w-auto"
          >
            Explore the Magic
          </button>
        </div>
      </div>

      {/* Subtle animated downward scroll indicator */}
      <div
        className={`relative z-20 flex flex-col items-center pb-7 transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={onExploreMagic}
          aria-label="Scroll down to discover the winter market"
          className="group flex flex-col items-center gap-2.5 text-[#FFF8EB]/72 transition-colors duration-200 hover:text-[#D5B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5B46A]"
        >
          <span className="text-[11px] font-light tracking-[0.2em] uppercase">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-[#FFF8EB]/20">
            <span className="animate-scroll-line absolute inset-0 bg-[#D5B46A]" />
          </span>
        </button>
      </div>
    </section>
  );
}
