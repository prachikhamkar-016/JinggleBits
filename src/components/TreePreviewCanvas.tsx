import type { CSSProperties } from 'react';
import {
  BARE_TREE_IMAGE,
  ORNAMENT_COLORS,
  TREE_SIZES,
  getLightingTheme,
  type TreeConfiguration,
} from '../data/treeCustomizerData';
import { ResilientImage } from './ResilientImage';

interface TreePreviewCanvasProps {
  config: TreeConfiguration;
}

// Carefully mapped coordinates matching the symmetrical Nordmann fir silhouette
// Tip at (50, 8.2), bottom widest tier y=76 (x:14..86), trunk base y=81..92.
const BAUBLE_COORDS: { x: number; y: number; r: number }[] = [
  { x: 47, y: 20, r: 1.55 },
  { x: 54, y: 22.5, r: 1.45 },
  { x: 43, y: 29, r: 1.7 },
  { x: 51, y: 28, r: 1.55 },
  { x: 58.5, y: 31, r: 1.7 },
  { x: 37.5, y: 37, r: 1.85 },
  { x: 46, y: 36, r: 1.75 },
  { x: 54.5, y: 38.5, r: 1.8 },
  { x: 63, y: 39, r: 1.75 },
  { x: 33, y: 46, r: 2.0 },
  { x: 41.5, y: 44.5, r: 1.85 },
  { x: 50, y: 46.5, r: 2.05 },
  { x: 59, y: 45, r: 1.9 },
  { x: 67.5, y: 47, r: 1.95 },
  { x: 28, y: 55.5, r: 2.15 },
  { x: 37, y: 54, r: 2.0 },
  { x: 46, y: 56.5, r: 2.1 },
  { x: 55, y: 54.5, r: 2.0 },
  { x: 64, y: 57, r: 2.15 },
  { x: 72.5, y: 56, r: 2.05 },
  { x: 23.5, y: 65, r: 2.25 },
  { x: 33.5, y: 63.5, r: 2.1 },
  { x: 43, y: 66, r: 2.2 },
  { x: 52.5, y: 64.5, r: 2.15 },
  { x: 62.5, y: 66.5, r: 2.25 },
  { x: 72, y: 64.5, r: 2.15 },
  { x: 78.5, y: 67.5, r: 2.05 },
  { x: 20, y: 74, r: 2.1 },
  { x: 31, y: 73, r: 2.25 },
  { x: 41.5, y: 74.5, r: 2.2 },
  { x: 53.5, y: 73.5, r: 2.2 },
  { x: 66, y: 75, r: 2.25 },
  { x: 76.5, y: 73.5, r: 2.1 },
];

const RIBBON_BOW_COORDS: { x: number; y: number; s: number }[] = [
  { x: 50, y: 17.5, s: 0.72 },
  { x: 41, y: 31.5, s: 0.85 },
  { x: 60.5, y: 33, s: 0.85 },
  { x: 33.5, y: 49, s: 0.96 },
  { x: 54, y: 49.5, s: 0.92 },
  { x: 68.5, y: 51, s: 0.95 },
  { x: 26, y: 62.5, s: 1.05 },
  { x: 47.5, y: 69, s: 1.05 },
  { x: 74, y: 68.5, s: 1.02 },
];

const SNOWFLAKE_COORDS: { x: number; y: number; s: number }[] = [
  { x: 44.5, y: 24, s: 0.78 },
  { x: 57, y: 26.5, s: 0.72 },
  { x: 35, y: 41, s: 0.9 },
  { x: 65, y: 43, s: 0.86 },
  { x: 44.5, y: 51, s: 0.92 },
  { x: 59, y: 59, s: 0.9 },
  { x: 29, y: 69.5, s: 0.98 },
  { x: 71, y: 70, s: 0.98 },
  { x: 40, y: 70, s: 0.82 },
  { x: 58, y: 76, s: 0.9 },
];

const BELL_COORDS: { x: number; y: number; s: number }[] = [
  { x: 52.5, y: 25, s: 0.72 },
  { x: 39.5, y: 34, s: 0.82 },
  { x: 57.5, y: 42, s: 0.86 },
  { x: 31, y: 52, s: 0.92 },
  { x: 49, y: 52.5, s: 0.9 },
  { x: 66.5, y: 53.5, s: 0.92 },
  { x: 24, y: 71, s: 0.98 },
  { x: 45, y: 76.5, s: 0.95 },
  { x: 69.5, y: 61, s: 0.92 },
];

