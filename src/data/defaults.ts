import type { KitchenCategoryRecord, ProjectRecord, SiteSettingsRecord } from '../types';

export const CONCEPT_IMAGES = {
  heroKitchen: '/src/assets/images/hero_luxury_kitchen_1797429121962.jpg',
  studioCraft: '/src/assets/images/brand_studio_craft_1797429122042.jpg',
  islandKitchen: '/src/assets/images/collection_island_kitchen_1797429122117.jpg',
  lShapeKitchen: '/src/assets/images/collection_lshape_kitchen_1797429122229.jpg',
  wardrobeSuite: '/src/assets/images/wardrobe_walkin_closet_1797429122388.jpg',
  materialsFlatlay: '/src/assets/images/materials_finishes_showcase_1797429122980.jpg',
} as const;

export const DEFAULT_SITE_SETTINGS: SiteSettingsRecord = {
  brandTagline: 'Where Every Kitchen Becomes a Masterpiece.',
  heroHeadline: 'THE ART OF LIVING, REIMAGINED.',
  heroSubheading:
    'Thoughtfully designed kitchens and interiors that transform everyday living into an extraordinary experience.',
  introHeading: 'DESIGNED AROUND YOU.',
  introBody:
    'At Reflection, we believe that a kitchen is more than a space. It is where creativity, comfort and memories come together. We bring thoughtful design, beautiful finishes and functional solutions together to create spaces that reflect your lifestyle.',
  ctaHeadline: 'YOUR DREAM KITCHEN STARTS WITH A CONVERSATION.',
  ctaSubtext: "Let's create a space that feels unmistakably yours.",
  showroomAddress: 'Showroom Address — Kidwai Nagar / Kanpur (Update in Admin)',
  cityRegion: 'Kanpur, Uttar Pradesh, India',
  phoneDisplay: '+91 7054625111',
  whatsappNumber: '917054625111',
  emailAddress: 'Showroom email pending configuration in Admin',
  openingHours: 'Mon – Sun · Showroom Hours Editable in Admin',
  googleMapsUrl: '',
  instagramUrl: '',
  facebookUrl: '',
};

