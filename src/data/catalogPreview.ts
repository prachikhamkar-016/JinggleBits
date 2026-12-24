export interface MarketCategory {
  id: 'trees' | 'decorations' | 'gifts' | 'ornaments';
  index: string;
  kicker: string;
  title: string;
  shortDescription: string;
  storyDescription: string;
  image: string;
  imageAlt: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  surfaceTheme: 'frost' | 'stone' | 'cream' | 'evergreen';
  pieceCountLabel: string;
}

export interface ApproachPillar {
  id: 'trees' | 'lighting' | 'gifting';
  title: string;
  subtitle: string;
  description: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_winter_wonderland_1798095455060.jpg',
  alt: 'Aerial twilight view of the Santora winter wonderland village with a circular frozen ice-skating rink surrounded by snow-covered Christmas trees and glowing timber market chalets',
};

export const STORY_IMAGE = {
  src: '/src/assets/images/story_winter_market_1798095458099.jpg',
  alt: 'Snow-dusted courtyard lane of the Santora Christmas market illuminated by tall amber wooden lanterns and warm glowing glass artisan pavilions at dusk',
};

export const MARKET_CATEGORIES: MarketCategory[] = [
  {
    id: 'trees',
    index: '01',
    kicker: 'Alpine Greenery',
    title: 'Christmas Trees',
    shortDescription:
      'Sculpted Nordmann firs, frosted spruces, and tabletop pines curated to bring quiet forest warmth indoors.',
    storyDescription:
      'Each tree in the Santora grove is selected for its balanced silhouette, rich evergreen density, and natural needle retention. From towering gallery centerpieces to softly lit apartment pines, every piece is prepared to anchor your winter sanctuary.',
    image: '/src/assets/images/category_christmas_trees_1798095456586.jpg',
    imageAlt:
      'Frosted Nordmann fir Christmas tree glowing with warm champagne-gold micro lights inside a sunlit cream architectural room overlooking winter snow',
    highlights: [
      { label: 'Full-Height Firs', detail: '6ft to 9ft sculpted Nordmann silhouettes' },
      { label: 'Frosted Silhouettes', detail: 'Subtle winter dusting on flexible branches' },
      { label: 'Tabletop Evergreens', detail: 'Potted spruces in raw ceramic vessels' },
    ],
    surfaceTheme: 'frost',
    pieceCountLabel: '18 Curated Pieces',
  },
  {
    id: 'decorations',
    index: '02',
    kicker: 'Hearth & Table',
    title: 'Festive Decorations',
    shortDescription:
      'Fresh botanical wreaths, cedar garlands, burgundy velvet ribbons, and hand-dipped beeswax tapers.',
    storyDescription:
      'Layered textures of noble fir, eucalyptus, aged brass, and deep burgundy velvet transform mantels, entryways, and dining tables into unhurried winter gatherings designed to glow softly by candlelight.',
    image: '/src/assets/images/category_festive_decorations_1798095458315.jpg',
    imageAlt:
      'Botanical evergreen wreath tied with deep burgundy velvet ribbon beside brass taper candleholders glowing on a pale limestone mantel',
    highlights: [
      { label: 'Door Wreaths', detail: 'Hand-bound cedar, noble fir, and juniper' },
      { label: 'Mantel Garlands', detail: 'Full-drape botanical swags with velvet ties' },
      { label: 'Candlelight', detail: 'Beeswax tapers and aged brass holders' },
    ],
    surfaceTheme: 'stone',
    pieceCountLabel: '24 Curated Pieces',
  },
  {
    id: 'gifts',
    index: '03',
    kicker: 'Wrapped to Remember',
    title: 'Gifts & Surprises',
    shortDescription:
      'Thoughtfully boxed keepsakes wrapped in cotton paper, forest linen, wax seals, and fresh winter pine.',
    storyDescription:
      'Gift-giving is at the heart of the market. Every Santora parcel arrives dressed in tactile natural papers, silk ribbons, and stamped wax seals—paired with curated objects meant to be treasured long past December.',
    image: '/src/assets/images/category_gifts_surprises_1798095457176.jpg',
    imageAlt:
      'Luxury Christmas gift boxes wrapped in warm cream cotton paper, forest green linen, and burgundy paper with champagne-gold ribbons and pine sprigs',
    highlights: [
      { label: 'Keepsake Boxes', detail: 'Winter scents, linen throws, and ceramics' },
      { label: 'Signature Wrapping', detail: 'Cotton paper, silk ribbon, and wax seals' },
      { label: 'Stocking Wonders', detail: 'Small-batch artisanal holiday surprises' },
    ],
    surfaceTheme: 'cream',
    pieceCountLabel: '32 Curated Pieces',
  },
  {
    id: 'ornaments',
    index: '04',
    kicker: 'Glass & Glow',
    title: 'Ornaments & Lights',
    shortDescription:
      'Hand-blown fluted glass baubles in amber, champagne gold, and burgundy paired with warm brass lights.',
    storyDescription:
      'Our ornament collection is mouth-blown and softly silvered to scatter candlelight rather than glare. Paired with barely-there brass wire fairy lights, they lend every branch an intimate golden twilight shimmer.',
    image: '/src/assets/images/category_ornaments_lights_1798095458097.jpg',
    imageAlt:
      'Hand-blown fluted champagne gold, smoked amber, frosted crystal, and deep burgundy glass Christmas ornaments resting on forest green velvet with warm fairy lights',
    highlights: [
      { label: 'Fluted Glassware', detail: 'Smoked amber, frosted crystal, and oxblood' },
      { label: 'Micro-Wire Lights', detail: 'Warm 2200K glow on slim antique brass wire' },
      { label: 'Heirloom Sets', detail: 'Velvet-lined storage trays built for decades' },
    ],
    surfaceTheme: 'evergreen',
    pieceCountLabel: '28 Curated Pieces',
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 'trees',
    title: 'Winter Greenery',
    subtitle: '01',
    description:
      'Evergreen firs, fragrant cedar, and hand-tied wreaths chosen for natural silhouette and timeless quiet beauty.',
  },
  {
    id: 'lighting',
    title: 'Warm Illumination',
    subtitle: '02',
    description:
      'Soft amber lanterns, beeswax candlelight, and delicate 2200K brass wire lights that echo a glowing winter square.',
  },
  {
    id: 'gifting',
    title: 'Thoughtful Gifting',
    subtitle: '03',
    description:
      'Heirloom objects dressed in cream cotton paper, forest linen, and champagne ribbon—wrapped with quiet care.',
  },
];