const GARLAND_PATHS = [
  'M 41 25.5 Q 50 31.5 59.5 27',
  'M 34.5 36.5 Q 49 44.5 65.5 38.5',
  'M 27.5 48.5 Q 49.5 58 72.5 50.5',
  'M 21.5 60.5 Q 50 71 78.5 62.5',
  'M 16.5 72 Q 50 81.5 83.5 73',
];

const FAIRY_LIGHT_COORDS: { x: number; y: number; dur: number; delay: number }[] = [
  { x: 49.5, y: 15.5, dur: 2.3, delay: 0.1 },
  { x: 45.5, y: 19, dur: 3.1, delay: 0.6 },
  { x: 53.5, y: 18.5, dur: 2.7, delay: 1.2 },
  { x: 42.5, y: 24.5, dur: 2.5, delay: 0.3 },
  { x: 48.5, y: 23.5, dur: 3.2, delay: 0.9 },
  { x: 56, y: 24.5, dur: 2.4, delay: 1.5 },
  { x: 39.5, y: 29.5, dur: 2.9, delay: 0.4 },
  { x: 45, y: 31.5, dur: 2.2, delay: 1.1 },
  { x: 52, y: 30, dur: 3.0, delay: 0.2 },
  { x: 60, y: 29.5, dur: 2.6, delay: 0.8 },
  { x: 36, y: 35, dur: 2.8, delay: 1.4 },
  { x: 42.5, y: 37, dur: 2.3, delay: 0.5 },
  { x: 49.5, y: 35.5, dur: 3.1, delay: 0.0 },
  { x: 56.5, y: 36.5, dur: 2.5, delay: 1.3 },
  { x: 63.5, y: 35.5, dur: 2.9, delay: 0.7 },
  { x: 32, y: 41.5, dur: 2.6, delay: 0.2 },
  { x: 38.5, y: 43, dur: 3.2, delay: 1.0 },
  { x: 45.5, y: 41.5, dur: 2.4, delay: 1.6 },
  { x: 52.5, y: 43.5, dur: 2.8, delay: 0.3 },
  { x: 60.5, y: 42, dur: 2.2, delay: 0.9 },
  { x: 67.5, y: 43, dur: 3.0, delay: 1.2 },
  { x: 29, y: 49, dur: 2.7, delay: 0.4 },
  { x: 36, y: 50, dur: 2.4, delay: 1.5 },
  { x: 43.5, y: 48.5, dur: 3.1, delay: 0.1 },
  { x: 51, y: 50.5, dur: 2.3, delay: 0.7 },
  { x: 58.5, y: 49, dur: 2.9, delay: 1.3 },
  { x: 65, y: 50.5, dur: 2.5, delay: 0.5 },
  { x: 71.5, y: 49.5, dur: 3.2, delay: 1.1 },
  { x: 24.5, y: 56.5, dur: 2.6, delay: 0.2 },
  { x: 31.5, y: 57.5, dur: 2.8, delay: 0.8 },
  { x: 39.5, y: 56, dur: 2.3, delay: 1.4 },
  { x: 47.5, y: 58, dur: 3.1, delay: 0.4 },
  { x: 56, y: 57, dur: 2.5, delay: 1.0 },
  { x: 64, y: 58.5, dur: 2.9, delay: 0.6 },
  { x: 72, y: 57, dur: 2.4, delay: 1.2 },
  { x: 77, y: 58.5, dur: 3.0, delay: 0.3 },
  { x: 20.5, y: 65.5, dur: 2.8, delay: 0.7 },
  { x: 28, y: 64.5, dur: 2.3, delay: 1.3 },
  { x: 35.5, y: 66.5, dur: 3.1, delay: 0.2 },
  { x: 44, y: 65, dur: 2.5, delay: 0.9 },
  { x: 52.5, y: 67, dur: 2.9, delay: 1.5 },
  { x: 61, y: 65, dur: 2.4, delay: 0.4 },
  { x: 69, y: 66.5, dur: 3.2, delay: 1.1 },
  { x: 76.5, y: 65.5, dur: 2.6, delay: 0.0 },
  { x: 81, y: 67, dur: 2.7, delay: 0.6 },
  { x: 16.5, y: 74, dur: 2.9, delay: 0.5 },
  { x: 24.5, y: 72.5, dur: 2.3, delay: 1.2 },
  { x: 34, y: 75, dur: 3.0, delay: 0.1 },
  { x: 43, y: 73, dur: 2.6, delay: 0.8 },
  { x: 51.5, y: 75.5, dur: 2.4, delay: 1.4 },
  { x: 61, y: 73.5, dur: 3.1, delay: 0.3 },
  { x: 70.5, y: 75.5, dur: 2.5, delay: 1.0 },
  { x: 79, y: 73, dur: 2.8, delay: 0.7 },
  { x: 84, y: 74.5, dur: 2.2, delay: 1.5 },
];

