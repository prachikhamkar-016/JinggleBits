export type TreeSizeId = 'small' | 'medium' | 'large';
export type OrnamentColorId =
  | 'red'
  | 'gold'
  | 'silver'
  | 'emerald'
  | 'rosegold'
  | 'mixed';
export type DecorationId = 'baubles' | 'ribbons' | 'garlands' | 'snowflakes' | 'bells';
export type TopperId = 'gold-star' | 'silver-star' | 'angel' | 'snowflake';
export type BaseId = 'red-skirt' | 'woven-basket' | 'gold-base';
export type LightingId =
  | 'warm-white'
  | 'cool-white'
  | 'festive-red'
  | 'emerald-glow'
  | 'purple-magic'
  | 'rainbow';

export interface TreeConfiguration {
  size: TreeSizeId;
  ornamentColor: OrnamentColorId;
  decorations: DecorationId[];
  topper: TopperId;
  base: BaseId;
  lighting: LightingId;
  lightsOn: boolean;
  lightIntensity: number; // 20..100
}

export interface TreeSizeOption {
  id: TreeSizeId;
  label: string;
  heightLabel: string;
  price: number;
  previewScale: number;
}

export interface OrnamentColorOption {
  id: OrnamentColorId;
  label: string;
  swatch: string;
  palette: [string, string, string];
  highlight: string;
}

export interface DecorationOption {
  id: DecorationId;
  label: string;
  description: string;
  price: number;
}

export interface TopperOption {
  id: TopperId;
  label: string;
  price: number;
}

export interface BaseOption {
  id: BaseId;
  label: string;
  description: string;
}

export interface LightingTheme {
  id: LightingId;
  label: string;
  description: string;
  swatch: string;
  bulbColors: string[];
  accent: string;
  highlight: string;
  glow: string;
  glowStrong: string;
  background: string;
  surface: string;
  onAccent: string;
}

export const BARE_TREE_IMAGE = {
  src: '/src/assets/images/customizer_bare_fir_tree_1798098736494.jpg',
  alt: 'Symmetrical evergreen Nordmann fir Christmas tree ready to customize with ornaments, ribbons, garlands, toppers, bases, and dynamic fairy lights',
};

export const TREE_SIZES: TreeSizeOption[] = [
  { id: 'small', label: 'Small', heightLabel: '4 ft', price: 2999, previewScale: 0.8 },
  { id: 'medium', label: 'Medium', heightLabel: '6 ft', price: 4999, previewScale: 0.93 },
  { id: 'large', label: 'Large', heightLabel: '7 ft', price: 6499, previewScale: 1.03 },
];

export const ORNAMENT_COLORS: OrnamentColorOption[] = [
  {
    id: 'red',
    label: 'Classic Red',
    swatch: '#A81F2F',
    palette: ['#B32032', '#7E1320', '#D94B57'],
    highlight: '#FFCED2',
  },
  {
    id: 'gold',
    label: 'Champagne Gold',
    swatch: '#D6B46A',
    palette: ['#D6B46A', '#B1883C', '#EDD39A'],
    highlight: '#FFF6D9',
  },
  {
    id: 'silver',
    label: 'Silver Frost',
    swatch: '#C5CFD8',
    palette: ['#CBD5DE', '#8F9EAA', '#ECF2F7'],
    highlight: '#FFFFFF',
  },
  {
    id: 'emerald',
    label: 'Emerald Green',
    swatch: '#1F7A54',
    palette: ['#228B5E', '#115137', '#5AC090'],
    highlight: '#C7F5DF',
  },
  {
    id: 'rosegold',
    label: 'Rose Gold',
    swatch: '#D69A8D',
    palette: ['#D99A8D', '#B06E63', '#F0C5B9'],
    highlight: '#FFE8E2',
  },
  {
    id: 'mixed',
    label: 'Mixed Christmas Colours',
    swatch:
      'conic-gradient(from 0deg, #B32032 0deg 90deg, #D6B46A 90deg 180deg, #1F7A54 180deg 270deg, #CBD5DE 270deg 360deg)',
    palette: ['#B32032', '#D6B46A', '#1F7A54'],
    highlight: '#FFF8EB',
  },
];

export const TREE_DECORATIONS: DecorationOption[] = [
  {
    id: 'baubles',
    label: 'Decorative Baubles',
    description: 'Glossy hand-finished glass spheres in your chosen palette',
    price: 299,
  },
  {
    id: 'ribbons',
    label: 'Ribbons & Bows',
    description: 'Satin holiday bows tied delicately across outer branches',
    price: 199,
  },
  {
    id: 'garlands',
    label: 'Garlands',
    description: 'Draping beaded swags sweeping gently across every tier',
    price: 249,
  },
  {
    id: 'snowflakes',
    label: 'Snowflake Ornaments',
    description: 'Delicate frosted crystal snowflakes catching the light',
    price: 149,
  },
  {
    id: 'bells',
    label: 'Hanging Bells',
    description: 'Classic antique-gold festive bells tucked along branches',
    price: 199,
  },
];