export type SceneId = 'wonderland' | 'entrance' | 'niche' | 'showroom' | 'catalogue' | 'customizer';

export type CatalogCategoryId = 'all' | 'trees' | 'decorations' | 'gifts' | 'ornaments';

export type LightingMood = 'gallery' | 'candlelight' | 'twilight';

export interface ProductVariant {
  id: string;
  label: string;
  hex: string;
  priceDelta?: number;
}

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CatalogCategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  currency?: 'INR' | 'USD';
  rating: number;
  reviewCount: number;
  image: string;
  imageAlt: string;
  shortDescription: string;
  storyDescription: string;
  variants: ProductVariant[];
  specs: { label: string; value: string }[];
  badge?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  price: number;
  currency?: 'INR' | 'USD';
  image: string;
  quantity: number;
  customDetails?: string[];
}

export interface NicheProduct {
  id: string;
  number: string;
  nameRoman: string;
  nameItalic: string;
  fullName: string;
  category: string;
  catalogueCategory: Exclude<CatalogCategoryId, 'all'>;
  price: number;
  priceFormatted: string;
  description: string;
  material: string;
  specLabel: string;
  specValue: string;
  colour: string;
  image: string;
  imageAlt: string;
  /** Tailored subtle scale & object-position so all 5 generated walnut/gold frames align identically */
  cropScale: number;
  cropPosition: string;
  /** Vertical focal zone inside niche (0–1) for the Add-to-Bag flying cutout */
  flyCenterYRatio: number;
}

export interface ShowroomHotspot {
  id: string;
  label: string;
  detail: string;
  xPercent: number;
  yPercent: number;
  targetCategory: CatalogCategoryId;
  featuredProductId?: string;
}