export function TreePreviewCanvas({ config }: TreePreviewCanvasProps) {
  const sizeOpt = TREE_SIZES.find((s) => s.id === config.size) ?? TREE_SIZES[1];
  const colorOpt =
    ORNAMENT_COLORS.find((c) => c.id === config.ornamentColor) ?? ORNAMENT_COLORS[1];
  const lightTheme = getLightingTheme(config.lighting);

  const hasBaubles = config.decorations.includes('baubles');
  const hasRibbons = config.decorations.includes('ribbons');
  const hasGarlands = config.decorations.includes('garlands');
  const hasSnowflakes = config.decorations.includes('snowflakes');
  const hasBells = config.decorations.includes('bells');

  const intensityRatio = config.lightsOn ? Math.max(0.2, config.lightIntensity / 100) : 0;

  return (
    <div
      className="relative flex min-h-[480px] w-full flex-col items-center justify-end overflow-hidden rounded-2xl border border-[#F7F0E5]/12 transition-[background-color,border-color,box-shadow] duration-700 sm:min-h-[600px] lg:min-h-[calc(100vh-148px)]"
      style={{
        backgroundColor: lightTheme.background,
        borderColor: config.lightsOn ? lightTheme.glow : 'rgba(247, 240, 229, 0.12)',
        boxShadow: config.lightsOn
          ? `0 24px 70px rgba(0, 0, 0, 0.52), inset 0 0 90px ${lightTheme.glow}`
          : '0 24px 70px rgba(0, 0, 0, 0.55)',
      }}
    >
      {/* Dynamic ambient aura washing behind the tree */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          config.lightsOn ? 'anim-ambient-pulse' : ''
        }`}
        style={{
          opacity: config.lightsOn ? 0.35 + intensityRatio * 0.65 : 0.08,
          background:
            config.lighting === 'rainbow'
              ? 'radial-gradient(52% 46% at 50% 48%, rgba(246,200,110,0.34) 0%, rgba(168,124,224,0.22) 38%, rgba(74,186,232,0.12) 62%, transparent 82%)'
              : `radial-gradient(50% 48% at 50% 50%, ${lightTheme.glowStrong} 0%, ${lightTheme.glow} 40%, transparent 76%)`,
        }}
      />

      {/* Subtle studio floor horizon & reflection wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
        style={{
          background: config.lightsOn
            ? `linear-gradient(180deg, transparent 0%, rgba(6,10,8,0.48) 45%, rgba(4,6,5,0.82) 100%), radial-gradient(45% 80% at 50% 60%, ${lightTheme.glow} 0%, transparent 72%)`
            : 'linear-gradient(180deg, transparent 0%, rgba(4,6,5,0.75) 100%)',
        }}
      />

      {/* Floating caption badge top-left inside preview */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 flex flex-col gap-1 sm:left-6 sm:top-6">
        <span className="text-[10px] font-medium tracking-[0.2em] text-[#F7F0E5]/62 uppercase">
          Live Tree Preview
        </span>
        <span
          className="font-serif text-[20px] font-normal leading-tight transition-colors duration-500"
          style={{ color: config.lightsOn ? lightTheme.highlight : '#F7F0E5' }}
        >
          {sizeOpt.label} · {sizeOpt.heightLabel}
        </span>
      </div>

      {/* Live Lighting Pill top-right inside preview */}
      <div
        className="pointer-events-none absolute right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#F7F0E5]/18 bg-[#0A0E0C]/65 px-3 py-1.5 text-[11px] text-[#F7F0E5]/90 backdrop-blur-md sm:right-6 sm:top-6"
        style={{
          borderColor: config.lightsOn ? lightTheme.glow : 'rgba(247, 240, 229, 0.16)',
        }}
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full transition-all duration-500"
          style={{
            background: config.lightsOn ? lightTheme.swatch : '#4A4E4B',
            boxShadow: config.lightsOn ? `0 0 10px ${lightTheme.accent}` : 'none',
          }}
        />
        <span>{config.lightsOn ? lightTheme.label : 'Lights Off'}</span>
      </div>

      {/* Scalable Layered Tree Assembly anchored at bottom center */}
      <div
        className="relative z-10 flex w-full max-w-[490px] items-end justify-center pb-3 pt-14 transition-transform duration-500 ease-out sm:pb-5"
        style={{
          transform: `scale(${sizeOpt.previewScale})`,
          transformOrigin: '50% 94%',
        }}
      >
        <div className="relative aspect-[3/4] w-full">
          {/* Layer 1: Realistic Bare Evergreen Fir Photo */}
          <ResilientImage
            src={BARE_TREE_IMAGE.src}
            alt={BARE_TREE_IMAGE.alt}
            fallbackTitle="Santora Fir Tree"
            fallbackTone="dark"
            className="h-full w-full select-none object-contain transition-[filter] duration-700"
            style={{
              filter: config.lightsOn
                ? `brightness(${0.92 + intensityRatio * 0.18}) contrast(1.04)`
                : 'brightness(0.58) contrast(0.96) saturate(0.75)',
              maskImage:
                'radial-gradient(ellipse 68% 82% at 50% 52%, #000 72%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 82% at 50% 52%, #000 72%, transparent 100%)',
            }}
          />

          {/* Layer 2: Precision SVG Decoration Overlay (viewBox 0 0 100 133.33 matching 3:4 aspect) */}
          <svg
            viewBox="0 0 100 133.333"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {/* Soft radial glow for ornaments & lights */}
              <filter id="santora-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="1.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="santora-topper-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Dynamic radial gradients for glossy 3D baubles */}
              {[0, 1, 2].map((i) => (
                <radialGradient key={i} id={`bauble-grad-${i}`} cx="34%" cy="30%" r="68%">
                  <stop offset="0%" stopColor={colorOpt.highlight} />
                  <stop offset="32%" stopColor={colorOpt.palette[i]} />
                  <stop offset="100%" stopColor="#1D1214" stopOpacity="0.88" />
                </radialGradient>
              ))}

              {/* Metallic Gold & Silver Gradients */}
              <linearGradient id="gold-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF0B8" />
                <stop offset="45%" stopColor="#D6B46A" />
                <stop offset="100%" stopColor="#8C6B28" />
              </linearGradient>

              <linearGradient id="silver-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#C9D5DF" />
                <stop offset="100%" stopColor="#728290" />
              </linearGradient>

              <linearGradient id="red-skirt-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A61C2E" />
                <stop offset="55%" stopColor="#7A1321" />
                <stop offset="100%" stopColor="#4B0B13" />
              </linearGradient>

              <linearGradient id="basket-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6E4E2E" />
                <stop offset="35%" stopColor="#A57B4C" />
                <stop offset="68%" stopColor="#B88E5B" />
                <stop offset="100%" stopColor="#5D4126" />
              </linearGradient>
            </defs>

            {/* Garlands (draping metallic beaded swags) */}
            {hasGarlands && (
              <g className="transition-opacity duration-500">
                {GARLAND_PATHS.map((d, idx) => (
                  <g key={idx}>
                    <path
                      d={d.replace(/(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)/g, (_, x, y) => {
                        return `${x} ${(Number(y) * 1.3333).toFixed(2)}`;
                      })}
                      fill="none"
                      stroke={colorOpt.id === 'silver' ? '#D6E0E8' : '#E3C376'}
                      strokeWidth="0.65"
                      strokeOpacity="0.45"
                    />
                    <path
                      d={d.replace(/(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)/g, (_, x, y) => {
                        return `${x} ${(Number(y) * 1.3333).toFixed(2)}`;
                      })}
                      fill="none"
                      stroke={colorOpt.id === 'silver' ? '#FFFFFF' : '#F6DF9C'}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeDasharray="0.1 2.7"
                      filter={config.lightsOn ? 'url(#santora-glow)' : undefined}
                    />
                  </g>
                ))}
              </g>
            )}

            {/* Baubles */}
            {hasBaubles && (
              <g>
                {BAUBLE_COORDS.map((b, idx) => {
                  const cy = b.y * 1.3333;
                  const gradId = `bauble-grad-${idx % 3}`;
                  return (
                    <g key={idx}>
                      {/* Brass hanger cap */}
                      <rect
                        x={b.x - 0.55}
                        y={cy - b.r - 0.65}
                        width={1.1}
                        height={0.85}
                        rx={0.2}
                        fill="#D6B46A"
                      />
                      {/* Ambient halo when lights are on */}
                      {config.lightsOn && (
                        <circle
                          cx={b.x}
                          cy={cy}
                          r={b.r * 1.8}
                          fill={lightTheme.glow}
                          opacity={0.22 * intensityRatio}
                        />
                      )}
                      {/* Glossy sphere */}
                      <circle
                        cx={b.x}
                        cy={cy}
                        r={b.r}
                        fill={`url(#${gradId})`}
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="0.15"
                      />
                      {/* Specular highlight */}
                      <ellipse
                        cx={b.x - b.r * 0.34}
                        cy={cy - b.r * 0.34}
                        rx={b.r * 0.28}
                        ry={b.r * 0.18}
                        transform={`rotate(-35 ${b.x - b.r * 0.34} ${cy - b.r * 0.34})`}
                        fill="#FFFFFF"
                        opacity="0.72"
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Ribbons & Bows */}
            {hasRibbons && (
              <g>
                {RIBBON_BOW_COORDS.map((r, idx) => {
                  const cy = r.y * 1.3333;
                  const fill =
                    colorOpt.id === 'mixed'
                      ? idx % 2 === 0
                        ? '#B32032'
                        : '#D6B46A'
                      : colorOpt.palette[0];
                  const trim = colorOpt.highlight;
                  return (
                    <g
                      key={idx}
                      transform={`translate(${r.x}, ${cy}) scale(${r.s})`}
                    >
                      {/* Hanging tails */}
                      <path
                        d="M -0.4 0.3 L -2.1 5.2 L -1.0 4.5 L -0.1 5.5 L 0.2 0.3 Z"
                        fill={fill}
                        stroke={trim}
                        strokeWidth="0.18"
                        strokeOpacity="0.4"
                      />
                      <path
                        d="M 0.4 0.3 L 2.2 5.3 L 1.1 4.6 L 0.2 5.6 L -0.1 0.3 Z"
                        fill={fill}
                        stroke={trim}
                        strokeWidth="0.18"
                        strokeOpacity="0.4"
                      />
                      {/* Bow loops */}
                      <path
                        d="M 0 0 C -3.8 -2.8 -4.4 2.2 0 0.6 Z"
                        fill={fill}
                        stroke={trim}
                        strokeWidth="0.2"
                        strokeOpacity="0.55"
                      />
                      <path
                        d="M 0 0 C 3.8 -2.8 4.4 2.2 0 0.6 Z"
                        fill={fill}
                        stroke={trim}
                        strokeWidth="0.2"
                        strokeOpacity="0.55"
                      />
                      {/* Center knot */}
                      <circle cx="0" cy="0.2" r="0.85" fill={trim} opacity="0.9" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Snowflake Ornaments */}
            {hasSnowflakes && (
              <g>
                {SNOWFLAKE_COORDS.map((sf, idx) => {
                  const cy = sf.y * 1.3333;
                  return (
                    <g
                      key={idx}
                      transform={`translate(${sf.x}, ${cy}) scale(${sf.s})`}
                      stroke={config.lighting === 'cool-white' ? '#EBF8FF' : '#F7F0E5'}
                      strokeWidth="0.34"
                      strokeLinecap="round"
                      filter={config.lightsOn ? 'url(#santora-glow)' : undefined}
                      opacity="0.94"
                    >
                      <line x1="0" y1="-2.4" x2="0" y2="2.4" />
                      <line x1="-2.1" y1="-1.2" x2="2.1" y2="1.2" />
                      <line x1="-2.1" y1="1.2" x2="2.1" y2="-1.2" />
                      <circle cx="0" cy="0" r="0.45" fill="#FFFFFF" stroke="none" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Hanging Bells */}
            {hasBells && (
              <g>
                {BELL_COORDS.map((bl, idx) => {
                  const cy = bl.y * 1.3333;
                  return (
                    <g
                      key={idx}
                      transform={`translate(${bl.x}, ${cy}) scale(${bl.s})`}
                    >
                      <path
                        d="M -1.55 1.8 L -1.1 -0.6 C -1 -1.8 1 -1.8 1.1 -0.6 L 1.55 1.8 Z"
                        fill="url(#gold-metal)"
                        stroke="#FFF4CC"
                        strokeWidth="0.16"
                      />
                      <ellipse cx="0" cy="1.8" rx="1.65" ry="0.42" fill="#8C6B28" />
                      <circle cx="0" cy="2.1" r="0.4" fill="#FFF0B8" />
                      <circle cx="0" cy="-1.65" r="0.38" fill="#B32032" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Dynamic Twinkling Fairy Lights */}
            {config.lightsOn && (
              <g>
                {FAIRY_LIGHT_COORDS.map((l, idx) => {
                  const cy = l.y * 1.3333;
                  const bulbColor =
                    lightTheme.bulbColors[idx % lightTheme.bulbColors.length];
                  return (
                    <g
                      key={idx}
                      className="anim-fairy-twinkle"
                      style={
                        {
                          '--twinkle-dur': `${l.dur}s`,
                          '--twinkle-delay': `${l.delay}s`,
                          transformOrigin: `${l.x}px ${cy}px`,
                        } as CSSProperties
                      }
                    >
                      <circle
                        cx={l.x}
                        cy={cy}
                        r={1.65 * (0.65 + intensityRatio * 0.6)}
                        fill={bulbColor}
                        opacity={0.28 * intensityRatio}
                      />
                      <circle
                        cx={l.x}
                        cy={cy}
                        r={0.62 * (0.75 + intensityRatio * 0.35)}
                        fill={bulbColor}
                        opacity={0.85 + intensityRatio * 0.15}
                        filter="url(#santora-glow)"
                      />
                      <circle
                        cx={l.x}
                        cy={cy}
                        r={0.26}
                        fill="#FFFFFF"
                        opacity={0.9 * intensityRatio}
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Tree Topper anchored cleanly on top leader tip (x=50, y=10.5) */}
            <g transform="translate(50, 10.6)">
              {config.lightsOn && (
                <circle
                  cx="0"
                  cy="0"
                  r={config.topper === 'snowflake' ? 9.5 : 8}
                  fill={
                    config.topper === 'silver-star'
                      ? 'rgba(220, 238, 255, 0.35)'
                      : lightTheme.glowStrong
                  }
                  opacity={0.55 * intensityRatio}
                  className="anim-topper-halo"
                  style={{ transformOrigin: '0px 0px' }}
                />
              )}

              {config.topper === 'gold-star' && (
                <polygon
                  points="0,-6.6 1.7,-1.9 6.6,-1.9 2.6,1.1 4.1,5.8 0,2.9 -4.1,5.8 -2.6,1.1 -6.6,-1.9 -1.7,-1.9"
                  fill="url(#gold-metal)"
                  stroke="#FFF7D6"
                  strokeWidth="0.35"
                  filter={config.lightsOn ? 'url(#santora-topper-glow)' : undefined}
                />
              )}

              {config.topper === 'silver-star' && (
                <polygon
                  points="0,-6.6 1.7,-1.9 6.6,-1.9 2.6,1.1 4.1,5.8 0,2.9 -4.1,5.8 -2.6,1.1 -6.6,-1.9 -1.7,-1.9"
                  fill="url(#silver-metal)"
                  stroke="#FFFFFF"
                  strokeWidth="0.35"
                  filter={config.lightsOn ? 'url(#santora-topper-glow)' : undefined}
                />
              )}

              {config.topper === 'angel' && (
                <g filter={config.lightsOn ? 'url(#santora-topper-glow)' : undefined}>
                  {/* Halo */}
                  <ellipse
                    cx="0"
                    cy="-6.2"
                    rx="2.3"
                    ry="0.7"
                    fill="none"
                    stroke="#FFE89C"
                    strokeWidth="0.4"
                  />
                  {/* Wings */}
                  <path
                    d="M -0.8 -1.5 C -4.6 -4.5 -7.5 -1.6 -5.2 2.2 C -3.8 2.0 -2.2 0.8 -0.8 0 Z"
                    fill="#F7F0E5"
                    stroke="#D6B46A"
                    strokeWidth="0.25"
                    opacity="0.95"
                  />
                  <path
                    d="M 0.8 -1.5 C 4.6 -4.5 7.5 -1.6 5.2 2.2 C 3.8 2.0 2.2 0.8 0.8 0 Z"
                    fill="#F7F0E5"
                    stroke="#D6B46A"
                    strokeWidth="0.25"
                    opacity="0.95"
                  />
                  {/* Robe */}
                  <path
                    d="M 0 -2.4 L -3.2 5.4 Q 0 6.4 3.2 5.4 Z"
                    fill="url(#gold-metal)"
                    stroke="#FFF4CC"
                    strokeWidth="0.25"
                  />
                  {/* Head */}
                  <circle cx="0" cy="-3.6" r="1.5" fill="#FBE5CD" stroke="#D6B46A" strokeWidth="0.2" />
                </g>
              )}

              {config.topper === 'snowflake' && (
                <g
                  stroke={config.lightsOn ? '#F2FBFF' : '#D6E4F0'}
                  strokeWidth="0.72"
                  strokeLinecap="round"
                  filter={config.lightsOn ? 'url(#santora-topper-glow)' : undefined}
                >
                  <line x1="0" y1="-6.8" x2="0" y2="6.8" />
                  <line x1="-5.9" y1="-3.4" x2="5.9" y2="3.4" />
                  <line x1="-5.9" y1="3.4" x2="5.9" y2="-3.4" />
                  <path d="M -1.5 -4.8 L 0 -3.4 L 1.5 -4.8 M -1.5 4.8 L 0 3.4 L 1.5 4.8" fill="none" strokeWidth="0.45" />
                  <circle cx="0" cy="0" r="1.2" fill="#FFFFFF" stroke="none" />
                </g>
              )}
            </g>

            {/* Tree Base covering dark stand at y=109..124 */}
            <g transform="translate(50, 118)">
              {config.base === 'red-skirt' && (
                <g>
                  <path
                    d="M -25 4 C -18 -5.5 -6 -8.5 0 -8.5 C 6 -8.5 18 -5.5 25 4 C 16 7.5 -16 7.5 -25 4 Z"
                    fill="url(#red-skirt-grad)"
                    stroke="#D6B46A"
                    strokeWidth="0.65"
                  />
                  <path
                    d="M -20 3.6 Q -10 1.4 0 2.6 Q 10 3.8 20 3.2"
                    fill="none"
                    stroke="#D6B46A"
                    strokeWidth="0.32"
                    strokeOpacity="0.65"
                  />
                </g>
              )}

              {config.base === 'woven-basket' && (
                <g>
                  <path
                    d="M -10 -7.5 L 10 -7.5 L 13 4.8 Q 0 7.2 -13 4.8 Z"
                    fill="url(#basket-grad)"
                    stroke="#462F19"
                    strokeWidth="0.4"
                  />
                  {[-4.5, -1.5, 1.5, 4.2].map((y, idx) => (
                    <path
                      key={idx}
                      d={`M ${-10.5 - idx * 0.65} ${y} Q 0 ${y + 1.5} ${10.5 + idx * 0.65} ${y}`}
                      fill="none"
                      stroke="#4D341C"
                      strokeWidth="0.35"
                      strokeDasharray="1.8 1.2"
                    />
                  ))}
                  <ellipse cx="0" cy="-7.5" rx="10" ry="1.4" fill="#3D2915" />
                </g>
              )}

              {config.base === 'gold-base' && (
                <g>
                  <path
                    d="M -9 -6.5 L 9 -6.5 L 12 4.5 Q 0 6.8 -12 4.5 Z"
                    fill="url(#gold-metal)"
                    stroke="#FFF4CC"
                    strokeWidth="0.35"
                  />
                  <ellipse cx="0" cy="-6.5" rx="9" ry="1.2" fill="#FFF0B8" opacity="0.55" />
                  <ellipse cx="0" cy="4.6" rx="12.5" ry="1.35" fill="#7C5E22" opacity="0.65" />
                </g>
              )}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