export const DEFAULT_KITCHEN_CATEGORIES: KitchenCategoryRecord[] = [
  {
    id: 'cat-l-shaped',
    name: 'L-Shaped Kitchens',
    slug: 'l-shaped-kitchens',
    shortDescription:
      'Versatile corner layouts balancing open floor circulation with an ergonomic cooking triangle.',
    fullDescription:
      'Ideal for modern Kanpur apartments and open-plan villas, the L-shaped architecture maximises corner utility through carousel pull-outs while preserving natural sightlines into dining spaces.',
    dimensionsNote: 'Recommended min width: 8 ft × 10 ft',
    imageKey: 'lShapeKitchen',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-u-shaped',
    name: 'U-Shaped Kitchens',
    slug: 'u-shaped-kitchens',
    shortDescription:
      'Three-wall wraparound ergonomics offering generous countertop prep zones and tall pantry storage.',
    fullDescription:
      'Built for enthusiastic home chefs and multi-generational households, U-shaped layouts dedicate clear zones for preparation, heavy cooking, and tall appliance towers without cross-traffic.',
    dimensionsNote: 'Recommended min width: 10 ft × 10 ft',
    imageKey: 'schematic:u-shaped',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-parallel',
    name: 'Parallel Kitchens',
    slug: 'parallel-kitchens',
    shortDescription:
      'Dual-run galley precision engineered for effortless movement between wet and dry zones.',
    fullDescription:
      'Two opposing counter runs create the shortest, most efficient chef workflow. Perfect for narrow or enclosed kitchen footprints requiring high storage density and effortless cleaning.',
    dimensionsNote: 'Aisle clearance: 4 ft – 4.5 ft',
    imageKey: 'schematic:parallel',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-island',
    name: 'Island Kitchens',
    slug: 'island-kitchens',
    shortDescription:
      'Architectural centrepiece islands uniting culinary craft, breakfast seating, and social hosting.',
    fullDescription:
      'Designed as the sculptural heart of spacious residences, an island kitchen integrates monolithic stone prep counters, concealed bar storage, and social seating around the cook.',
    dimensionsNote: 'Recommended room size: 14 ft × 14 ft+',
    imageKey: 'islandKitchen',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'cat-straight',
    name: 'Straight Kitchens',
    slug: 'straight-kitchens',
    shortDescription:
      'Streamlined single-wall compositions tailored for studio residences and compact urban homes.',
    fullDescription:
      'Clean linear cabinetry brings calm proportion to compact footprints. Full-height overhead units and concealed appliance garages ensure zero visual clutter along one crisp wall.',
    dimensionsNote: 'Linear span: 9 ft – 14 ft',
    imageKey: 'schematic:straight',
    sortOrder: 5,
    isActive: true,
  },
  {
    id: 'cat-contemporary',
    name: 'Contemporary Kitchens',
    slug: 'contemporary-kitchens',
    shortDescription:
      'Balanced warmth pairing textured wood veneers with muted stone counters and clean hardware.',
    fullDescription:
      'Our contemporary language blends warm natural veneers, fluted glass accents, and matte neutral shutters to deliver spaces that stay timeless through evolving interior trends.',
    dimensionsNote: 'Custom tailored to site geometry',
    imageKey: 'studioCraft',
    sortOrder: 6,
    isActive: true,
  },
  {
    id: 'cat-modern-luxury',
    name: 'Modern Luxury Kitchens',
    slug: 'modern-luxury-kitchens',
    shortDescription:
      'Statement monolithic islands, smoked glass vitrines, and brushed champagne accents.',
    fullDescription:
      'Crafted with deep matte lacquer, integrated cove illumination, and seamless waterfall stone islands for discerning homeowners seeking architectural presence.',
    dimensionsNote: 'Bespoke architectural specification',
    imageKey: 'heroKitchen',
    sortOrder: 7,
    isActive: true,
  },
  {
    id: 'cat-minimalist',
    name: 'Minimalist Kitchens',
    slug: 'minimalist-kitchens',
    shortDescription:
      'Handleless Gola-profile cabinetry, concealed appliances, and serene monochromatic restraint.',
    fullDescription:
      'Every reveal, shadow gap, and pocket door is engineered for visual quietude. Handleless profiles and flush integrated appliances allow raw stone and matte surfaces to shine.',
    dimensionsNote: 'Custom handleless Gola architecture',
    imageKey: 'schematic:minimalist',
    sortOrder: 8,
    isActive: true,
  },
];

export interface MaterialFinishItem {
  id: string;
  name: string;
  categoryLabel: string;
  summary: string;
  characteristics: string[];
  bestSuitedFor: string;
  careNote: string;
  swatches: { name: string; hex: string }[];
}