export const STORE_IMAGES = {
  exterior: {
    src: '/src/assets/images/storefront_santora_exterior_1798095795583.jpg',
    alt: 'Grand Santora Christmas boutique exterior storefront at blue-hour twilight with tall glass windows glowing with warm golden interior light, decorated evergreen trees, stacked gift boxes, and a snowy stone pathway leading to double glass entrance doors',
  },
  interior: {
    src: '/src/assets/images/showroom_santora_interior_1798095794581.jpg',
    alt: 'Opulent Santora Christmas boutique showroom interior featuring a grand decorated Nordmann fir Christmas tree on a circular stone plinth, fluted burgundy wood-paneled walls, brass ornament shelving, crystal chandeliers, and a marble-and-oak gift wrapping counter',
  },
  featuredTree: {
    src: '/src/assets/images/featured_heritage_tree_1798095795726.jpg',
    alt: 'Symmetrical luxury decorated Nordmann fir Christmas tree illuminated with warm champagne-gold micro lights, fluted glass ornaments, burgundy velvet bows, and a brass star topper against pale travertine stone',
  },
  wreath: {
    src: '/src/assets/images/product_botanical_wreath_1798095795696.jpg',
    alt: 'Handcrafted Christmas wreath of noble fir, frosted blue cedar, silver eucalyptus, dark winter berries, and a cascading deep burgundy silk velvet ribbon',
  },
  hamper: {
    src: '/src/assets/images/product_gift_hamper_1798095795078.jpg',
    alt: 'Open cream linen Christmas gift hamper box arranged with a forest green wool throw, beeswax taper candles, brass pinecone ornament, amber glass winter candle, and champagne silk ribbon',
  },
  lanterns: {
    src: '/src/assets/images/product_glass_lanterns_1798095796787.jpg',
    alt: 'Pair of aged-brass and fluted glass Christmas pillar lanterns glowing warmly beside hand-blown smoked amber and cream glass baubles',
  },
};

export const CATALOG_CATEGORIES: { id: CatalogCategoryId; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'trees', label: 'Christmas Trees' },
  { id: 'decorations', label: 'Decorations' },
  { id: 'gifts', label: 'Gifts & Hampers' },
  { id: 'ornaments', label: 'Ornaments & Lights' },
];

