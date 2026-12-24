import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { STORE_IMAGES } from '../data/catalogPreview';
import { winterSound } from '../utils/ambientSound';
import { ResilientImage } from './ResilientImage';
import { SnowCanvas } from './SnowCanvas';

interface StoreEntranceSceneProps {
  onEnteredShowroom: () => void;
  onBackToWonderland: () => void;
}

type EntrancePhase = 'exterior' | 'approaching' | 'doorsOpen' | 'entering';

/**
 * Scene 1 & Scene 2: The SANTORA Exterior Storefront & Continuous 3D Camera Walk-Through.
 * Uses a locked 16:9 architectural stage so signage and 3D swinging double glass doors
 * align precisely with the doorway at every viewport size during the forward camera zoom.
 */
export function StoreEntranceScene({
  onEnteredShowroom,
  onBackToWonderland,
}: StoreEntranceSceneProps) {
  const [phase, setPhase] = useState<EntrancePhase>('exterior');
  const timersRef = useRef<number[]>([]);
  const wheelLockRef = useRef(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const startEntranceSequence = useCallback(() => {
    if (phase !== 'exterior') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    winterSound.playTransitionSwell();

    if (reduced) {
      onEnteredShowroom();
      return;
    }

    setPhase('approaching');

    // Beat 2: Doors swing open as camera glides close along the snowy pathway
    const tDoors = window.setTimeout(() => {
      setPhase('doorsOpen');
    }, 950);

    // Beat 3: Camera pushes straight through the open glass entrance into warm golden light
    const tEnter = window.setTimeout(() => {
      setPhase('entering');
    }, 1850);

    // Complete sequence cleanly into Scene 3 Showroom Interior
    const tFinish = window.setTimeout(() => {
      onEnteredShowroom();
    }, 3450);

    timersRef.current.push(tDoors, tEnter, tFinish);
  }, [onEnteredShowroom, phase]);

  // Allow natural mouse-wheel scroll or swipe up to trigger walking inside (echoing reference video)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (phase !== 'exterior' || wheelLockRef.current) return;
      if (e.deltaY > 28) {
        wheelLockRef.current = true;
        startEntranceSequence();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [phase, startEntranceSequence]);

  const isDoorsOpen = phase === 'doorsOpen' || phase === 'entering';
  const isMoving = phase !== 'exterior';

  // Camera transform values anchored precisely onto the center doorway (50% 62%)
  const cameraScale =
    phase === 'exterior'
      ? 1
      : phase === 'approaching'
        ? 1.56
        : phase === 'doorsOpen'
          ? 2.15
          : 5.6;

  const cameraBlur = phase === 'entering' ? 'blur-[2.5px]' : 'blur-0';

  return (
    <section
      aria-label="Santora boutique exterior storefront entrance"
      className="relative flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B1218]"
    >
      {/* Full-viewport 3D perspective architectural stage */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ perspective: '1200px' }}
      >
        <div
          className={`relative aspect-video min-h-full min-w-full shrink-0 transition-transform will-change-transform ${cameraBlur}`}
          style={{
            transformOrigin: '50% 61.5%',
            transform: `scale(${cameraScale}) translate3d(0, 0, 0)`,
            transitionDuration:
              phase === 'approaching'
                ? '1150ms'
                : phase === 'doorsOpen'
                  ? '980ms'
                  : phase === 'entering'
                    ? '1580ms'
                    : '700ms',
            transitionTimingFunction:
              phase === 'entering'
                ? 'cubic-bezier(0.64, 0, 0.78, 0.25)'
                : 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Exterior architectural storefront photograph */}
          <ResilientImage
            src={STORE_IMAGES.exterior.src}
            alt={STORE_IMAGES.exterior.alt}
            fallbackTitle="SANTORA Boutique"
            fallbackTone="dark"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />

          {/* Mounted architectural signage inside the blank dark bronze fascia */}
          <div
            aria-hidden="true"
            className="absolute left-[18%] right-[18%] top-[19%] flex h-[10%] flex-col items-center justify-center text-center"
          >
            <div className="font-serif text-[clamp(1.2rem,3.6vw,3.9rem)] font-medium leading-none tracking-[0.34em] text-[#FFF8EB] drop-shadow-[0_0_24px_rgba(213,180,106,0.85)]">
              SANTORA
            </div>
            <div className="mt-[0.45%] text-[clamp(0.45rem,0.75vw,0.85rem)] font-light tracking-[0.42em] text-[#D5B46A] uppercase drop-shadow-[0_0_12px_rgba(213,180,106,0.55)]">
              The Christmas Market
            </div>
          </div>

          {/* Real doorway interior portal revealed behind the opening 3D glass doors */}
          <div
            aria-hidden="true"
            className="absolute left-[43.25%] top-[44.8%] h-[33.2%] w-[13.5%] overflow-hidden bg-[#1D140D]"
            style={{ perspective: '680px' }}
          >
            {/* Warm golden interior showroom peeking through the glass entrance */}
            <img
              src={STORE_IMAGES.interior.src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover object-center transition-[transform,filter,opacity] duration-[1500ms] ease-out ${
                isDoorsOpen
                  ? 'scale-105 brightness-115 opacity-100'
                  : 'scale-100 brightness-90 opacity-75'
              }`}
            />

            {/* Soft golden welcoming light bloom inside open doorway */}
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
                isDoorsOpen ? 'opacity-100' : 'opacity-25'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 50% 60%, rgba(255, 224, 150, 0.34) 0%, rgba(213, 180, 106, 0.14) 55%, rgba(24, 14, 6, 0.25) 100%)',
              }}
            />

            {/* Left 3D Glass Entrance Door */}
            <div
              className="glass-door-sheen absolute inset-y-0 left-0 w-1/2 origin-left border border-[#1E1A16]/90 transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: isDoorsOpen ? 'rotateY(80deg)' : 'rotateY(0deg)',
                boxShadow: isDoorsOpen
                  ? 'inset -4px 0 18px rgba(213,180,106,0.28)'
                  : 'inset 0 0 12px rgba(255,248,235,0.1)',
              }}
            >
              {/* Architectural mullions */}
              <div className="absolute inset-x-0 top-1/3 h-px bg-[#1E1A16]/85" />
              <div className="absolute inset-x-0 top-2/3 h-px bg-[#1E1A16]/85" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#1E1A16]/70" />
              {/* Warm brass push handle */}
              <div className="absolute right-[10%] top-[52%] h-[16%] w-[4%] min-w-[2px] rounded-full bg-gradient-to-b from-[#EBD08A] via-[#D5B46A] to-[#8C6D32]" />
            </div>

            {/* Right 3D Glass Entrance Door */}
            <div
              className="glass-door-sheen absolute inset-y-0 right-0 w-1/2 origin-right border border-[#1E1A16]/90 transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: isDoorsOpen ? 'rotateY(-80deg)' : 'rotateY(0deg)',
                boxShadow: isDoorsOpen
                  ? 'inset 4px 0 18px rgba(213,180,106,0.28)'
                  : 'inset 0 0 12px rgba(255,248,235,0.1)',
              }}
            >
              {/* Architectural mullions */}
              <div className="absolute inset-x-0 top-1/3 h-px bg-[#1E1A16]/85" />
              <div className="absolute inset-x-0 top-2/3 h-px bg-[#1E1A16]/85" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#1E1A16]/70" />
              {/* Warm brass push handle */}
              <div className="absolute left-[10%] top-[52%] h-[16%] w-[4%] min-w-[2px] rounded-full bg-gradient-to-b from-[#EBD08A] via-[#D5B46A] to-[#8C6D32]" />
            </div>
          </div>
        </div>
      </div>

      {/* Cool winter twilight vignette fading to warm amber interior light during entry */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-[1300ms] ${
          phase === 'entering' ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(11,18,24,0.62) 0%, rgba(11,18,24,0.08) 38%, rgba(11,18,24,0.06) 72%, rgba(11,18,24,0.78) 100%)',
        }}
      />

      {/* Falling snow outside — gradually fades away as visitor crosses inside the boutique */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-1000 ${
          phase === 'entering' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <SnowCanvas intensify={phase === 'approaching'} density="hero" className="h-full w-full" />
      </div>

      {/* Seamless golden interior Showroom cross-reveal layer at climax of walk-through */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 transition-[opacity,transform] duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          phase === 'entering'
            ? 'scale-100 opacity-100'
            : 'scale-92 opacity-0'
        }`}
      >
        <img
          src={STORE_IMAGES.interior.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(255, 228, 168, 0.24) 0%, rgba(24, 15, 10, 0.42) 100%)',
          }}
        />
      </div>

      {/* Warm golden threshold flash as visitor crosses doorway */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 bg-[#D5B46A] transition-opacity duration-700 ${
          phase === 'entering' ? 'opacity-14' : 'opacity-0'
        }`}
      />

      {/* Top safe spacer for fixed navbar + subtle scene header */}
      <div className="relative z-30 flex items-start justify-between px-6 pt-24 md:px-12">
        <button
          type="button"
          onClick={onBackToWonderland}
          className={`inline-flex items-center gap-2 rounded-full border border-[#FFF8EB]/22 bg-[#0F1419]/42 px-4 py-2 text-[12px] tracking-[0.08em] text-[#FFF8EB]/88 backdrop-blur-sm transition-[opacity,border-color,color] duration-300 hover:border-[#D5B46A] hover:text-[#D5B46A] whitespace-nowrap ${
            isMoving ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Wonderland</span>
        </button>

        <button
          type="button"
          onClick={onEnteredShowroom}
          className={`rounded-full border border-[#FFF8EB]/20 bg-[#0F1419]/35 px-4 py-2 text-[12px] tracking-[0.08em] text-[#FFF8EB]/72 backdrop-blur-sm transition-[opacity,border-color,color] duration-300 hover:border-[#FFF8EB]/50 hover:text-[#FFF8EB] whitespace-nowrap ${
            phase === 'entering' ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          Skip Inside
        </button>
      </div>

      {/* Bottom architectural action dock */}
      <div
        className={`relative z-30 mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-6 px-6 pb-8 transition-[opacity,transform] duration-500 sm:flex-row md:px-12 md:pb-10 ${
          isMoving ? 'pointer-events-none translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="text-center sm:text-left">
          <p className="font-serif text-sm italic tracking-[0.16em] text-[#D5B46A]">
            The Flagship Boutique
          </p>
          <p className="mt-1 font-serif text-2xl font-light text-[#FFF8EB] sm:text-3xl">
            Step through the glowing doors
          </p>
        </div>

        <button
          type="button"
          onClick={startEntranceSequence}
          className="cta-gold-sweep group relative inline-flex min-h-[54px] items-center gap-3 overflow-hidden rounded-full border border-[#D5B46A] bg-[#FFF8EB] px-8 py-3.5 text-[12px] font-medium tracking-[0.16em] text-[#0F1419] uppercase shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#D5B46A] hover:shadow-[0_0_40px_rgba(213,180,106,0.5)] whitespace-nowrap"
        >
          <span>Enter the Boutique</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <div className="hidden items-center gap-2 text-[12px] tracking-[0.12em] text-[#FFF8EB]/68 uppercase lg:flex">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#D5B46A]" aria-hidden="true" />
          <span>Scroll to step inside</span>
        </div>
      </div>

      {/* Subtle atmospheric phase caption during camera walk-through */}
      <div
        aria-live="polite"
        className={`pointer-events-none absolute bottom-10 left-1/2 z-30 -translate-x-1/2 text-center transition-opacity duration-500 ${
          isMoving && phase !== 'entering' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-serif text-xl italic tracking-[0.12em] text-[#FFF8EB] drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-2xl">
          {phase === 'approaching'
            ? 'Approaching Santora...'
            : 'Welcome inside the Christmas Market'}
        </p>
      </div>
    </section>
  );
}