export const MATERIALS_CATALOG: MaterialFinishItem[] = [
  {
    id: 'acrylic',
    name: 'Acrylic Finishes',
    categoryLabel: 'High-Clarity Polymer',
    summary:
      'Mirror-like depth with rich colour consistency and moisture resistance tailored for refined contemporary shutters.',
    characteristics: [
      'Deep optical clarity without surface ripple',
      'Non-porous, easy-wipe surface against Indian cooking oils',
      'UV-resistant colour stability over years of daylight exposure',
    ],
    bestSuitedFor: 'Upper wall shutters, statement pantry zones, and compact kitchens seeking natural light reflection.',
    careNote: 'Wipe with a soft damp microfiber cloth and mild neutral soap.',
    swatches: [
      { name: 'Warm Ivory', hex: '#F3EFE6' },
      { name: 'Champagne Mist', hex: '#D8CEBE' },
      { name: 'Obsidian Charcoal', hex: '#282927' },
    ],
  },
  {
    id: 'laminates',
    name: 'Laminates',
    categoryLabel: 'High-Pressure Architectural Surface',
    summary:
      'Durable everyday performance across tactile linen, stone, and solid neutral decors engineered for busy family kitchens.',
    characteristics: [
      'High scratch and impact resistance for daily prep zones',
      'Available in anti-fingerprint matte and synchronized woodgrain textures',
      'Seamless edge-banding compatibility for crisp geometry',
    ],
    bestSuitedFor: 'High-traffic base cabinets, utility areas, and modular wardrobe interiors.',
    careNote: 'Clean effortlessly with soft cotton cloth; avoid abrasive steel pads.',
    swatches: [
      { name: 'Linen Beige', hex: '#DDD4C6' },
      { name: 'Pebble Greige', hex: '#A9A195' },
      { name: 'Smoked Umber', hex: '#4D453E' },
    ],
  },
  {
    id: 'pu',
    name: 'PU Finishes',
    categoryLabel: 'Multi-Coat Polyurethane Lacquer',
    summary:
      'Bespoke spray-applied lacquer allowing routed grooves, fluted profiles, and seamless wraparound edges in custom hues.',
    characteristics: [
      'Zero visible edge joints around shutter perimeters',
      'Supports fluted, chamfered, and classic bevelled shutter profiles',
      'Available in dead-flat matte or satin sheen',
    ],
    bestSuitedFor: 'Bespoke architectural shutters, island panelling, and custom wardrobe facades.',
    careNote: 'Dust with dry microfiber; blot spills promptly with damp cloth.',
    swatches: [
      { name: 'Alabaster Satin', hex: '#EFEBE2' },
      { name: 'Sandstone Taupe', hex: '#C6B9A6' },
      { name: 'Graphite Matte', hex: '#323330' },
    ],
  },
  {
    id: 'matte',
    name: 'Matte Finishes',
    categoryLabel: 'Velvet Low-Reflectance',
    summary:
      'Soft, non-reflective surfaces that absorb harsh glare and anchor the kitchen with calm architectural warmth.',
    characteristics: [
      'Low light-reflectance rating for restful visual balance',
      'Silky tactile feel engineered to resist smudge marks',
      'Pairs effortlessly with veined marble and brushed brass',
    ],
    bestSuitedFor: 'Minimalist handleless kitchens and sunlit residences.',
    careNote: 'Use diluted mild detergent and dry immediately with a lint-free towel.',
    swatches: [
      { name: 'Chalk White', hex: '#F6F4EF' },
      { name: 'Cashmere Beige', hex: '#D4C8B8' },
      { name: 'Deep Charcoal', hex: '#20211F' },
    ],
  },
  {
    id: 'gloss',
    name: 'Gloss Finishes',
    categoryLabel: 'Luminous Reflective',
    summary:
      'Crisp reflective surfaces that amplify spatial volume and brighten narrower apartment layouts.',
    characteristics: [
      'Reflects ambient and task lighting across the room',
      'Smooth sealed surface prevents spice stain absorption',
      'Creates dynamic contrast when paired with matte base units',
    ],
    bestSuitedFor: 'Parallel and straight kitchens where light amplification enhances perceived width.',
    careNote: 'Wipe gently in straight strokes using clean microfiber.',
    swatches: [
      { name: 'Porcelain Pearl', hex: '#FAF8F4' },
      { name: 'Soft Champagne', hex: '#C8B48E' },
      { name: 'Espresso Lacquer', hex: '#382E28' },
    ],
  },
  {
    id: 'wooden',
    name: 'Wooden Textures',
    categoryLabel: 'Natural Veneers & Fluted Timber',
    summary:
      'Organic grain movement in smoked oak, American walnut, and fluted slats bringing tactile warmth to minimal geometry.',
    characteristics: [
      'Book-matched vertical grain continuity across tall units',
      'Vertical fluting adds sculptural shadow rhythm',
      'Protected with clear matte sealants for kitchen durability',
    ],
    bestSuitedFor: 'Tall pantry towers, open display niches, island cladding, and walk-in wardrobes.',
    careNote: 'Wipe along the grain with a slightly damp cloth and dry promptly.',
    swatches: [
      { name: 'Natural White Oak', hex: '#B99A73' },
      { name: 'Warm Walnut', hex: '#7A563C' },
      { name: 'Smoked Ash', hex: '#4A3B31' },
    ],
  },
  {
    id: 'countertops',
    name: 'Countertop Options',
    categoryLabel: 'Engineered Quartz & Natural Stone',
    summary:
      'Non-porous quartz, sintered porcelain slabs, and honed stone surfaces built for heavy daily preparation and visual continuity.',
    characteristics: [
      'Stain-resistant against turmeric, coffee, and citrus acids',
      'Seamless mitred waterfall edges for island monoliths',
      'Matching full-height backsplashes without grout lines',
    ],
    bestSuitedFor: 'Primary prep counters, hob zones, waterfall islands, and backsplashes.',
    careNote: 'Use trivets for extreme cookware heat and wipe daily with mild pH-neutral cleaner.',
    swatches: [
      { name: 'Honed Travertine', hex: '#E3D8C8' },
      { name: 'Calacatta Vein', hex: '#F3F1EC' },
      { name: 'Pietra Grey', hex: '#545350' },
    ],
  },
  {
    id: 'hardware',
    name: 'Kitchen Hardware',
    categoryLabel: 'Precision Motion & Profile Systems',
    summary:
      'Soft-close tandem drawers, corner magic-pull systems, recessed Gola profiles, and brushed champagne handles designed for silent motion.',
    characteristics: [
      'Full-extension soft-close drawer channels for effortless access',
      'Pull-out tall larders and blind-corner optimizers',
      'Anodized aluminium Gola and slim architectural handles',
    ],
    bestSuitedFor: 'Every drawer bank, corner cabinet, tall pantry, and integrated wardrobe system.',
    careNote: 'Keep tracks clear of dry crumbs and wipe aluminium profiles with dry cloth.',
    swatches: [
      { name: 'Champagne Gold', hex: '#B89B68' },
      { name: 'Brushed Bronze', hex: '#6F5E4B' },
      { name: 'Anodized Charcoal', hex: '#242523' },
    ],
  },
];