export const SHOWROOM_HOTSPOTS: ShowroomHotspot[] = [
  {
    id: 'grand-tree',
    label: 'The Grand Nordmann Fir',
    detail: 'Dressed in 2200K champagne micro lights & fluted glass',
    xPercent: 50,
    yPercent: 48,
    targetCategory: 'trees',
    featuredProductId: 'heritage-nordmann-fir',
  },
  {
    id: 'ornament-gallery',
    label: 'Ornament Gallery',
    detail: 'Mouth-blown smoked amber, crystal & oxblood glass',
    xPercent: 13,
    yPercent: 44,
    targetCategory: 'ornaments',
    featuredProductId: 'fluted-brass-lanterns',
  },
  {
    id: 'wreath-alcove',
    label: 'Botanical Wreaths',
    detail: 'Fresh cedar, noble fir & silk velvet bows',
    xPercent: 69,
    yPercent: 31,
    targetCategory: 'decorations',
    featuredProductId: 'velvet-noble-wreath',
  },
  {
    id: 'wrapping-counter',
    label: 'Gift-Wrapping Counter',
    detail: 'Linen keepsake hampers & wax-sealed parcels',
    xPercent: 83,
    yPercent: 68,
    targetCategory: 'gifts',
    featuredProductId: 'winter-sanctuary-hamper',
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'alpine-fir-tree',
    sku: 'SNT-01',
    name: 'Alpine Fir Tree',
    category: 'trees',
    categoryLabel: 'Christmas Trees',
    price: 4999,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 142,
    image: '/src/assets/images/niche_alpine_fir_tree_1798096450923.jpg',
    imageAlt:
      'Alpine Fir Tree illuminated by a warm spotlight inside a walnut and antique-gold recessed display niche on a dark forest-green stone wall',
    shortDescription:
      'Bring home the magic of Christmas with a beautifully crafted 150 cm Alpine fir tree, designed to anchor every festive celebration.',
    storyDescription:
      'Hand-selected for its symmetrical evergreen silhouette and lush needle fullness. Arrives with easy hinged branches ready for warm fairy lights, ornaments, and ribbons.',
    variants: [
      { id: 'standard', label: 'Natural Forest Green', hex: '#10291F' },
      { id: 'frosted-tip', label: 'Lightly Frosted', hex: '#DCE3E6', priceDelta: 400 },
    ],
    specs: [
      { label: 'Height', value: '150 cm (5 ft)' },
      { label: 'Material', value: 'Premium artificial pine' },
      { label: 'Colour', value: 'Natural Forest Green' },
      { label: 'Setup', value: 'Quick hinged assembly' },
    ],
    badge: 'Showroom Favourite',
  },
  {
    id: 'golden-glow',
    sku: 'SNT-02',
    name: 'Golden Glow',
    category: 'ornaments',
    categoryLabel: 'Ornaments & Lights',
    price: 899,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 118,
    image: '/src/assets/images/niche_golden_glow_ornaments_1798096451394.jpg',
    imageAlt:
      'Golden Glow fluted champagne gold and deep burgundy Christmas ornaments arranged in a dark velvet tray inside an illuminated boutique display niche',
    shortDescription:
      'A curated collection of 12 elegant golden and burgundy Christmas ornaments that bring warmth and sparkle to your tree.',
    storyDescription:
      'Finished with subtle fluted detailing and muted metallic sheen to reflect warm evening candlelight without harsh glare. Presented in a keepsake velvet-lined tray.',
    variants: [
      { id: 'standard', label: 'Gold and Burgundy', hex: '#D6B46A' },
      { id: 'burgundy-edit', label: 'Deep Burgundy Set', hex: '#851F32' },
    ],
    specs: [
      { label: 'Set', value: '12 ornaments' },
      { label: 'Material', value: 'Decorative premium finish' },
      { label: 'Colour', value: 'Gold and Burgundy' },
      { label: 'Storage', value: 'Velvet presentation tray' },
    ],
    badge: 'Showroom Favourite',
  },
  {
    id: 'winter-wreath',
    sku: 'SNT-03',
    name: 'Winter Wreath',
    category: 'decorations',
    categoryLabel: 'Decorations',
    price: 1499,
    currency: 'INR',
    rating: 4.8,
    reviewCount: 96,
    image: '/src/assets/images/niche_winter_wreath_1798096452291.jpg',
    imageAlt:
      'Winter Wreath with evergreen fir, burgundy berries, golden eucalyptus, and champagne silk ribbon displayed on a brass easel inside a lit boutique niche',
    shortDescription:
      'A beautifully detailed 45 cm evergreen wreath dressed with festive berries and golden accents to welcome Christmas home.',
    storyDescription:
      'Layered evergreen foliage finished with champagne eucalyptus sprigs, winter berries, and a cascading ribbon bow—crafted for front doors, mantels, or dining walls.',
    variants: [
      { id: 'standard', label: 'Forest Green and Gold', hex: '#164B35' },
      { id: 'burgundy-bow', label: 'Burgundy Ribbon', hex: '#851F32' },
    ],
    specs: [
      { label: 'Diameter', value: '45 cm' },
      { label: 'Material', value: 'Artificial evergreen foliage' },
      { label: 'Colour', value: 'Forest Green and Gold' },
      { label: 'Use', value: 'Door, mantel or wall display' },
    ],
    badge: 'Showroom Favourite',
  },
  {
    id: 'starlight-globe',
    sku: 'SNT-04',
    name: 'Starlight Globe',
    category: 'decorations',
    categoryLabel: 'Decorations',
    price: 1299,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 104,
    image: '/src/assets/images/niche_starlight_globe_1798096452986.jpg',
    imageAlt:
      'Starlight Globe glass snow globe with a glowing miniature alpine village on an antique-gold pedestal inside an illuminated boutique display niche',
    shortDescription:
      'A magical illuminated snow globe holding a miniature winter village, casting a warm festive glow wherever it is displayed.',
    storyDescription:
      'A timeless tabletop keepsake set atop an antique-gold pedestal. Swirling winter snow softly illuminates tiny snow-dusted chalets and evergreens.',
    variants: [
      { id: 'standard', label: 'Warm White and Gold', hex: '#D6B46A' },
    ],
    specs: [
      { label: 'Feature', value: 'Illuminated miniature scene' },
      { label: 'Material', value: 'Glass-look dome & decorative base' },
      { label: 'Colour', value: 'Warm White and Gold' },
      { label: 'Power', value: 'Battery LED soft glow' },
    ],
    badge: 'Showroom Favourite',
  },
  {
    id: 'noel-gift-hamper',
    sku: 'SNT-05',
    name: 'Noel Gift Hamper',
    category: 'gifts',
    categoryLabel: 'Gifts & Hampers',
    price: 2499,
    currency: 'INR',
    rating: 5.0,
    reviewCount: 89,
    image: '/src/assets/images/niche_noel_santa_hamper_1798097674770.jpg',
    imageAlt:
      'Noel Gift Hamper filled with winter candle, wax-sealed parcels, and pine displayed beside a velvet Santa Claus collectible inside an illuminated boutique niche',
    shortDescription:
      'A thoughtfully curated festive gift hamper packed in signature burgundy, forest green, and gold packaging to make every surprise unforgettable.',
    storyDescription:
      'Filled with hand-picked holiday treats, a warm winter candle, wax-sealed keepsake accents, and pine sprigs—dressed in ribbon and ready to gift directly beneath the tree.',
    variants: [
      { id: 'standard', label: 'Burgundy, Forest Green and Gold', hex: '#851F32' },
    ],
    specs: [
      { label: 'Contents', value: 'Curated Christmas gifts' },
      { label: 'Material', value: 'Premium festive gift packaging' },
      { label: 'Colour', value: 'Burgundy, Forest Green & Gold' },
      { label: 'Wrapping', value: 'Silk ribbon & gift card ready' },
    ],
    badge: 'Gift Ready',
  },
  {
    id: 'santas-little-surprise',
    sku: 'SNT-06',
    name: "Santa's Little Surprise",
    category: 'gifts',
    categoryLabel: 'Gifts & Hampers',
    price: 1799,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 116,
    image: '/src/assets/images/product_santas_little_surprise_1798097676389.jpg',
    imageAlt:
      "Santa's Little Surprise handcrafted Santa Claus collectible figure in red velvet with ivory white fur trim, gold embroidery, and a festive linen gift sack",
    shortDescription:
      'Premium handcrafted Santa Claus collectible dressed in rich red velvet, white fur trim, gold embroidery, and a small linen gift sack.',
    storyDescription:
      'Sculpted with a warm, timeless expression, tiny brass spectacles, and a festive sack brimming with miniature parcels. Designed to stand gracefully beside gift hampers, mantels, or beneath the tree.',
    variants: [
      { id: 'standard', label: 'Red Velvet & White Fur', hex: '#851F32' },
      { id: 'forest-trim', label: 'Forest & Gold Edition', hex: '#10291F' },
    ],
    specs: [
      { label: 'Height', value: '38 cm collectible figure' },
      { label: 'Attire', value: 'Red velvet & soft white fur' },
      { label: 'Details', value: 'Brass bell & miniature gift sack' },
      { label: 'Finish', value: 'Hand-dressed keepsake edition' },
    ],
    badge: 'Collector Piece',
  },
  {
    id: 'heritage-nordmann-fir',
    sku: 'STR-2026-01',
    name: 'Heritage Nordmann Fir',
    category: 'trees',
    categoryLabel: 'Christmas Trees',
    price: 8999,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 128,
    image: STORE_IMAGES.featuredTree.src,
    imageAlt: STORE_IMAGES.featuredTree.alt,
    shortDescription:
      'Symmetrical 7.5ft dressed evergreen illuminated with 600 warm champagne-gold micro lights, velvet ribbons, and a brass star.',
    storyDescription:
      'Our flagship gallery centerpiece. Sculpted from full-bodied Nordmann branches for lifelike softness and generous ornament spacing, arriving pre-strung with warm 2200K lighting.',
    variants: [
      { id: 'burgundy-ribbon', label: 'Burgundy Velvet', hex: '#851F32' },
      { id: 'champagne-gold', label: 'Champagne Gold', hex: '#D6B46A' },
      { id: 'forest-ribbon', label: 'Forest Pine', hex: '#10291F' },
    ],
    specs: [
      { label: 'Height', value: '7.5 ft (228 cm)' },
      { label: 'Illumination', value: '600 Warm 2200K Micro LEDs' },
      { label: 'Stand', value: 'Spun Aged Brass Collar' },
      { label: 'Delivery', value: 'Protective holiday box' },
    ],
    badge: 'Grand Edition',
  },
  {
    id: 'frosted-alpine-spruce',
    sku: 'STR-2026-02',
    name: 'Frosted Alpine Spruce',
    category: 'trees',
    categoryLabel: 'Christmas Trees',
    price: 6499,
    currency: 'INR',
    rating: 4.8,
    reviewCount: 94,
    image: '/src/assets/images/category_christmas_trees_1798095456586.jpg',
    imageAlt:
      'Frosted Alpine Spruce Christmas tree illuminated with warm golden fairy lights in a cream sunlit room overlooking snow',
    shortDescription:
      'A slender frosted silhouette lightly kissed with winter snow and pre-lit with soft golden fairy lights for calm interiors.',
    storyDescription:
      'Inspired by snow-laden alpine evergreens at twilight, the Frosted Alpine Spruce brings airy proportion to apartments, studies, and sunlit foyers.',
    variants: [
      { id: 'frosted-ivory', label: 'Lightly Frosted', hex: '#DDE3E8' },
      { id: 'natural-fir', label: 'Deep Evergreen', hex: '#10291F' },
    ],
    specs: [
      { label: 'Height', value: '7.0 ft (213 cm)' },
      { label: 'Diameter', value: '42 in slender profile' },
      { label: 'Illumination', value: '480 Warm White LEDs' },
      { label: 'Assembly', value: '3 hinged sections, 12 mins' },
    ],
  },
  {
    id: 'velvet-noble-wreath',
    sku: 'STR-2026-03',
    name: 'Velvet Noble Wreath',
    category: 'decorations',
    categoryLabel: 'Decorations',
    price: 1899,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 162,
    image: STORE_IMAGES.wreath.src,
    imageAlt: STORE_IMAGES.wreath.alt,
    shortDescription:
      'Hand-bound noble fir, frosted blue cedar, silver eucalyptus, and dark juniper berries finished with a cascading velvet bow.',
    storyDescription:
      'Crafted to frame front doors and stone mantels with quiet fragrance and rich botanical texture, finished with your chosen velvet ribbon.',
    variants: [
      { id: 'oxblood-velvet', label: 'Deep Burgundy', hex: '#851F32' },
      { id: 'forest-velvet', label: 'Forest Green', hex: '#10291F' },
      { id: 'champagne-silk', label: 'Champagne Silk', hex: '#D6B46A' },
    ],
    specs: [
      { label: 'Diameter', value: '24 in (61 cm)' },
      { label: 'Botanicals', value: 'Noble fir, cedar & eucalyptus' },
      { label: 'Ribbon', value: 'Wide double-faced velvet' },
      { label: 'Use', value: 'Interior or sheltered door' },
    ],
    badge: 'Artisan Made',
  },
  {
    id: 'hearth-garland-taper-set',
    sku: 'STR-2026-04',
    name: 'Hearth Garland & Tapers',
    category: 'decorations',
    categoryLabel: 'Decorations',
    price: 2199,
    currency: 'INR',
    rating: 4.7,
    reviewCount: 83,
    image: '/src/assets/images/category_festive_decorations_1798095458315.jpg',
    imageAlt:
      'Botanical evergreen mantel garland paired with tall cream beeswax taper candles in aged brass holders',
    shortDescription:
      'Complete mantel dressing pairing a lush 6ft cedar-and-eucalyptus swag with four aged-brass taper holders and beeswax candles.',
    storyDescription:
      'Designed to bring unmistakable candlelight warmth to fireplaces and long dining tables through winters to come.',
    variants: [
      { id: 'aged-brass', label: 'Aged Brass', hex: '#B49454' },
      { id: 'burgundy-tapers', label: 'Burgundy Ties', hex: '#851F32' },
    ],
    specs: [
      { label: 'Garland Length', value: '6 ft (183 cm)' },
      { label: 'Candleholders', value: 'Set of 4 solid aged brass' },
      { label: 'Wax', value: '100% pure honeyed beeswax' },
      { label: 'Burn Time', value: '10 hrs per taper' },
    ],
  },
  {
    id: 'winter-sanctuary-hamper',
    sku: 'STR-2026-05',
    name: 'Winter Sanctuary Hamper',
    category: 'gifts',
    categoryLabel: 'Gifts & Hampers',
    price: 3499,
    currency: 'INR',
    rating: 5.0,
    reviewCount: 74,
    image: STORE_IMAGES.hamper.src,
    imageAlt: STORE_IMAGES.hamper.alt,
    shortDescription:
      'Linen keepsake box curated with a forest wool throw, pine candle, beeswax tapers, brass pinecone, and silk ribbon.',
    storyDescription:
      'Packed inside a reusable warm cream linen box. Ideal for gracious hosts, family milestones, or a quiet December indulgence.',
    variants: [
      { id: 'forest-throw', label: 'Forest Green Throw', hex: '#10291F' },
      { id: 'burgundy-ribbon', label: 'Burgundy Edition', hex: '#851F32' },
    ],
    specs: [
      { label: 'Box Material', value: 'Woven linen rigid keepsake' },
      { label: 'Throw Size', value: '130 × 180 cm brushed wool' },
      { label: 'Scent Notes', value: 'Winter pine, fir & cedarwood' },
      { label: 'Wrapping', value: 'Hand-tied silk ribbon & card' },
    ],
    badge: 'Gift Ready',
  },
  {
    id: 'signature-wrapped-trio',
    sku: 'STR-2026-06',
    name: 'Signature Gift Box Trio',
    category: 'gifts',
    categoryLabel: 'Gifts & Hampers',
    price: 2299,
    currency: 'INR',
    rating: 4.8,
    reviewCount: 112,
    image: '/src/assets/images/category_gifts_surprises_1798095457176.jpg',
    imageAlt:
      'Curated wrapped Christmas gift boxes in cream cotton paper, forest green linen, and burgundy paper with wax seals and pine sprigs',
    shortDescription:
      'Three wax-sealed surprise parcels dressed in cotton paper, forest linen, and satin ribbon—ready beneath the tree.',
    storyDescription:
      'Each trio combines home fragrance, hand-dipped table accents, and a gilded winter keepsake in Santora’s signature holiday palette.',
    variants: [
      { id: 'santora-classic', label: 'Classic Palette', hex: '#10291F' },
      { id: 'burgundy-luxe', label: 'Velvet Burgundy', hex: '#851F32' },
    ],
    specs: [
      { label: 'Contents', value: '3 wrapped full-size gifts' },
      { label: 'Paper', value: 'Heavyweight cotton & matte linen' },
      { label: 'Seal', value: 'Stamped botanical wax seal' },
      { label: 'Message', value: 'Optional calligraphy gift note' },
    ],
  },
  {
    id: 'fluted-brass-lanterns',
    sku: 'STR-2026-07',
    name: 'Fluted Brass Lantern Duo',
    category: 'ornaments',
    categoryLabel: 'Ornaments & Lights',
    price: 2799,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 109,
    image: STORE_IMAGES.lanterns.src,
    imageAlt: STORE_IMAGES.lanterns.alt,
    shortDescription:
      'Architectural pair of ribbed-glass and aged-brass pillar lanterns engineered to cast soft golden reflections.',
    storyDescription:
      'Inspired by the glowing lanterns lining Santora’s snowy courtyard. Thick fluted glass diffuses flickering pillar candles into warm shimmering ripples.',
    variants: [
      { id: 'antique-brass', label: 'Antique Brass', hex: '#B49454' },
      { id: 'charcoal-bronze', label: 'Dark Bronze', hex: '#383430' },
    ],
    specs: [
      { label: 'Heights', value: '11 in & 14 in paired set' },
      { label: 'Glass', value: 'Clear architectural fluted glass' },
      { label: 'Frame', value: 'Solid patinated brass' },
      { label: 'Includes', value: '2 ivory pillar candles' },
    ],
    badge: 'Bestseller',
  },
  {
    id: 'heirloom-glass-baubles',
    sku: 'STR-2026-08',
    name: 'Heirloom Glass Bauble Set',
    category: 'ornaments',
    categoryLabel: 'Ornaments & Lights',
    price: 1599,
    currency: 'INR',
    rating: 4.9,
    reviewCount: 147,
    image: '/src/assets/images/category_ornaments_lights_1798095458097.jpg',
    imageAlt:
      'Hand-blown fluted champagne gold, smoked amber, frosted crystal, and deep burgundy glass baubles on forest green velvet with warm wire lights',
    shortDescription:
      'Box of 12 mouth-blown fluted glass ornaments in amber, mercury gold, crystal, and burgundy with brass micro lights.',
    storyDescription:
      'Individually blown and silvered to catch soft candlelight instead of harsh glare. Stored inside a deep forest green velvet-lined keepsake tray.',
    variants: [
      { id: 'mixed-archive', label: 'Archive Mix', hex: '#D6B46A' },
      { id: 'deep-burgundy', label: 'Deep Burgundy', hex: '#851F32' },
    ],
    specs: [
      { label: 'Quantity', value: '12 glass ornaments + light strand' },
      { label: 'Diameter', value: '8 cm heirloom scale' },
      { label: 'Light Wire', value: '5m warm 2200K antique brass' },
      { label: 'Storage', value: 'Velvet-lined presentation box' },
    ],
  },
];