export const TREE_TOPPERS: TopperOption[] = [
  { id: 'gold-star', label: 'Golden Star', price: 0 },
  { id: 'silver-star', label: 'Silver Star', price: 0 },
  { id: 'angel', label: 'Angel', price: 199 },
  { id: 'snowflake', label: 'Illuminated Snowflake', price: 199 },
];

export const TREE_BASES: BaseOption[] = [
  {
    id: 'red-skirt',
    label: 'Classic Red Tree Skirt',
    description: 'Velvet drape with golden trim',
  },
  {
    id: 'woven-basket',
    label: 'Natural Woven Basket',
    description: 'Hand-braided warm willow collar',
  },
  {
    id: 'gold-base',
    label: 'Premium Gold Base',
    description: 'Brushed brass architectural pedestal',
  },
];

export const LIGHTING_THEMES: LightingTheme[] = [
  {
    id: 'warm-white',
    label: 'Warm White',
    description: 'Elegant golden champagne warmth',
    swatch: '#F6D889',
    bulbColors: ['#FFE8A3', '#F5C96B', '#FFF5D1'],
    accent: '#D6B46A',
    highlight: '#F8E1A4',
    glow: 'rgba(214, 180, 106, 0.34)',
    glowStrong: 'rgba(245, 201, 107, 0.56)',
    background: '#0D1713',
    surface: '#10291F',
    onAccent: '#141713',
  },
  {
    id: 'cool-white',
    label: 'Cool White',
    description: 'Icy winter silver & frost glow',
    swatch: '#C9E6FA',
    bulbColors: ['#E6F5FF', '#B5DCFA', '#FFFFFF'],
    accent: '#9CCCEB',
    highlight: '#E4F4FF',
    glow: 'rgba(156, 204, 235, 0.34)',
    glowStrong: 'rgba(181, 220, 250, 0.58)',
    background: '#0A131D',
    surface: '#112233',
    onAccent: '#0A131D',
  },
  {
    id: 'festive-red',
    label: 'Festive Red',
    description: 'Rich burgundy & crimson candle glow',
    swatch: '#D43B4B',
    bulbColors: ['#FF7B85', '#E03546', '#FFB0B5'],
    accent: '#E2717A',
    highlight: '#FFC0C5',
    glow: 'rgba(212, 59, 75, 0.34)',
    glowStrong: 'rgba(224, 53, 70, 0.56)',
    background: '#170A0D',
    surface: '#2F1016',
    onAccent: '#170A0D',
  },
  {
    id: 'emerald-glow',
    label: 'Emerald Glow',
    description: 'Luminous pine & soft mint radiance',
    swatch: '#38B87C',
    bulbColors: ['#8FF0BE', '#3CC283', '#C8FCE2'],
    accent: '#68CF9B',
    highlight: '#B9F5D6',
    glow: 'rgba(56, 184, 124, 0.34)',
    glowStrong: 'rgba(60, 194, 131, 0.56)',
    background: '#081711',
    surface: '#0E3122',
    onAccent: '#081711',
  },
  {
    id: 'purple-magic',
    label: 'Purple Magic',
    description: 'Soft twilight violet & lavender shimmer',
    swatch: '#A87CE0',
    bulbColors: ['#DEC2FF', '#A777E3', '#F0E3FF'],
    accent: '#C19CEB',
    highlight: '#E7D4FA',
    glow: 'rgba(168, 124, 224, 0.36)',
    glowStrong: 'rgba(167, 119, 227, 0.58)',
    background: '#120C1A',
    surface: '#241634',
    onAccent: '#120C1A',
  },
  {
    id: 'rainbow',
    label: 'Rainbow Lights',
    description: 'Refined festive multicolour sparkle',
    swatch:
      'conic-gradient(from 0deg, #F25C69 0deg 60deg, #F6C86E 60deg 120deg, #56CF91 120deg 180deg, #74C2F2 180deg 240deg, #B58BF0 240deg 300deg, #F285B5 300deg 360deg)',
    bulbColors: ['#FF7682', '#FFD66E', '#5FE09E', '#7BCBFF', '#C898FF'],
    accent: '#F0C06E',
    highlight: '#FFE7B5',
    glow: 'rgba(232, 148, 128, 0.34)',
    glowStrong: 'rgba(246, 200, 110, 0.54)',
    background: '#10121B',
    surface: '#1D1A2F',
    onAccent: '#10121B',
  },
];

export const DEFAULT_TREE_CONFIG: TreeConfiguration = {
  size: 'medium',
  ornamentColor: 'gold',
  decorations: ['baubles', 'garlands'],
  topper: 'gold-star',
  base: 'red-skirt',
  lighting: 'warm-white',
  lightsOn: true,
  lightIntensity: 85,
};

export function getLightingTheme(id: LightingId): LightingTheme {
  return LIGHTING_THEMES.find((t) => t.id === id) ?? LIGHTING_THEMES[0];
}

