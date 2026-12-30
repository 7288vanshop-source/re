import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface InteriorsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectInteriorForEnquiry?: (interiorType: string) => void;
}

type InteriorCategory =
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Modular Kitchens'
  | 'Dining Rooms'
  | 'Bathrooms'
  | 'Home Offices'
  | 'Luxury Apartments'
  | 'Contemporary Homes';

interface MaterialSwatch {
  name: string;
  hex: string;
}

interface InteriorDesignItem {
  id: string;
  index: string;
  title: string;
  category: InteriorCategory;
  styleNote: string;
  image: string;
  alt: string;
  gridSpan: string;
  aspectClass: string;
  summary: string;
  details: string[];
  palette: MaterialSwatch[];
  enquiryLabel: string;
}

const INTERIOR_CATEGORIES: ('All' | InteriorCategory)[] = [
  'All',
  'Living Rooms',
  'Bedrooms',
  'Modular Kitchens',
  'Dining Rooms',
  'Bathrooms',
  'Home Offices',
  'Luxury Apartments',
  'Contemporary Homes',
];

const HERO_IMAGE = '/src/assets/images/interior_hero_banner_1798126727314.jpg';

const INTERIOR_DESIGNS: InteriorDesignItem[] = [
  {
    id: 'solis-living-pavilion',
    index: '01',
    title: 'Solis Courtyard Living',
    category: 'Living Rooms',
    styleNote: 'Warm Minimalist',
    image: HERO_IMAGE,
    alt: 'Open-plan living room with curved cream boucle sofa, limewash plaster walls, fluted walnut panelling, and sunlit travertine table',
    gridSpan: 'md:col-span-2 lg:col-span-7',
    aspectClass: 'aspect-[16/10] lg:aspect-[16/11]',
    summary:
      'An expansive sunlit lounge wrapped in hand-trowelled beige limewash plaster, curved cream bouclé seating, and floor-to-ceiling fluted walnut millwork opening softly toward the garden.',
    details: [
      'Hand-finished limewash plaster walls & ceiling',
      'Curved ivory bouclé sofa with organic travertine coffee table',
      'Full-height acoustic fluted walnut storage wall',
    ],
    palette: [
      { name: 'Cream Bouclé', hex: '#F3EEE4' },
      { name: 'Warm Beige', hex: '#DCD2C2' },
      { name: 'American Walnut', hex: '#634735' },
    ],
    enquiryLabel: 'Living Room & TV Unit',
  },
  {
    id: 'serene-walnut-suite',
    index: '02',
    title: 'Sora Master Sanctuary',
    category: 'Bedrooms',
    styleNote: 'Quiet Luxury',
    image: '/src/assets/images/interior_bedroom_suite_1798126727872.jpg',
    alt: 'Serene master bedroom with vertical fluted walnut headboard wall, oatmeal linen bedding, taupe bench, and travertine bedside table',
    gridSpan: 'md:col-span-1 lg:col-span-5',
    aspectClass: 'aspect-[3/4]',
    summary:
      'Vertical walnut slats anchor a serene resting sanctuary layered with raw oatmeal linens, sheer daylight drapery, and a monolithic honed travertine bedside table.',
    details: [
      'Floor-to-ceiling vertical fluted walnut headboard cladding',
      'Layered natural cream & oatmeal linen upholstery',
      'Sculpted travertine side table with alabaster lamp',
    ],
    palette: [
      { name: 'Soft Ivory', hex: '#F7F4EE' },
      { name: 'Oatmeal Taupe', hex: '#B9A998' },
      { name: 'Smoked Walnut', hex: '#543D2F' },
    ],
    enquiryLabel: 'Modular Wardrobe',
  },
  {
    id: 'alabaster-dining-salon',
    index: '03',
    title: 'Veranda Oval Dining',
    category: 'Dining Rooms',
    styleNote: 'Architectural Craft',
    image: '/src/assets/images/interior_dining_room_1798126728432.jpg',
    alt: 'Intimate luxury dining room with oval smoked walnut table, curved taupe dining chairs, arched plaster niche, and alabaster pendant',
    gridSpan: 'md:col-span-1 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    summary:
      'An intimate gathering room centred around an oval smoked walnut table, curved taupe dining armchairs, and a recessed arched plaster niche displaying hand-thrown stoneware.',
    details: [
      'Custom oval smoked walnut dining table for eight',
      'Arched recessed display alcove with warm grazing light',
      'Sculptural alabaster suspension pendant & limestone floor',
    ],
    palette: [
      { name: 'Warm Cream', hex: '#F1ECE3' },
      { name: 'Muted Taupe', hex: '#9A8A7B' },
      { name: 'Deep Walnut', hex: '#4C3629' },
    ],
    enquiryLabel: 'Dining & Crockery Unit',
  },
  {
    id: 'travertine-culinary-atelier',
    index: '04',
    title: 'Atelier Monolith Kitchen',
    category: 'Modular Kitchens',
    styleNote: 'Modern Architectural',
    image: '/src/assets/images/hero_luxury_kitchen_1797429121962.jpg',
    alt: 'Luxury modular kitchen with deep charcoal matte cabinetry, fluted walnut tall units, and monolithic honed travertine waterfall island',
    gridSpan: 'md:col-span-2 lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    summary:
      'Precision handleless cabinetry meets organic stone in this modular culinary studio—pairing velvet charcoal base units and fluted walnut pantry towers with a honed travertine island.',
    details: [
      'Monolithic travertine waterfall preparation island',
      'Fluted walnut tall appliance & pantry wall',
      'Concealed warm under-cabinet cove lighting & brass tapware',
    ],
    palette: [
      { name: 'Honed Travertine', hex: '#DDD2C0' },
      { name: 'Espresso Walnut', hex: '#5A3E2D' },
      { name: 'Deep Charcoal', hex: '#262725' },
    ],
    enquiryLabel: 'Island Kitchen',
  },
  {
    id: 'aurelia-spa-sanctuary',
    index: '05',
    title: 'Cove Travertine Bath',
    category: 'Bathrooms',
    styleNote: 'Minimalist Spa',
    image: '/src/assets/images/interior_spa_bathroom_1798126726671.jpg',
    alt: 'Minimalist luxury spa bathroom with floating travertine double vanity, fluted walnut drawers, arched backlit mirror, and soaking tub',
    gridSpan: 'md:col-span-1 lg:col-span-5',
    aspectClass: 'aspect-[3/4]',
    summary:
      'Soft overhead daylight washes over seamless ivory plaster and a floating travertine double vanity detailed with fluted walnut drawers and brushed champagne wall fixtures.',
    details: [
      'Floating honed travertine double basin with concealed drains',
      'Warm backlit arched vanity mirror & matte plaster walls',
      'Freestanding cream soaking tub beside courtyard glass',
    ],
    palette: [
      { name: 'Alabaster Ivory', hex: '#F6F2EA' },
      { name: 'Sandstone Beige', hex: '#D6C8B6' },
      { name: 'Fluted Walnut', hex: '#684B37' },
    ],
    enquiryLabel: 'Complete Home Interiors',
  },
  {
    id: 'walnut-private-study',
    index: '06',
    title: 'Quiet Timber Study',
    category: 'Home Offices',
    styleNote: 'Tailored Minimalism',
    image: '/src/assets/images/interior_home_office_1798126728305.jpg',
    alt: 'Luxury minimalist home office featuring bespoke floor-to-ceiling walnut shelving, recessed warm LED light, and travertine executive desk',
    gridSpan: 'md:col-span-1 lg:col-span-7',
    aspectClass: 'aspect-[4/3]',
    summary:
      'A calm private study defined by floor-to-ceiling backlit walnut bookcases, a sculptural stone-and-timber desk, and sheer linen framing natural garden views.',
    details: [
      'Full-height walnut joinery with recessed linear LED shelves',
      'Monolithic travertine executive desk with walnut spine',
      'Integrated window bench seating for quiet reading',
    ],
    palette: [
      { name: 'Linen Cream', hex: '#EFE9DE' },
      { name: 'Warm Taupe', hex: '#8F8071' },
      { name: 'Rich Walnut', hex: '#583F30' },
    ],
    enquiryLabel: 'Complete Home Interiors',
  },
  {
    id: 'skyline-marble-apartment',
    index: '07',
    title: 'Aurelia Sky Residence',
    category: 'Luxury Apartments',
    styleNote: 'Refined Urban Living',
    image: '/assets/aistudio/aaa_9400f71e.jpg',
    alt: 'Luxury apartment lounge with veined marble feature wall, curved beige sectional sofa, sculpted walnut coffee table, and cove ceiling',
    gridSpan: 'md:col-span-2 lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    summary:
      'Elevated apartment living uniting a book-matched marble hearth wall, recessed bronze shelving, organic walnut furniture, and panoramic terrace glazing.',
    details: [
      'Full-height book-matched veined marble feature wall',
      'Layered cove ceiling lighting & warm timber niches',
      'Sculpted organic walnut coffee table with curved seating',
    ],
    palette: [
      { name: 'Veined Ivory', hex: '#F0ECE5' },
      { name: 'Canyon Taupe', hex: '#9D8876' },
      { name: 'Dark Walnut', hex: '#3E2E24' },
    ],
    enquiryLabel: 'Lounge & Feature Wall',
  },
  {
    id: 'gallery-double-height-home',
    index: '08',
    title: 'Casa Limestone Villa',
    category: 'Contemporary Homes',
    styleNote: 'Architectural Residence',
    image: '/src/assets/images/interior_contemporary_home_1798126730475.jpg',
    alt: 'Contemporary double-height residence featuring sculpted walnut staircase, limestone hearth, beige plaster walls, and bronze-framed windows',
    gridSpan: 'md:col-span-1 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Double-height serenity pairing a sweeping sculpted walnut-and-glass staircase with a rough-hewn limestone fireplace hearth and warm beige textured plaster.',
    details: [
      'Sculpted cantilevered walnut staircase with glass balustrade',
      'Architectural double-height limestone hearth & chimney breast',
      'Seamless indoor-outdoor bronze glazing across both levels',
    ],
    palette: [
      { name: 'Limestone Cream', hex: '#EBE3D5' },
      { name: 'Warm Plaster', hex: '#C6B8A3' },
      { name: 'Walnut Timber', hex: '#5E4332' },
    ],
    enquiryLabel: 'Complete Home Interiors',
  },
  {
    id: 'champagne-lshape-kitchen',
    index: '09',
    title: 'Champagne L-Line Kitchen',
    category: 'Modular Kitchens',
    styleNote: 'Warm Minimalist',
    image: '/src/assets/images/collection_lshape_kitchen_1797429122229.jpg',
    alt: 'L-shaped modular kitchen in soft beige and champagne matte handleless cabinetry with veined stone backsplash',
    gridSpan: 'md:col-span-1 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Calm champagne matte handleless cabinetry paired with seamless veined stone splashbacks and warm linear illumination.',
    details: [
      'Full handleless matte lacquer finish in warm beige',
      'Book-matched stone countertop & full-height backsplash',
      'Integrated appliance tower with soft-close storage',
    ],
    palette: [
      { name: 'Porcelain Cream', hex: '#F4F1EB' },
      { name: 'Champagne Taupe', hex: '#C4B39D' },
      { name: 'Walnut Stool', hex: '#5D4435' },
    ],
    enquiryLabel: 'L-Shaped Kitchen',
  },
  {
    id: 'chandelier-drawing-room',
    index: '10',
    title: 'Heritage Salon Lounge',
    category: 'Living Rooms',
    styleNote: 'Soft Contemporary',
    image: '/assets/aistudio/Luxury-Interiors-Living-Room-scaled_c3037074.webp',
    alt: 'Contemporary luxury living room with illuminated shelving display, tufted taupe ottoman, warm beige drapery, and brass chandelier',
    gridSpan: 'md:col-span-1 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Balanced hospitality warmth featuring tailored illuminated shelving, layered cream drapery, and refined taupe seating.',
    details: [
      'Built-in backlit display shelving flanking media wall',
      'Layered sheer ivory & warm gold-taupe drapery',
      'Cohesive cream, taupe, and brushed brass material story',
    ],
    palette: [
      { name: 'Warm Ivory', hex: '#F1EAE0' },
      { name: 'Suede Taupe', hex: '#A59584' },
      { name: 'Brushed Brass', hex: '#B89B68' },
    ],
    enquiryLabel: 'Living Room & TV Unit',
  },
  {
    id: 'bronze-wardrobe-apartment',
    index: '11',
    title: 'Bronze Suite Dressing',
    category: 'Luxury Apartments',
    styleNote: 'Bespoke Joinery',
    image: '/src/assets/images/wardrobe_walkin_closet_1797429122388.jpg',
    alt: 'Luxury walk-in wardrobe suite with smoked bronze glass doors, warm walnut shelving, and ivory island drawer unit',
    gridSpan: 'md:col-span-1 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Floor-to-ceiling smoked bronze glass fronts revealing illuminated walnut interiors and a tailored ivory island console.',
    details: [
      'Slim anodized frames with smoked bronze glass doors',
      'Warm linear LED shelving in rich walnut laminate',
      'Central island drawer unit with glass display trays',
    ],
    palette: [
      { name: 'Ivory Island', hex: '#EFEAE0' },
      { name: 'Smoked Taupe', hex: '#7D6E61' },
      { name: 'Warm Walnut', hex: '#4F3728' },
    ],
    enquiryLabel: 'Modular Wardrobe',
  },
];