export const FEATURED_SHOWROOM_IDS = [
  'heritage-nordmann-fir',
  'winter-sanctuary-hamper',
  'fluted-brass-lanterns',
];

export const NICHE_PRODUCTS: NicheProduct[] = [
  {
    id: 'alpine-fir-tree',
    number: 'N°01',
    nameRoman: 'Alpine',
    nameItalic: 'Fir Tree',
    fullName: 'Alpine Fir Tree',
    category: 'Christmas Trees',
    catalogueCategory: 'trees',
    price: 4999,
    priceFormatted: '₹4,999',
    description:
      'Bring home the magic of Christmas with a beautifully crafted Alpine fir tree, designed to make every festive celebration unforgettable.',
    material: 'Premium artificial pine',
    specLabel: 'Height',
    specValue: '150 cm',
    colour: 'Natural Forest Green',
    image: '/src/assets/images/niche_alpine_fir_tree_1798096450923.jpg',
    imageAlt:
      'Alpine Fir Tree illuminated by a warm spotlight inside a walnut and antique-gold recessed display niche on a dark forest-green stone wall',
    cropScale: 1.48,
    cropPosition: '50% 60%',
    flyCenterYRatio: 0.65,
  },
  {
    id: 'golden-glow',
    number: 'N°02',
    nameRoman: 'Golden',
    nameItalic: 'Glow',
    fullName: 'Golden Glow',
    category: 'Ornaments & Lights',
    catalogueCategory: 'ornaments',
    price: 899,
    priceFormatted: '₹899',
    description:
      'A beautiful collection of elegant golden and burgundy Christmas ornaments that bring warmth and sparkle to your Christmas tree.',
    material: 'Decorative premium finish',
    specLabel: 'Set',
    specValue: '12 ornaments',
    colour: 'Gold and Burgundy',
    image: '/src/assets/images/niche_golden_glow_ornaments_1798096451394.jpg',
    imageAlt:
      'Golden Glow fluted champagne gold and deep burgundy Christmas ornaments arranged in a dark velvet tray inside an illuminated boutique display niche',
    cropScale: 1.54,
    cropPosition: '50% 78%',
    flyCenterYRatio: 0.72,
  },
  {
    id: 'winter-wreath',
    number: 'N°03',
    nameRoman: 'Winter',
    nameItalic: 'Wreath',
    fullName: 'Winter Wreath',
    category: 'Christmas Decorations',
    catalogueCategory: 'decorations',
    price: 1499,
    priceFormatted: '₹1,499',
    description:
      'A beautifully detailed evergreen wreath with festive berries and golden accents, perfect for welcoming Christmas into your home.',
    material: 'Artificial evergreen foliage',
    specLabel: 'Diameter',
    specValue: '45 cm',
    colour: 'Forest Green and Gold',
    image: '/src/assets/images/niche_winter_wreath_1798096452291.jpg',
    imageAlt:
      'Winter Wreath with evergreen fir, burgundy berries, golden eucalyptus, and champagne silk ribbon displayed on a brass easel inside a lit boutique niche',
    cropScale: 1.62,
    cropPosition: '50% 60%',
    flyCenterYRatio: 0.62,
  },
  {
    id: 'starlight-globe',
    number: 'N°04',
    nameRoman: 'Starlight',
    nameItalic: 'Globe',
    fullName: 'Starlight Globe',
    category: 'Christmas Decorations',
    catalogueCategory: 'decorations',
    price: 1299,
    priceFormatted: '₹1,299',
    description:
      'A magical snow globe featuring a miniature winter village, creating a charming festive atmosphere wherever it is displayed.',
    material: 'Glass-look dome and decorative base',
    specLabel: 'Feature',
    specValue: 'Illuminated miniature scene',
    colour: 'Warm White and Gold',
    image: '/src/assets/images/niche_starlight_globe_1798096452986.jpg',
    imageAlt:
      'Starlight Globe glass snow globe with a glowing miniature alpine village on an antique-gold pedestal inside an illuminated boutique display niche',
    cropScale: 1.56,
    cropPosition: '50% 72%',
    flyCenterYRatio: 0.68,
  },
  {
    id: 'noel-gift-hamper',
    number: 'N°05',
    nameRoman: 'Noel',
    nameItalic: 'Gift Hamper',
    fullName: 'Noel Gift Hamper',
    category: 'Gifts & Hampers',
    catalogueCategory: 'gifts',
    price: 2499,
    priceFormatted: '₹2,499',
    description:
      'A thoughtfully curated festive gift hamper styled beside our heirloom Santa Claus collectible—wrapped to make every Christmas surprise unforgettable.',
    material: 'Premium festive gift packaging',
    specLabel: 'Contents',
    specValue: 'Curated Christmas gifts',
    colour: 'Burgundy, Forest Green and Gold',
    image: '/src/assets/images/niche_noel_santa_hamper_1798097674770.jpg',
    imageAlt:
      'Noel Gift Hamper filled with winter candle, wax-sealed parcels, and pine displayed prominently beside a velvet Santa Claus collectible holding a lantern and gift sack inside an illuminated walnut boutique niche',
    cropScale: 1.38,
    cropPosition: '50% 70%',
    flyCenterYRatio: 0.68,
  },
];

export function formatCartPrice(amount: number, currency: 'INR' | 'USD' = 'INR'): string {
  if (currency === 'USD') return `$${amount.toLocaleString('en-US')}`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