export interface PriceBreakdown {
  baseSize: TreeSizeOption;
  additions: { label: string; price: number }[];
  total: number;
}

export function calculateTreePrice(config: TreeConfiguration): PriceBreakdown {
  const baseSize = TREE_SIZES.find((s) => s.id === config.size) ?? TREE_SIZES[1];
  const additions: { label: string; price: number }[] = [];

  // Deduplicate any decoration selections defensively
  const uniqueDecorations = Array.from(new Set(config.decorations));
  for (const decId of uniqueDecorations) {
    const opt = TREE_DECORATIONS.find((d) => d.id === decId);
    if (opt) {
      additions.push({ label: opt.label, price: opt.price });
    }
  }

  const topper = TREE_TOPPERS.find((t) => t.id === config.topper);
  if (topper && topper.price > 0) {
    additions.push({ label: `${topper.label} Topper`, price: topper.price });
  }

  const total =
    baseSize.price + additions.reduce((sum, item) => sum + item.price, 0);

  return { baseSize, additions, total };
}

export function generateSurpriseDesign(current?: TreeConfiguration): TreeConfiguration {
  const curatedPresets: TreeConfiguration[] = [
    {
      size: 'large',
      ornamentColor: 'red',
      decorations: ['baubles', 'ribbons', 'garlands', 'bells'],
      topper: 'gold-star',
      base: 'red-skirt',
      lighting: 'warm-white',
      lightsOn: true,
      lightIntensity: 90,
    },
    {
      size: 'medium',
      ornamentColor: 'silver',
      decorations: ['baubles', 'snowflakes', 'garlands'],
      topper: 'snowflake',
      base: 'woven-basket',
      lighting: 'cool-white',
      lightsOn: true,
      lightIntensity: 92,
    },
    {
      size: 'large',
      ornamentColor: 'gold',
      decorations: ['baubles', 'ribbons', 'snowflakes', 'bells'],
      topper: 'angel',
      base: 'gold-base',
      lighting: 'festive-red',
      lightsOn: true,
      lightIntensity: 88,
    },
    {
      size: 'medium',
      ornamentColor: 'rosegold',
      decorations: ['baubles', 'ribbons', 'snowflakes'],
      topper: 'snowflake',
      base: 'gold-base',
      lighting: 'purple-magic',
      lightsOn: true,
      lightIntensity: 95,
    },
    {
      size: 'large',
      ornamentColor: 'mixed',
      decorations: ['baubles', 'garlands', 'bells', 'ribbons'],
      topper: 'gold-star',
      base: 'red-skirt',
      lighting: 'rainbow',
      lightsOn: true,
      lightIntensity: 90,
    },
    {
      size: 'small',
      ornamentColor: 'emerald',
      decorations: ['baubles', 'garlands', 'bells'],
      topper: 'silver-star',
      base: 'woven-basket',
      lighting: 'emerald-glow',
      lightsOn: true,
      lightIntensity: 85,
    },
  ];

  const pool = current
    ? curatedPresets.filter((p) => p.lighting !== current.lighting)
    : curatedPresets;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  return { ...pick, decorations: [...pick.decorations] };
}

export function buildCustomTreeSummary(config: TreeConfiguration): {
  variantId: string;
  variantLabel: string;
  details: string[];
} {
  const sizeOpt = TREE_SIZES.find((s) => s.id === config.size) ?? TREE_SIZES[1];
  const colorOpt =
    ORNAMENT_COLORS.find((c) => c.id === config.ornamentColor) ?? ORNAMENT_COLORS[1];
  const topperOpt =
    TREE_TOPPERS.find((t) => t.id === config.topper) ?? TREE_TOPPERS[0];
  const baseOpt = TREE_BASES.find((b) => b.id === config.base) ?? TREE_BASES[0];
  const lightOpt = getLightingTheme(config.lighting);

  const decLabels = Array.from(new Set(config.decorations))
    .map((id) => TREE_DECORATIONS.find((d) => d.id === id)?.label)
    .filter(Boolean) as string[];

  const lightsSummary = config.lightsOn
    ? `${lightOpt.label} (${config.lightIntensity}%)`
    : `${lightOpt.label} (Off)`;

  const variantId = [
    config.size,
    config.ornamentColor,
    [...new Set(config.decorations)].sort().join('+'),
    config.topper,
    config.base,
    config.lighting,
    config.lightsOn ? 'on' : 'off',
  ].join('|');

  return {
    variantId,
    variantLabel: `${sizeOpt.label} ${sizeOpt.heightLabel} · ${colorOpt.label} · ${lightOpt.label}`,
    details: [
      `Size: ${sizeOpt.label} (${sizeOpt.heightLabel})`,
      `Ornaments: ${colorOpt.label}`,
      `Decorations: ${decLabels.length > 0 ? decLabels.join(', ') : 'Minimalist (None)'}`,
      `Topper: ${topperOpt.label}`,
      `Base: ${baseOpt.label}`,
      `Lighting: ${lightsSummary}`,
    ],
  };
}
