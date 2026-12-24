import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Lightbulb,
  RotateCcw,
  ShoppingBag,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { formatCartPrice } from '../data/catalogPreview';
import {
  LIGHTING_THEMES,
  ORNAMENT_COLORS,
  TREE_BASES,
  TREE_DECORATIONS,
  TREE_SIZES,
  TREE_TOPPERS,
  calculateTreePrice,
  getLightingTheme,
  type BaseId,
  type DecorationId,
  type LightingId,
  type OrnamentColorId,
  type TopperId,
  type TreeConfiguration,
  type TreeSizeId,
} from '../data/treeCustomizerData';
import { TreePreviewCanvas } from './TreePreviewCanvas';

interface TreeCustomizerSceneProps {
  config: TreeConfiguration;
  onUpdateConfig: (next: TreeConfiguration) => void;
  onSurpriseMe: () => void;
  onResetDesign: () => void;
  onAddCustomTreeToBag: (config: TreeConfiguration, totalPrice: number) => void;
  onBackToCatalogue: () => void;
}

export function TreeCustomizerScene({
  config,
  onUpdateConfig,
  onSurpriseMe,
  onResetDesign,
  onAddCustomTreeToBag,
  onBackToCatalogue,
}: TreeCustomizerSceneProps) {
  const [addedToast, setAddedToast] = useState(false);

  const pricing = calculateTreePrice(config);
  const lightTheme = getLightingTheme(config.lighting);

  const toggleDecoration = (id: DecorationId) => {
    const exists = config.decorations.includes(id);
    const nextDecorations = exists
      ? config.decorations.filter((item) => item !== id)
      : [...config.decorations, id];
    onUpdateConfig({ ...config, decorations: nextDecorations });
  };

  const handleAdd = () => {
    onAddCustomTreeToBag(config, pricing.total);
    setAddedToast(true);
    window.setTimeout(() => setAddedToast(false), 2600);
  };

  return (
    <section
      id="tree-customizer"
      aria-labelledby="customizer-heading"
      className="min-h-screen pb-28 pt-22 text-[#F7F0E5] transition-colors duration-700 md:pb-16 md:pt-24"
      style={{ backgroundColor: lightTheme.background }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10">
        {/* Top studio heading & quick controls */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#F7F0E5]/12 pb-5 md:mb-8 md:flex-row md:items-end">
          <div>
            <button
              type="button"
              onClick={onBackToCatalogue}
              className="mb-3 inline-flex items-center gap-2 text-[11.5px] font-medium tracking-[0.14em] uppercase transition-colors hover:text-[#F7F0E5]"
              style={{ color: lightTheme.accent }}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Catalogue</span>
            </button>

            <h1
              id="customizer-heading"
              className="font-serif text-[clamp(2rem,4vw,3.35rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#F7F0E5]"
            >
              Design Your Own Christmas Tree
            </h1>
            <p className="mt-1.5 text-[14.5px] font-light text-[#F7F0E5]/76">
              Your Tree. Your Colours. Your Christmas Magic.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onSurpriseMe}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[11.5px] font-medium tracking-[0.1em] uppercase transition-colors hover:bg-[#F7F0E5]/10"
              style={{
                borderColor: lightTheme.accent,
                color: lightTheme.highlight,
              }}
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Surprise Me</span>
            </button>

            <button
              type="button"
              onClick={onResetDesign}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F7F0E5]/24 px-4 text-[11.5px] font-medium tracking-[0.1em] text-[#F7F0E5]/82 uppercase transition-colors hover:border-[#F7F0E5]/55 hover:text-[#F7F0E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Design</span>
            </button>
          </div>
        </div>

        {/* Two-column layout: Sticky Live Preview (left) + Control Panel (right) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* LEFT: Large Live Tree Preview */}
          <div className="lg:sticky lg:top-[100px] lg:col-span-6 xl:col-span-7">
            <TreePreviewCanvas config={config} />
          </div>

          {/* RIGHT: Organized Customization Panel */}
          <div
            className="space-y-6 rounded-2xl border border-[#F7F0E5]/12 p-5 shadow-2xl transition-[background-color,border-color] duration-700 sm:p-7 lg:col-span-6 xl:col-span-5"
            style={{
              backgroundColor: lightTheme.surface,
              borderColor: config.lightsOn ? lightTheme.glow : 'rgba(247,240,229,0.12)',
            }}
          >
            {/* 6. Dynamic Lighting Studio highlighted cleanly at top OR bottom — put right after Ornament/Tree OR prominently accessible; let's follow exact 1-6 order cleanly! */}

            {/* SECTION 1: TREE SIZE */}
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="font-serif text-[21px] font-normal text-[#F7F0E5]">
                  1. Tree Size
                </h2>
                <span className="text-[11px] text-[#F7F0E5]/60">
                  From {formatCartPrice(TREE_SIZES[0].price, 'INR')}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {TREE_SIZES.map((size) => {
                  const selected = config.size === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({ ...config, size: size.id as TreeSizeId })
                      }
                      aria-pressed={selected}
                      className="rounded-xl border px-3 py-3 text-center transition-all duration-200"
                      style={{
                        borderColor: selected
                          ? lightTheme.accent
                          : 'rgba(247, 240, 229, 0.16)',
                        backgroundColor: selected
                          ? lightTheme.glow
                          : 'rgba(10, 14, 12, 0.25)',
                        boxShadow: selected ? `0 0 18px ${lightTheme.glow}` : 'none',
                      }}
                    >
                      <span className="block text-[13px] font-medium text-[#F7F0E5]">
                        {size.label}
                      </span>
                      <span className="block text-[11px] text-[#F7F0E5]/68">
                        {size.heightLabel}
                      </span>
                      <span
                        className="mt-1 block font-serif text-[15px] font-semibold tabular-nums"
                        style={{ color: lightTheme.highlight }}
                      >
                        {formatCartPrice(size.price, 'INR')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-[#F7F0E5]/10" />

            {/* SECTION 2: ORNAMENT COLOURS */}
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <h2 className="font-serif text-[21px] font-normal text-[#F7F0E5]">
                  2. Ornament Colours
                </h2>
                <span className="text-[11.5px] text-[#F7F0E5]/70">
                  {ORNAMENT_COLORS.find((c) => c.id === config.ornamentColor)?.label}
                </span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1.5 sm:grid sm:grid-cols-3 sm:overflow-visible">
                {ORNAMENT_COLORS.map((color) => {
                  const selected = config.ornamentColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          ornamentColor: color.id as OrnamentColorId,
                        })
                      }
                      aria-pressed={selected}
                      className="flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 sm:shrink"
                      style={{
                        borderColor: selected
                          ? lightTheme.accent
                          : 'rgba(247, 240, 229, 0.16)',
                        backgroundColor: selected
                          ? lightTheme.glow
                          : 'rgba(10, 14, 12, 0.25)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 rounded-full border border-white/35 shadow-inner"
                        style={{ background: color.swatch }}
                      />
                      <span className="text-[11.5px] leading-tight text-[#F7F0E5] whitespace-nowrap sm:whitespace-normal">
                        {color.label.replace(' Colours', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-[#F7F0E5]/10" />

            {/* SECTION 3: DECORATIONS */}
            <div>
              <h2 className="mb-3 font-serif text-[21px] font-normal text-[#F7F0E5]">
                3. Decorations
              </h2>
              <div className="space-y-2">
                {TREE_DECORATIONS.map((dec) => {
                  const selected = config.decorations.includes(dec.id);
                  return (
                    <button
                      key={dec.id}
                      type="button"
                      onClick={() => toggleDecoration(dec.id)}
                      aria-pressed={selected}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-all duration-200"
                      style={{
                        borderColor: selected
                          ? lightTheme.accent
                          : 'rgba(247, 240, 229, 0.14)',
                        backgroundColor: selected
                          ? lightTheme.glow
                          : 'rgba(10, 14, 12, 0.22)',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
                          style={{
                            borderColor: selected
                              ? lightTheme.accent
                              : 'rgba(247, 240, 229, 0.35)',
                            backgroundColor: selected
                              ? lightTheme.accent
                              : 'transparent',
                            color: lightTheme.onAccent,
                          }}
                        >
                          {selected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <div>
                          <span className="block text-[13px] font-medium text-[#F7F0E5]">
                            {dec.label}
                          </span>
                          <span className="block text-[11px] text-[#F7F0E5]/58">
                            {dec.description}
                          </span>
                        </div>
                      </div>
                      <span
                        className="shrink-0 text-[12px] font-medium tabular-nums"
                        style={{ color: lightTheme.highlight }}
                      >
                        +{formatCartPrice(dec.price, 'INR')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-[#F7F0E5]/10" />

            {/* SECTION 4: TREE TOPPER */}
            <div>
              <h2 className="mb-3 font-serif text-[21px] font-normal text-[#F7F0E5]">
                4. Tree Topper
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {TREE_TOPPERS.map((topper) => {
                  const selected = config.topper === topper.id;
                  return (
                    <button
                      key={topper.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({ ...config, topper: topper.id as TopperId })
                      }
                      aria-pressed={selected}
                      className="flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200"
                      style={{
                        borderColor: selected
                          ? lightTheme.accent
                          : 'rgba(247, 240, 229, 0.16)',
                        backgroundColor: selected
                          ? lightTheme.glow
                          : 'rgba(10, 14, 12, 0.25)',
                      }}
                    >
                      <span className="text-[12.5px] font-medium text-[#F7F0E5]">
                        {topper.label}
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#F7F0E5]/65 tabular-nums">
                        {topper.price === 0
                          ? 'Included'
                          : `+${formatCartPrice(topper.price, 'INR')}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-[#F7F0E5]/10" />

            {/* SECTION 5: TREE BASE */}
            <div>
              <h2 className="mb-3 font-serif text-[21px] font-normal text-[#F7F0E5]">
                5. Tree Base
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {TREE_BASES.map((base) => {
                  const selected = config.base === base.id;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({ ...config, base: base.id as BaseId })
                      }
                      aria-pressed={selected}
                      className="rounded-xl border px-3 py-2.5 text-left transition-all duration-200"
                      style={{
                        borderColor: selected
                          ? lightTheme.accent
                          : 'rgba(247, 240, 229, 0.16)',
                        backgroundColor: selected
                          ? lightTheme.glow
                          : 'rgba(10, 14, 12, 0.25)',
                      }}
                    >
                      <span className="block text-[12px] font-medium leading-snug text-[#F7F0E5]">
                        {base.label}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] text-[#F7F0E5]/58">
                        Included
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-[#F7F0E5]/10" />

            {/* SECTION 6: DYNAMIC LIGHTING STUDIO */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-[21px] font-normal text-[#F7F0E5]">
                    <Sparkles
                      className="h-4 w-4"
                      style={{ color: lightTheme.accent }}
                      aria-hidden="true"
                    />
                    <span>6. Lighting Studio</span>
                  </h2>
                  <p className="text-[11px] text-[#F7F0E5]/62">
                    Transforms your tree and the entire website ambiance
                  </p>
                </div>

                {/* Lights ON / OFF toggle */}
                <button
                  type="button"
                  onClick={() =>
                    onUpdateConfig({ ...config, lightsOn: !config.lightsOn })
                  }
                  aria-pressed={config.lightsOn}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors"
                  style={{
                    borderColor: config.lightsOn
                      ? lightTheme.accent
                      : 'rgba(247, 240, 229, 0.28)',
                    backgroundColor: config.lightsOn ? lightTheme.accent : 'transparent',
                    color: config.lightsOn ? lightTheme.onAccent : '#F7F0E5',
                  }}
                >
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{config.lightsOn ? 'On' : 'Off'}</span>
                </button>
              </div>

              {/* 6 Lighting mood swatches */}
              <div className="flex gap-2.5 overflow-x-auto pb-1.5 sm:grid sm:grid-cols-2 sm:overflow-visible">
                {LIGHTING_THEMES.map((mood) => {
                  const selected = config.lighting === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          lighting: mood.id as LightingId,
                          lightsOn: true,
                        })
                      }
                      aria-pressed={selected}
                      className="flex shrink-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-250 sm:shrink"
                      style={{
                        borderColor: selected
                          ? mood.accent
                          : 'rgba(247, 240, 229, 0.16)',
                        backgroundColor: selected
                          ? mood.glow
                          : 'rgba(10, 14, 12, 0.25)',
                        boxShadow: selected ? `0 0 18px ${mood.glow}` : 'none',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 rounded-full border border-white/45"
                        style={{
                          background: mood.swatch,
                          boxShadow: selected ? `0 0 12px ${mood.accent}` : 'none',
                        }}
                      />
                      <span className="min-w-0">
                        <span className="block text-[12px] font-medium text-[#F7F0E5] whitespace-nowrap">
                          {mood.label}
                        </span>
                        <span className="hidden truncate text-[10px] text-[#F7F0E5]/60 sm:block">
                          {mood.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Lighting Intensity Slider */}
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                  <label htmlFor="light-intensity-slider" className="text-[#F7F0E5]/75">
                    Lighting Intensity
                  </label>
                  <span
                    className="font-medium tabular-nums"
                    style={{ color: lightTheme.highlight }}
                  >
                    {config.lightsOn ? `${config.lightIntensity}%` : 'Off'}
                  </span>
                </div>
                <input
                  id="light-intensity-slider"
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  disabled={!config.lightsOn}
                  value={config.lightIntensity}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      lightIntensity: Number(e.target.value),
                    })
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#F7F0E5]/18 disabled:opacity-40"
                  style={{ accentColor: lightTheme.accent }}
                />
              </div>
            </div>

            <hr className="border-[#F7F0E5]/12" />

            {/* Price Breakdown & Desktop Primary CTA */}
            <div className="rounded-xl border border-[#F7F0E5]/12 bg-[#0A0E0C]/35 p-4">
              <div className="space-y-1.5 text-[12.5px]">
                <div className="flex justify-between text-[#F7F0E5]/85">
                  <span>
                    {pricing.baseSize.label} Tree ({pricing.baseSize.heightLabel})
                  </span>
                  <span className="tabular-nums">
                    {formatCartPrice(pricing.baseSize.price, 'INR')}
                  </span>
                </div>
                {pricing.additions.map((item) => (
                  <div key={item.label} className="flex justify-between text-[#F7F0E5]/68">
                    <span>{item.label}</span>
                    <span className="tabular-nums">
                      +{formatCartPrice(item.price, 'INR')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-baseline justify-between border-t border-[#F7F0E5]/14 pt-3">
                <span className="text-[12px] font-medium tracking-[0.12em] text-[#F7F0E5]/75 uppercase">
                  Total Price
                </span>
                <span
                  className="font-serif text-[28px] font-semibold leading-none tabular-nums"
                  style={{ color: lightTheme.highlight }}
                >
                  {formatCartPrice(pricing.total, 'INR')}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="mt-4 hidden min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 text-[12px] font-semibold tracking-[0.16em] uppercase transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 lg:inline-flex"
                style={{
                  backgroundColor: lightTheme.accent,
                  color: lightTheme.onAccent,
                  boxShadow: config.lightsOn ? `0 8px 26px ${lightTheme.glow}` : 'none',
                }}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add My Tree to Bag</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Total + Add My Tree to Bag Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-[#F7F0E5]/16 px-4 py-3 backdrop-blur-lg lg:hidden"
        style={{ backgroundColor: `${lightTheme.surface}E8` }}
      >
        <div>
          <span className="block text-[10px] tracking-[0.14em] text-[#F7F0E5]/65 uppercase">
            Custom Tree Total
          </span>
          <span
            className="font-serif text-[22px] font-semibold leading-tight tabular-nums"
            style={{ color: lightTheme.highlight }}
          >
            {formatCartPrice(pricing.total, 'INR')}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[11.5px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap"
          style={{
            backgroundColor: lightTheme.accent,
            color: lightTheme.onAccent,
          }}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Add My Tree</span>
        </button>
      </div>

      {/* Confirmation Toast */}
      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-[92px] z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border px-5 py-2.5 text-[12.5px] font-medium text-[#F7F0E5] shadow-2xl backdrop-blur-md whitespace-nowrap"
          style={{
            backgroundColor: lightTheme.surface,
            borderColor: lightTheme.accent,
          }}
        >
          <Check className="h-4 w-4" style={{ color: lightTheme.accent }} aria-hidden="true" />
          <span>Your custom Christmas tree was added to your bag!</span>
        </div>
      )}
    </section>
  );
}
