import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { APPROACH_PILLARS } from '../data/catalogPreview';

interface ApproachSectionProps {
  onEnterMarket: () => void;
}

export function ApproachSection({ onEnterMarket }: ApproachSectionProps) {
  const [activeId, setActiveId] = useState<'trees' | 'lighting' | 'gifting'>('lighting');
  const activePillar =
    APPROACH_PILLARS.find((p) => p.id === activeId) ?? APPROACH_PILLARS[1];

  return (
    <section
      id="discover"
      aria-labelledby="discover-heading"
      className="relative overflow-hidden bg-[#0F1419] py-24 text-[#FFF8EB] md:py-32"
    >
      {/* Subtle ambient background hairline arc echoed from editorial winter rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#FFF8EB]/6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -left-32 h-[480px] w-[480px] rounded-full border border-[#D5B46A]/8"
      />

      <div className="relative mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Editorial intro header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-serif text-base italic tracking-[0.16em] text-[#D5B46A]">
              A quieter winter ritual
            </p>
            <h2
              id="discover-heading"
              className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#FFF8EB] [text-wrap:balance]"
            >
              Crafted moments that stay luminous when the nights grow long
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-md text-[15px] font-light leading-[1.7] text-[#FFF8EB]/74">
              Santora brings together the quiet poise of a Nordic winter square and the
              warmth of a traditional Christmas market—every tree, ribbon, and lantern
              curated to feel timeless in your home.
            </p>
          </div>
        </div>

        {/* Interlocking three-ring composition inspired by the reference editorial video */}
        <div className="mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-7">
            <div className="relative h-[320px] w-full max-w-[520px] sm:h-[400px]">
              {/* Top circle: Winter Greenery */}
              <button
                type="button"
                onClick={() => setActiveId('trees')}
                onMouseEnter={() => setActiveId('trees')}
                aria-pressed={activeId === 'trees'}
                className={`absolute left-1/2 top-0 flex h-[196px] w-[196px] -translate-x-1/2 items-start justify-center rounded-full border pt-9 text-center transition-[border-color,background-color,transform] duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5B46A] sm:h-[246px] sm:w-[246px] sm:pt-12 ${
                  activeId === 'trees'
                    ? 'z-20 scale-[1.03] border-[#D5B46A] bg-[#164B35]/28'
                    : 'z-10 border-[#FFF8EB]/22 bg-transparent hover:border-[#FFF8EB]/48'
                }`}
              >
                <span className="font-serif text-lg italic tracking-[0.04em] text-[#FFF8EB] sm:text-xl">
                  Winter Greenery
                </span>
              </button>

              {/* Bottom-left circle: Warm Illumination */}
              <button
                type="button"
                onClick={() => setActiveId('lighting')}
                onMouseEnter={() => setActiveId('lighting')}
                aria-pressed={activeId === 'lighting'}
                className={`absolute bottom-0 left-[4%] flex h-[196px] w-[196px] items-end justify-center rounded-full border pb-9 text-center transition-[border-color,background-color,transform] duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5B46A] sm:left-[6%] sm:h-[246px] sm:w-[246px] sm:pb-12 ${
                  activeId === 'lighting'
                    ? 'z-20 scale-[1.03] border-[#D5B46A] bg-[#D5B46A]/14'
                    : 'z-10 border-[#FFF8EB]/22 bg-transparent hover:border-[#FFF8EB]/48'
                }`}
              >
                <span className="font-serif text-lg italic tracking-[0.04em] text-[#FFF8EB] sm:text-xl">
                  Warm Lights
                </span>
              </button>

              {/* Bottom-right circle: Thoughtful Gifting */}
              <button
                type="button"
                onClick={() => setActiveId('gifting')}
                onMouseEnter={() => setActiveId('gifting')}
                aria-pressed={activeId === 'gifting'}
                className={`absolute bottom-0 right-[4%] flex h-[196px] w-[196px] items-end justify-center rounded-full border pb-9 text-center transition-[border-color,background-color,transform] duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5B46A] sm:right-[6%] sm:h-[246px] sm:w-[246px] sm:pb-12 ${
                  activeId === 'gifting'
                    ? 'z-20 scale-[1.03] border-[#D5B46A] bg-[#8F1D2C]/22'
                    : 'z-10 border-[#FFF8EB]/22 bg-transparent hover:border-[#FFF8EB]/48'
                }`}
              >
                <span className="font-serif text-lg italic tracking-[0.04em] text-[#FFF8EB] sm:text-xl">
                  Gifting
                </span>
              </button>

              {/* Center emblem mark */}
              <div className="pointer-events-none absolute left-1/2 top-[54%] z-30 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="font-serif text-sm tracking-[0.3em] text-[#D5B46A]">
                  SANTORA
                </span>
              </div>
            </div>
          </div>

          {/* Interactive editorial detail column */}
          <div className="lg:col-span-5">
            <div className="border-t border-[#FFF8EB]/15 pt-8">
              <div className="flex items-center gap-3 text-[12px] tracking-[0.14em] text-[#D5B46A] tabular-nums">
                <span>{activePillar.subtitle}</span>
                <span aria-hidden="true" className="text-[#FFF8EB]/30">
                  ·
                </span>
                <span className="text-[#FFF8EB]/65">The Santora Philosophy</span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-light tracking-[-0.01em] text-[#FFF8EB] sm:text-4xl">
                {activePillar.title}
              </h3>

              <p className="mt-4 max-w-md text-[15px] font-light leading-[1.75] text-[#FFF8EB]/78">
                {activePillar.description}
              </p>

              {/* Minimal pillar selector links */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#FFF8EB]/12 pt-6">
                {APPROACH_PILLARS.map((pillar) => {
                  const selected = pillar.id === activeId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      className={`border-b pb-1 text-[13px] transition-colors duration-200 whitespace-nowrap ${
                        selected
                          ? 'border-[#D5B46A] text-[#FFF8EB]'
                          : 'border-transparent text-[#FFF8EB]/52 hover:text-[#FFF8EB]/85'
                      }`}
                    >
                      {pillar.subtitle} · {pillar.title}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onEnterMarket}
                className="group mt-10 inline-flex items-center gap-3 text-[12px] font-normal tracking-[0.14em] text-[#D5B46A] uppercase transition-colors duration-200 hover:text-[#FFF8EB]"
              >
                <span>Step into the Market</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
