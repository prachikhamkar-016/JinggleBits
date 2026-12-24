import { ArrowUpRight } from 'lucide-react';
import { STORY_IMAGE } from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface StoryAndFooterProps {
  onNavigateHome: () => void;
  onNavigateDiscover: () => void;
  onEnterMarket: () => void;
}

export function StoryAndFooter({
  onNavigateHome,
  onNavigateDiscover,
  onEnterMarket,
}: StoryAndFooterProps) {
  return (
    <>
      {/* Editorial winter story split */}
      <section
        id="story"
        aria-labelledby="story-heading"
        className="grid grid-cols-1 bg-[#181C20] text-[#FFF8EB] lg:grid-cols-2"
      >
        <div className="relative min-h-[360px] overflow-hidden sm:min-h-[460px] lg:min-h-[620px]">
          <ResilientImage
            src={STORY_IMAGE.src}
            alt={STORY_IMAGE.alt}
            fallbackTitle="Our Winter Story"
            fallbackTone="dark"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1419]/42 via-transparent to-transparent"
          />
        </div>

        <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-16 xl:p-24">
          <p className="font-serif text-base italic tracking-[0.16em] text-[#D5B46A]">
            Our Story
          </p>

          <div className="my-12 max-w-lg lg:my-0">
            <h2
              id="story-heading"
              className="font-serif text-[clamp(2.1rem,4vw,3.45rem)] font-light leading-[1.09] tracking-[-0.015em] text-[#FFF8EB] [text-wrap:balance]"
            >
              A digital sanctuary inspired by winter evenings worth remembering
            </h2>
            <p className="mt-6 text-[15px] font-light leading-[1.78] text-[#FFF8EB]/74">
              Conceived for TECH XMAS 2026 under Santa&apos;s Catalogue, Santora replaces
              hurried holiday scrolling with the calm wonder of a snow-dusted town square—
              where warm lantern light meets enduring craftsmanship.
            </p>
            <p className="mt-4 text-[15px] font-light leading-[1.78] text-[#FFF8EB]/74">
              Every ornament, evergreen branch, and wrapped parcel is staged to honor the
              feeling of gifting slowly and thoughtfully.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#FFF8EB]/12 pt-6 text-[12px] tracking-[0.1em] text-[#FFF8EB]/60">
            <span>PS 01 · Santa&apos;s Catalogue</span>
            <span>TECH XMAS 2026</span>
          </div>
        </div>
      </section>

      {/* Dramatic charcoal closing band with marquee typography echoed from reference video */}
      <footer className="overflow-hidden bg-[#0F1419] text-[#FFF8EB]">
        <div className="border-y border-[#FFF8EB]/10 py-10 sm:py-14" aria-hidden="true">
          <div className="animate-marquee flex w-max items-baseline gap-12 whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="font-serif text-[clamp(3.2rem,8.5vw,7.4rem)] font-light leading-none tracking-[-0.02em] text-[#FFF8EB]/92"
              >
                Where Christmas Dreams Come to Life
                <span className="mx-10 text-[#D5B46A]">·</span>
                SANTORA
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-12 md:py-20">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="font-serif text-2xl font-light italic text-[#FFF8EB]/90 sm:text-3xl">
                &ldquo;Every little detail carries the warmth of December.&rdquo;
              </p>
              <button
                type="button"
                onClick={onEnterMarket}
                className="mt-7 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#FFF8EB]/28 px-6 py-2.5 text-[12px] tracking-[0.12em] text-[#FFF8EB] uppercase transition-colors duration-200 hover:border-[#D5B46A] hover:text-[#D5B46A] whitespace-nowrap"
              >
                <span>Enter the Market</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-[13px] text-[#FFF8EB]/72 md:col-span-3">
              <button
                type="button"
                onClick={onNavigateHome}
                className="w-fit transition-colors hover:text-[#D5B46A]"
              >
                Winter Wonderland
              </button>
              <button
                type="button"
                onClick={onNavigateDiscover}
                className="w-fit transition-colors hover:text-[#D5B46A]"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={onEnterMarket}
                className="w-fit transition-colors hover:text-[#D5B46A]"
              >
                Christmas Market
              </button>
            </div>

            <div className="flex flex-col gap-2 text-[13px] text-[#FFF8EB]/58 md:col-span-3 md:text-right">
              <span className="font-serif text-lg tracking-[0.22em] text-[#FFF8EB]">
                SANTORA
              </span>
              <span>Santa&apos;s Catalogue · Stage 1</span>
              <span>Winter 2026 Edition</span>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#FFF8EB]/10 pt-6 text-[12px] text-[#FFF8EB]/48 sm:flex-row">
            <span>© 2026 Santora. All rights reserved.</span>
            <span>Where Christmas Dreams Come to Life.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