function GalleryImage({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-[#E8E0D4] flex flex-col items-center justify-center p-6 text-center text-[#5A4232]/70 ${className}`}
      >
        <span className="font-serif text-lg">REFLECTION</span>
        <span className="text-[11px] uppercase tracking-[0.18em] mt-1">Interior Study</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function InteriorsPage({
  onNavigate,
  onSelectInteriorForEnquiry,
}: InteriorsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InteriorCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const categoryScrollRef = useRef<HTMLDivElement | null>(null);
  const categoryButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedCategoryIdx = INTERIOR_CATEGORIES.indexOf(selectedCategory);

  const scrollCategoryIntoView = (idx: number) => {
    const container = categoryScrollRef.current;
    const btn = categoryButtonRefs.current[idx];
    if (!container || !btn) return;
    const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const handleStepCategory = (direction: -1 | 1) => {
    const nextIdx =
      (selectedCategoryIdx + direction + INTERIOR_CATEGORIES.length) %
      INTERIOR_CATEGORIES.length;
    setSelectedCategory(INTERIOR_CATEGORIES[nextIdx]);
    scrollCategoryIntoView(nextIdx);
  };

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return INTERIOR_DESIGNS;
    return INTERIOR_DESIGNS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  useEffect(() => {
    setActiveIndex(null);
  }, [selectedCategory]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, filteredItems.length]);

  const handleInquireFromLightbox = (item: InteriorDesignItem) => {
    setActiveIndex(null);
    if (onSelectInteriorForEnquiry) {
      onSelectInteriorForEnquiry(item.enquiryLabel);
    }
    onNavigate('/contact-us', 'enquiry-form');
  };

  return (
    <div className="pt-[84px] sm:pt-[100px] bg-[#FAF8F4] text-[#20211F] min-h-screen">
      {/* Large Editorial Hero Banner */}
      <section className="relative h-[68vh] sm:h-[76vh] min-h-[500px] max-h-[820px] w-full overflow-hidden bg-[#3E2E24]">
        <GalleryImage
          src={HERO_IMAGE}
          alt="Luxury minimalist open-plan interior featuring warm beige plaster, cream boucle seating, and fluted walnut millwork"
          eager
          className="absolute inset-0 w-full h-full object-cover scale-[1.01] transition-transform duration-1000 ease-out"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#20211F]/80 via-[#20211F]/28 to-[#20211F]/18"
        />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end pb-14 sm:pb-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#E8D7B9] animate-editorial-in">
              Residential Monograph · Design Concepts
            </p>
            <h1 className="font-serif text-[clamp(2.75rem,6vw,5rem)] leading-[1.04] tracking-tight text-white animate-editorial-in-delay-1">
              Our Interiors
            </h1>
            <p className="text-base sm:text-xl text-[#F5F2EC]/90 leading-relaxed max-w-2xl font-light animate-editorial-in-delay-2">
              Explore thoughtfully designed spaces that blend beauty, comfort and functionality.
            </p>
          </div>
        </div>
      </section>

      {/* Curated Category Navigation Bar */}
      <section className="sticky top-[84px] sm:top-[100px] z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E3DACB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-5 py-3.5">
            <button
              type="button"
              onClick={() => handleStepCategory(-1)}
              aria-label="Previous interior category"
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center border border-[#DCD3C5] bg-[#FAF8F4] text-[#5A4232] hover:bg-[#20211F] hover:text-[#FAF8F4] hover:border-[#20211F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={categoryScrollRef}
              className="flex-1 min-w-0 overflow-x-auto no-scrollbar scroll-smooth"
            >
              <nav
                aria-label="Interior Room Categories"
                className="flex items-center gap-6 sm:gap-8 min-w-max py-0.5"
              >
                {INTERIOR_CATEGORIES.map((category, idx) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      ref={(el) => {
                        categoryButtonRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        scrollCategoryIntoView(idx);
                      }}
                      className={`relative py-1.5 text-xs uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68] ${
                        isActive
                          ? 'text-[#20211F] font-semibold'
                          : 'text-[#8F8172] hover:text-[#3E2E24]'
                      }`}
                    >
                      {category}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#5A4232] origin-left transition-transform duration-300 ease-out ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={() => handleStepCategory(1)}
              aria-label="Next interior category"
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center border border-[#DCD3C5] bg-[#FAF8F4] text-[#5A4232] hover:bg-[#20211F] hover:text-[#FAF8F4] hover:border-[#20211F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="hidden lg:inline-block pl-2 text-[11px] uppercase tracking-[0.18em] text-[#8F8172] tabular-nums whitespace-nowrap shrink-0">
              {String(filteredItems.length).padStart(2, '0')} Spaces
            </span>
          </div>
        </div>
      </section>

      {/* Magazine Editorial Masonry Grid */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Quiet palette introduction strip */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 mb-10 border-b border-[#E3DACB]">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F8172]">
                {selectedCategory === 'All' ? 'Curated Collection' : selectedCategory}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#20211F]">
                Warm beige, ivory, taupe &amp; walnut living.
              </h2>
            </div>
            <p className="text-xs text-[#8F8172] max-w-md leading-relaxed">
              Select any photograph to view material pairings, spatial details, and room notes.
              Visuals represent curated interior design concepts.
            </p>
          </div>

          <div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-7 gap-y-12 lg:gap-y-16 items-start"
          >
            {filteredItems.map((item, idx) => {
              const spanClass =
                selectedCategory === 'All'
                  ? item.gridSpan
                  : filteredItems.length === 1
                    ? 'md:col-span-2 lg:col-span-10 lg:col-start-2'
                    : 'md:col-span-1 lg:col-span-6';
              const aspectClass =
                selectedCategory === 'All'
                  ? item.aspectClass
                  : filteredItems.length === 1
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]';

              return (
                <article
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={`Explore ${item.title} — ${item.category}`}
                  className={`${spanClass} group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68]`}
                >
                  <div
                    className={`relative w-full ${aspectClass} overflow-hidden bg-[#EAE3D7] border border-[#E3DACB]/80`}
                  >
                    <GalleryImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />

                    {/* Subtle gradient reveal on hover */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#20211F]/80 via-[#20211F]/18 to-transparent opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100"
                    />

                    {/* Hover Overlay Details */}
                    <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC]/90">
                        <span className="tabular-nums">{item.index} · Editorial Concept</span>
                        <span className="inline-flex items-center gap-1.5 text-[#E8D7B9]">
                          View Space <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="space-y-2 translate-y-2 transition-transform duration-400 ease-out group-hover:translate-y-0">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#E8D7B9]">
                          {item.category} · {item.styleNote}
                        </p>
                        <p className="text-sm text-[#F5F2EC]/92 leading-relaxed max-w-md line-clamp-2">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quiet Magazine Caption Below Frame */}
                  <div className="pt-4 flex items-baseline justify-between gap-4 border-b border-[#E3DACB] pb-4 transition-colors duration-300 group-hover:border-[#5A4232]">
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F8172]">
                        {item.category} · {item.styleNote}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#20211F] group-hover:text-[#5A4232] transition-colors truncate">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs text-[#8F8172] tabular-nums shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#5A4232]">
                      {item.index} →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Palette Footer Strip */}
      <section className="py-16 bg-[#F2EDE4] border-t border-[#E3DACB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F8172]">
              Material Direction
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#20211F]">
              Curated tonal harmony across every room.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {[
              { name: 'Ivory', hex: '#FAF8F4' },
              { name: 'Cream', hex: '#F2EDE4' },
              { name: 'Warm Beige', hex: '#DCD2C2' },
              { name: 'Taupe', hex: '#8F8172' },
              { name: 'Walnut', hex: '#5A4232' },
            ].map((tone) => (
              <div key={tone.name} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-7 h-7 border border-[#20211F]/15"
                  style={{ backgroundColor: tone.hex }}
                />
                <span className="text-xs tracking-[0.12em] uppercase text-[#5A4232]">
                  {tone.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Editorial Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#20211F]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bg-[#FAF8F4] text-[#20211F] max-w-6xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 border border-[#E3DACB]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Large Photograph Pane */}
            <div className="lg:col-span-7 relative bg-[#20211F] min-h-[300px] sm:min-h-[420px] lg:min-h-[580px]">
              <GalleryImage
                src={activeItem.image}
                alt={activeItem.alt}
                eager
                className="w-full h-full object-cover"
              />

              {filteredItems.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous interior design"
                    className="w-11 h-11 bg-[#20211F]/78 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="px-3.5 py-1.5 bg-[#20211F]/78 text-[#F5F2EC] text-xs tracking-[0.2em] tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                    aria-label="Next interior design"
                    className="w-11 h-11 bg-[#20211F]/78 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Detail & Material Story Pane */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between relative">
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close interior preview"
                className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#5A4232] hover:text-[#20211F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 pt-3">
                <div className="space-y-2 border-b border-[#E3DACB] pb-5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8F8172]">
                    {activeItem.category} · {activeItem.styleNote}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F] leading-tight">
                    {activeItem.title}
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F8172]/85">
                    Concept Study · Not a completed client handover
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#20211F]/80 leading-relaxed">
                  {activeItem.summary}
                </p>

                <div className="space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8F8172]">
                    Architectural Highlights
                  </p>
                  <ul className="space-y-2 text-sm text-[#20211F]/82">
                    {activeItem.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#5A4232] shrink-0"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8F8172]">
                    Tonal Palette
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {activeItem.palette.map((swatch) => (
                      <div key={swatch.name} className="space-y-1.5">
                        <span
                          aria-hidden="true"
                          className="block w-full h-10 border border-[#20211F]/12"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="block text-[11px] text-[#5A4232] leading-tight">
                          {swatch.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-[#E3DACB] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleInquireFromLightbox(activeItem)}
                  className="flex-1 py-3.5 px-5 bg-[#20211F] text-[#FAF8F4] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#5A4232] transition-colors whitespace-nowrap"
                >
                  Enquire About This Style
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="py-3.5 px-5 border border-[#C9BFAF] text-[#20211F] text-xs uppercase tracking-[0.16em] hover:border-[#20211F] transition-colors whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