export const WHY_REFLECTION_BENEFITS = [
  {
    number: '01',
    title: 'Thoughtful custom designs',
    description:
      'Every kitchen and wardrobe begins with how your household cooks, gathers, and stores—never a copy-paste template.',
  },
  {
    number: '02',
    title: 'Space-efficient planning',
    description:
      'Disciplined work-triangle proportions, corner optimizers, and vertical storage make compact and expansive footprints feel effortless.',
  },
  {
    number: '03',
    title: 'Quality materials',
    description:
      'Carefully selected moisture-resistant boards, engineered countertops, and solid architectural hardware chosen for daily Indian cooking.',
  },
  {
    number: '04',
    title: 'Elegant finishes',
    description:
      'From velvet matte lacquer to fluted walnut veneers and champagne aluminium profiles, surfaces are curated to age gracefully.',
  },
  {
    number: '05',
    title: 'Functional storage',
    description:
      'Cutlery organisers, deep pot drawers, tall pantry pull-outs, and concealed appliance bays keep countertops calm and uncluttered.',
  },
  {
    number: '06',
    title: 'Personalised consultations',
    description:
      'Direct one-on-one sessions with our Kanpur design team covering layout options, tactile finish samples, and transparent planning.',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹4 Lakhs',
  '₹4 Lakhs – ₹8 Lakhs',
  '₹8 Lakhs – ₹15 Lakhs',
  '₹15 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs+',
];

export const KITCHEN_TYPE_OPTIONS = [
  'L-Shaped Kitchen',
  'U-Shaped Kitchen',
  'Parallel Kitchen',
  'Island Kitchen',
  'Straight Kitchen',
  'Contemporary Kitchen',
  'Modern Luxury Kitchen',
  'Minimalist Kitchen',
  'Modular Wardrobe',
  'Living Room & TV Unit',
  'Dining & Crockery Unit',
  'Lounge & Feature Wall',
  'Complete Home Interiors',
];

export const IIT_KANPUR_PROJECT: ProjectRecord = {
  id: 'iit-kanpur-conference-suite',
  title: 'IIT Kanpur — Institutional Conference Suite',
  kitchenType: 'Institutional Interiors',
  designStyle: 'Contemporary Architectural',
  location: 'IIT Kanpur, Uttar Pradesh',
  materials: [
    'Monolithic White Solid Surface',
    'Fluted Warm-Wood Panelling',
    'Dark Walnut Perimeter Cladding',
    'Acoustic Modular Ceiling',
  ],
  description:
    'We are honoured to have executed this bespoke institutional conference interior at the Indian Institute of Technology Kanpur—one of India’s premier centres of engineering, research, and excellence. Featuring a crisp monolithic white U-shaped boardroom table, full-height vertical fluted warm-wood feature panelling, and dark walnut wall cladding, the installation reflects the discipline, finish precision, and reliability that guide every REFLECTION commission.',
  imageUrls: ['/assets/aistudio/WhatsApp_Image_2026-12-27_at_17.58.16_069e12f2.jpeg'],
  featured: true,
};
