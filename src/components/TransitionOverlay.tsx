import { SnowCanvas } from './SnowCanvas';

interface TransitionOverlayProps {
  active: boolean;
}

/**
 * Full-viewport cinematic snow-sweep and interlocking-ring transition
 * triggered when clicking "Enter the Christmas Market".
 */
export function TransitionOverlay({ active }: TransitionOverlayProps) {
  if (!active) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Entering the Christmas Market"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Sweeping frost-and-twilight atmospheric curtain */}
      <div className="animate-snow-sweep absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#182632_0%,_#0F1419_62%,_#0B0F13_100%)]">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(213, 180, 106, 0.16) 0%, transparent 56%)',
          }}
        />
        <SnowCanvas intensify density="hero" className="h-full w-full" />
      </div>

      {/* Converging interlocking hairline emblem echoing seasonal craft pillars */}
      <div className="animate-ring-emblem relative z-10 flex flex-col items-center justify-center">
        <div className="relative h-56 w-56 sm:h-72 sm:w-72">
          <div className="absolute left-1/2 top-0 h-36 w-36 -translate-x-1/2 rounded-full border border-[#FFF8EB]/35 sm:h-48 sm:w-48" />
          <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full border border-[#D5B46A]/45 sm:h-48 sm:w-48" />
          <div className="absolute bottom-0 right-0 h-36 w-36 rounded-full border border-[#FFF8EB]/30 sm:h-48 sm:w-48" />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-serif text-2xl font-light tracking-[0.28em] text-[#FFF8EB] sm:text-3xl">
              SANTORA
            </span>
            <span className="mt-2 font-serif text-sm italic tracking-[0.14em] text-[#D5B46A]">
              Entering the Market
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
