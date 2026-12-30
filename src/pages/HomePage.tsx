import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { MaterialsShowcase } from '../components/MaterialsShowcase';
import { ProjectCard, ProjectLightbox } from '../components/ProjectLightbox';
import { formatWhatsAppUrl } from '../components/WhatsAppWidget';
import { CONCEPT_IMAGES, IIT_KANPUR_PROJECT, WHY_REFLECTION_BENEFITS } from '../data/defaults';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute, ProjectRecord } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectInteriorForEnquiry?: (interiorType: string) => void;
}

interface CommonInteriorCard {
  num: string;
  title: string;
  specLine: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
  route: PageRoute;
  enquiryType?: string;
  openInModal?: boolean;
  fullDetails?: string;
  highlights?: string[];
  modalEnquiryLabel?: string;
}

const COMMON_INTERIORS_SHOWCASE: CommonInteriorCard[] = [
  {
    num: '01',
    title: 'Modular Kitchens',
    specLine: 'L-Shaped · Island · Parallel · Handleless Gola',
    description:
      'Ergonomic cooking architectures crafted in high-clarity acrylic, PU lacquer, and quartz.',
    image: '/assets/aistudio/Wider_Modern_Cream_and_Brown_Kitchen_49a82b6a.png',
    alt: 'Wide modern L-shaped modular kitchen with cream glossy upper cabinets, warm brown base units, illuminated black-framed glass wall cabinets, and veined marble backsplash',
    spanClass: 'lg:col-span-7',
    route: '/kitchen-collections',
    openInModal: true,
    fullDetails:
      'A spacious L-shaped modular kitchen balancing glossy cream upper cabinetry with warm taupe-brown base drawers, recessed black-framed glass storage, and seamless veined marble surfaces.',
    highlights: [
      'Two-tone high-clarity cream & warm brown shutter finish',
      'Illuminated black-framed glass cabinets & warm wood accent niche',
      'Full-height veined marble backsplash with white quartz counter & under-cabinet lighting',
    ],
    modalEnquiryLabel: 'L-Shaped Kitchen',
  },
  {
    num: '02',
    title: 'Modular Wardrobes',
    specLine: 'Walk-In Suites · Sliding & Hinged · Sensor Lighting',
    description:
      'Floor-to-ceiling tinted glass and walnut wardrobe systems with bespoke internal organisers.',
    image: '/assets/aistudio/Modern_Mauve_Ribbed_Wardrobe_Interior_f88b6734.png',
    alt: 'Floor-to-ceiling modern mauve modular wardrobe combining smooth matte and ribbed fluted sliding doors with brushed brass recessed handles and overhead loft cabinets',
    spanClass: 'lg:col-span-5',
    route: '/wardrobes',
    openInModal: true,
    fullDetails:
      'A floor-to-ceiling sliding wardrobe finished in muted dusty mauve, pairing smooth matte shutters with vertically ribbed fluted panels, brushed brass recessed pulls, and matching overhead loft cabinets.',
    highlights: [
      'Dual-texture matte smooth & vertically ribbed fluted sliding doors',
      'Brushed brass recessed sliding pulls & matching loft handles',
      'Full-height overhead loft storage maximising bedroom wall volume',
    ],
    modalEnquiryLabel: 'Modular Wardrobe',
  },
  {
    num: '03',
    title: 'Living Rooms',
    specLine: 'Custom Seating · Wall Panelling · Warm Lighting',
    description:
      'Channel-tufted beige seating, brushed brass accents, and warm drapery crafted for refined hosting.',
    image: '/assets/aistudio/Luxurious_Beige_and_Gold_Living_Room_9e0e84b1.png',
    alt: 'Luxurious beige and gold living room featuring a channel-tufted sectional sofa, brass trim, black glass nesting coffee tables, and warm framed artwork',
    spanClass: 'lg:col-span-6',
    route: '/interiors',
    enquiryType: 'Living Room & TV Unit',
    openInModal: true,
    fullDetails:
      'A warm, inviting living room pairing a channel-tufted cream beige sectional sofa with brushed brass trim, black-glass nesting coffee tables, layered velvet cushions, and full-height beige drapery.',
    highlights: [
      'Custom channel-tufted L-shaped upholstery with brass inlay detailing',
      'Black-glass & brushed brass nesting centre tables over textured rug',
      'Balanced warm lighting, gallery artwork & tailored full-height drapery',
    ],
    modalEnquiryLabel: 'Living Room & TV Unit',
  },
  {
    num: '04',
    title: 'TV Consoles',
    specLine: 'Media Walls · Floating Units · Concealed Routing',
    description:
      'Sculpted entertainment walls blending fluted timber slats, dark walnut panelling, and backlit stone consoles.',
    image: '/assets/aistudio/Symmetrical_Luxe_TV_Feature_Wall_2ab40730.png',
    alt: 'Symmetrical luxury TV feature wall with fluted oak panelling, dark walnut cladding, recessed warm LED backlighting, and floating marble-top console',
    spanClass: 'lg:col-span-6',
    route: '/contact-us',
    enquiryType: 'Living Room & TV Unit',
  },
  {
    num: '05',
    title: 'Lounge & Feature Walls',
    specLine: 'Stone Cladding · Timber Panelling · Cove Ambience',
    description:
      'Full-height stone and warm walnut panelling anchoring formal living and drawing spaces.',
    image: '/assets/aistudio/aaa_9400f71e.jpg',
    alt: 'Architectural lounge interior with veined marble wall cladding and cove ceiling lighting',
    spanClass: 'lg:col-span-5',
    route: '/interiors',
    enquiryType: 'Lounge & Feature Wall',
    openInModal: true,
    fullDetails:
      'An architectural lounge framed by full-height veined marble cladding, recessed walnut display niches, layered cove ceiling lighting, and curved neutral seating designed for relaxed hosting.',
    highlights: [
      'Full-height book-matched veined marble feature wall',
      'Backlit recessed walnut shelving & linear hearth zone',
      'Warm curved cove ceiling illumination with bronze glazing',
    ],
    modalEnquiryLabel: 'Lounge & Feature Wall',
  },
  {
    num: '06',
    title: 'Compact Kitchens & Utility',
    specLine: 'Pantry Pull-Outs · Vanity Units · Smart Storage',
    description:
      'Light-reflecting champagne and matte finishes maximising utility in contemporary residences.',
    image: '/assets/aistudio/al_f341246d.jpg',
    alt: 'Warm modern wood and gold-veined marble island kitchen featuring full-height oak cabinetry, built-in ovens, backlit coffee niche, dome pendant lights, and two counter stools',
    spanClass: 'lg:col-span-7',
    route: '/modular-kitchens',
    openInModal: true,
    fullDetails:
      'A refined warm-wood and veined marble kitchen uniting full-height oak storage walls, a backlit coffee and glassware niche, stacked built-in ovens, and a waterfall island with breakfast seating.',
    highlights: [
      'Full-height natural oak cabinetry with brushed brass vertical pulls',
      'Gold-veined marble waterfall island, backsplash & integrated seating',
      'Built-in double oven tower & warm backlit coffee bar shelving',
    ],
    modalEnquiryLabel: 'Island Kitchen',
  },
];

interface HeroSlideItem {
  image: string;
  alt: string;
  headline?: string;
}

const HERO_SLIDES: HeroSlideItem[] = [
  {
    image: '/assets/aistudio/Luxury-Interiors-Living-Room-scaled_c3037074.webp',
    alt: 'Bespoke luxury living and interior showcase by REFLECTION',
  },
  {
    image: '/assets/aistudio/aaa_9400f71e.jpg',
    alt: 'Warm architectural residence interior with sculpted seating and natural stone wall',
    headline: 'CRAFTED SPACES, TIMELESS WARMTH.',
  },
  {
    image: '/assets/aistudio/aaaaaaaa_740bbaca.jfif',
    alt: 'Modern cream and walnut modular kitchen with glass tall units and island counter',
    headline: 'BESPOKE KITCHENS, TAILORED TO YOU.',
  },
  {
    image: '/assets/aistudio/ab_dcf94e3d.png',
    alt: 'Contemporary olive matte modular kitchen with illuminated fluted glass display cabinetry',
    headline: 'QUIET LUXURY IN EVERY DETAIL.',
  },
];

const SLIDE_INTERVAL_MS = 4000;
const FADE_DURATION_MS = 1200;
const HEADLINE_EXIT_MS = 220;

const INTRO_SLIDES: { image: string; alt: string; title: string; subtitle: string }[] = [
  {
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_17.58.01_-_Copy_90bb192f.jpeg',
    alt: 'Custom light grey-beige L-shaped sectional sofa and ottoman by wide sunlit windows on warm wood flooring',
    title: 'Custom Living Room Seating',
    subtitle: 'Tailored L-shaped sectional & ottoman crafted for sunlit family spaces.',
  },
  {
    image: '/assets/aistudio/Symmetrical_Luxe_TV_Feature_Wall_2ab40730.png',
    alt: 'Symmetrical luxury TV feature wall with fluted oak slats, dark walnut panelling, warm backlighting, and floating console',
    title: 'Luxe TV Feature Wall',
    subtitle: 'Fluted timber & walnut panelling with recessed warm cove lighting.',
  },
  {
    image: '/assets/aistudio/Modern_Bedroom_with_Crisp_White_Bedding_492040f7.png',
    alt: 'Modern bedroom featuring crisp white bedding, cream panelled headboard, geometric charcoal-gold wall, and wardrobe',
    title: 'Contemporary Master Bedroom',
    subtitle: 'Panelled cream headboard paired with geometric accent wall & wardrobe.',
  },
  {
    image: '/assets/aistudio/Warm_Modern_Bedroom_with_Illuminated_Wood_Details_d831377f.png',
    alt: 'Warm modern bedroom with fluted wood slats, glowing oval recessed niche, backlit oval vanity mirror, and glossy wardrobe',
    title: 'Illuminated Bedroom Suite',
    subtitle: 'Backlit fluted wood details, oval vanity mirror & integrated glossy storage.',
  },
];

export function HomePage({ onNavigate, onSelectInteriorForEnquiry }: HomePageProps) {
  const { siteSettings, projects, testimonials } = useShowroom();
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);
  const [activeInteriorCard, setActiveInteriorCard] = useState<CommonInteriorCard | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [leavingSlide, setLeavingSlide] = useState<number | null>(null);
  const [headlineSlide, setHeadlineSlide] = useState(0);
  const [headlinePhase, setHeadlinePhase] = useState<'entering' | 'exiting'>('entering');

  const [introSlide, setIntroSlide] = useState(0);
  const [introPaused, setIntroPaused] = useState(false);

  const autoTimerRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const headlineTimerRef = useRef<number | null>(null);

  // Preload all hero & intro slideshow images on mount for stutter-free first-cycle transitions
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
    INTRO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  useEffect(() => {
    if (introPaused) return;
    const timer = window.setTimeout(() => {
      setIntroSlide((prev) => (prev + 1) % INTRO_SLIDES.length);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [introSlide, introPaused]);

  useEffect(() => {
    if (!activeInteriorCard) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInteriorCard(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeInteriorCard]);

  const handlePrevIntroSlide = () => {
    setIntroSlide((prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
  };

  const handleNextIntroSlide = () => {
    setIntroSlide((prev) => (prev + 1) % INTRO_SLIDES.length);
  };

  const switchToSlide = useCallback(
    (targetIndex: number) => {
      const normalized = (targetIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeSlide) return;

      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      if (headlineTimerRef.current !== null) {
        window.clearTimeout(headlineTimerRef.current);
      }

      // Keep outgoing slide zooming smoothly throughout its 1200ms fade-out
      setLeavingSlide(activeSlide);
      setActiveSlide(normalized);

      leaveTimerRef.current = window.setTimeout(() => {
        setLeavingSlide(null);
      }, FADE_DURATION_MS + 50);

      // Smoothly exit current headline then reveal new slide headline word-by-word
      setHeadlinePhase('exiting');
      headlineTimerRef.current = window.setTimeout(() => {
        setHeadlineSlide(normalized);
        setHeadlinePhase('entering');
      }, HEADLINE_EXIT_MS);
    },
    [activeSlide]
  );

  const handlePrevSlide = useCallback(() => {
    switchToSlide(activeSlide - 1);
  }, [activeSlide, switchToSlide]);

  const handleNextSlide = useCallback(() => {
    switchToSlide(activeSlide + 1);
  }, [activeSlide, switchToSlide]);

  useEffect(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
    }
    autoTimerRef.current = window.setTimeout(() => {
      switchToSlide(activeSlide + 1);
    }, SLIDE_INTERVAL_MS);

    return () => {
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
      }
    };
  }, [activeSlide, switchToSlide]);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current !== null) window.clearTimeout(autoTimerRef.current);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
      if (headlineTimerRef.current !== null) window.clearTimeout(headlineTimerRef.current);
    };
  }, []);

  const currentHeadline =
    headlineSlide === 0
      ? siteSettings.heroHeadline
      : HERO_SLIDES[headlineSlide]?.headline || siteSettings.heroHeadline;
  const headlineWords = currentHeadline.split(/\s+/).filter(Boolean);

  const whatsappDirectUrl = formatWhatsAppUrl(
    siteSettings.whatsappNumber,
    'Hello REFLECTION Kanpur, I would like to discuss a modular kitchen or wardrobe project.'
  );

  const featuredProjects = projects.filter((p) => p.featured).length > 0
    ? projects.filter((p) => p.featured).slice(0, 6)
    : projects.slice(0, 6);

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-28 bg-[#20211F] text-[#F5F2EC] overflow-hidden">
        {/* Full-Screen Background Slideshow */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            const isLeaving = idx === leavingSlide;
            const keepZoom = isActive || isLeaving;

            return (
              <div
                key={slide.image}
                className={`hero-slide-layer absolute inset-0 ${
                  isActive ? 'opacity-100 z-[2]' : isLeaving ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    keepZoom ? 'hero-slide-zoom-active' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] bg-gradient-to-t from-[#20211F]/88 via-[#20211F]/45 to-[#20211F]/35"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="flex-1 min-w-0 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B89B68] animate-editorial-in">
              REFLECTION · Kanpur, Uttar Pradesh
            </p>

            <h1
              key={`slide-heading-${headlineSlide}`}
              className="w-[1500px] font-serif text-[clamp(1.6rem,2.65vw,2.55rem)] leading-[1.15] tracking-tight text-white lg:whitespace-nowrap"
            >
              {headlineWords.map((word, wordIdx) => (
                <span
                  key={`${headlineSlide}-${wordIdx}-${word}`}
                  style={
                    headlinePhase === 'entering'
                      ? { animationDelay: `${wordIdx * 65}ms` }
                      : { transitionDelay: `${wordIdx * 18}ms` }
                  }
                  className={`mr-[0.26em] last:mr-0 ${
                    headlinePhase === 'entering' ? 'hero-word-enter' : 'hero-word-exit'
                  }`}
                >
                  {word}
                </span>
              ))}
            </h1>

            <p className="w-[1200px] text-base sm:text-lg text-[#F5F2EC]/88 leading-relaxed animate-editorial-in-delay-2">
              {siteSettings.heroSubheading}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4 animate-editorial-in-delay-2">
              <button
                type="button"
                onClick={() => onNavigate('/kitchen-collections')}
                className="px-7 py-4 bg-[#F5F2EC] text-[#20211F] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B89B68] transition-colors whitespace-nowrap"
              >
                Explore Our Kitchens
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                className="px-7 py-4 border border-[#F5F2EC]/70 text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F5F2EC] hover:text-[#20211F] transition-colors whitespace-nowrap"
              >
                Book a Free Consultation
              </button>
            </div>
          </div>

          {/* Slideshow Controls & Counter */}
          <div className="flex items-center gap-4 self-start lg:self-end shrink-0">
            <span
              aria-live="polite"
              className="text-xs tracking-[0.22em] text-[#F5F2EC]/90 tabular-nums font-medium whitespace-nowrap"
            >
              {String(activeSlide + 1).padStart(2, '0')} /{' '}
              {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
                className="w-11 h-11 border border-[#F5F2EC]/40 bg-[#20211F]/40 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] hover:border-[#B89B68] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next slide"
                className="w-11 h-11 border border-[#F5F2EC]/40 bg-[#20211F]/40 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] hover:border-[#B89B68] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. Brand Introduction */}
      <section className="py-20 sm:py-28 bg-[#F5F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div
              onMouseEnter={() => setIntroPaused(true)}
              onMouseLeave={() => setIntroPaused(false)}
              className="lg:col-span-6 relative min-h-[360px] lg:min-h-[500px] overflow-hidden bg-[#DCD3C5]/50 border border-[#DCD3C5] group"
              aria-roledescription="carousel"
              aria-label="REFLECTION studio showcase slideshow"
            >
              {INTRO_SLIDES.map((slide, idx) => {
                const isActive = idx === introSlide;
                return (
                  <img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.alt}
                    aria-hidden={!isActive}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                      isActive ? 'opacity-100 scale-100 z-[1]' : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-36 bg-gradient-to-t from-[#20211F]/86 via-[#20211F]/48 to-transparent" />

              <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-5 z-[3] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div
                  key={`intro-text-${introSlide}`}
                  className="min-w-0 space-y-1 animate-editorial-in"
                >
                  <p className="font-serif text-lg sm:text-xl text-white leading-snug">
                    {INTRO_SLIDES[introSlide].title}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#F5F2EC]/88 leading-snug max-w-md">
                    {INTRO_SLIDES[introSlide].subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end">
                  <span
                    aria-live="polite"
                    className="text-[11px] tracking-[0.2em] text-[#F5F2EC]/90 tabular-nums mr-1 whitespace-nowrap"
                  >
                    {String(introSlide + 1).padStart(2, '0')} /{' '}
                    {String(INTRO_SLIDES.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevIntroSlide}
                    aria-label="Previous studio slide"
                    className="w-9 h-9 sm:w-10 sm:h-10 border border-[#F5F2EC]/45 bg-[#20211F]/55 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] hover:border-[#B89B68] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextIntroSlide}
                    aria-label="Next studio slide"
                    className="w-9 h-9 sm:w-10 sm:h-10 border border-[#F5F2EC]/45 bg-[#20211F]/55 text-[#F5F2EC] flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] hover:border-[#B89B68] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pl-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
                The Philosophy · {siteSettings.brandTagline}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#20211F] leading-[1.12]">
                {siteSettings.introHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed max-w-xl">
                {siteSettings.introBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* D. Common Interior Types */}
      <section className="py-20 sm:py-28 bg-white border-y border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 flex-1 min-w-0 max-w-none">
              <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
                Interiors &amp; Living Spaces
              </p>
              <h2
                onClick={() => onNavigate('/interiors')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('/interiors');
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative inline-block font-serif text-3xl sm:text-4xl lg:text-[2.2rem] xl:text-[2.75rem] leading-[1.14] text-[#20211F] lg:whitespace-nowrap [text-wrap:initial] cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#967741] hover:translate-x-1 active:scale-[0.985] active:text-[#B89B68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68]"
              >
                <span className="relative z-[1]">Bespoke interiors crafted for every room.</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 -bottom-1 h-[2px] bg-[#B89B68] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-active:scale-x-100 group-active:bg-[#967741]"
                />
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
            {COMMON_INTERIORS_SHOWCASE.map((item) => {
              const handleCardAction = () => {
                if (item.openInModal) {
                  setActiveInteriorCard(item);
                } else if (item.enquiryType && onSelectInteriorForEnquiry) {
                  onSelectInteriorForEnquiry(item.enquiryType);
                  onNavigate('/contact-us', 'enquiry-form');
                } else {
                  onNavigate(item.route);
                }
              };

              return (
                <article
                  key={item.num}
                  onClick={handleCardAction}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardAction();
                    }
                  }}
                  className={`${item.spanClass} group relative h-[360px] sm:h-[420px] overflow-hidden bg-[#20211F] border border-[#DCD3C5] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68]`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#20211F]/92 via-[#20211F]/38 to-[#20211F]/20 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  {/* Top quiet index */}
                  <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC]/85">
                    <span className="tabular-nums">
                      {item.num} · Design Concept
                    </span>
                    <span className="text-[#B89B68] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 inline-flex items-center gap-1.5">
                      {item.openInModal ? 'View Details' : 'Explore'} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                {/* Bottom crisp detailing with smooth upward slide on hover */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 space-y-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#B89B68]">
                    {item.specLine}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#F5F2EC]/85 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Bottom sweeping champagne accent line */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 z-20 h-[2px] bg-[#B89B68] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Featured Projects (Genuine Business Photography Only) */}
      <section className="py-20 sm:py-28 bg-[#F5F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 flex-1 min-w-0 max-w-none">
              <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
                Featured Projects
              </p>
              <h2
                onClick={() => onNavigate('/our-projects')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('/our-projects');
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative inline-block font-serif text-3xl sm:text-4xl lg:text-[2.45rem] xl:text-[2.9rem] leading-[1.14] text-[#20211F] lg:whitespace-nowrap [text-wrap:initial] cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#967741] hover:translate-x-1 active:scale-[0.985] active:text-[#B89B68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68]"
              >
                <span className="relative z-[1]">Showroom &amp; Completed Residences.</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 -bottom-1 h-[2px] bg-[#B89B68] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-active:scale-x-100 group-active:bg-[#967741]"
                />
              </h2>
              <p className="text-sm text-[#20211F]/70 max-w-2xl">
                Every photograph in this gallery represents an authentic installation photographed by
                our team—never concept renders.
              </p>
            </div>
          </div>

          {/* Prestigious Institutional Commission: IIT Kanpur */}
          <article className="group border border-[#DCD3C5] bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_18px_44px_-22px_rgba(32,33,31,0.22)] mb-10">
            <div
              onClick={() => setActiveProject(IIT_KANPUR_PROJECT)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(IIT_KANPUR_PROJECT);
                }
              }}
              aria-label="Inspect IIT Kanpur institutional conference suite photograph"
              className="lg:col-span-5 relative bg-[#20211F] aspect-[4/3] lg:aspect-auto lg:min-h-[420px] max-h-[500px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B89B68]"
            >
              <img
                src={IIT_KANPUR_PROJECT.imageUrls[0]}
                alt="Completed institutional conference suite at IIT Kanpur featuring a monolithic white U-shaped table, fluted warm-wood accent wall, and dark walnut wall cladding"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#20211F]/75 to-transparent" />
              <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.2em] text-[#E8D7B9]">
                IIT Kanpur · Authentic Installation
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#967741]">
                  Prestigious Institutional Commission
                </p>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#20211F] leading-tight transition-colors duration-300 group-hover:text-[#967741]">
                  Honoured to have worked at IIT Kanpur.
                </h3>
                <p className="text-sm sm:text-base text-[#20211F]/78 leading-relaxed max-w-2xl">
                  {IIT_KANPUR_PROJECT.description}
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-[#20211F]/60 pt-2 border-t border-[#DCD3C5]/80">
                  Materials: Monolithic White Solid Surface · Fluted Warm-Wood · Dark Walnut
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(IIT_KANPUR_PROJECT)}
                  className="px-6 py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 text-center"
                >
                  View Photograph
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/our-projects')}
                  className="group/btn px-6 py-3.5 border border-[#20211F]/30 text-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] hover:border-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 inline-flex items-center gap-2"
                >
                  Open Our Projects{' '}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </article>

          {featuredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(item) => setActiveProject(item)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* F. Materials and Finishes */}
      <section className="py-20 sm:py-28 bg-white border-y border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="space-y-3 max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Materials &amp; Finishes
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#20211F]">
              Tactile surfaces engineered to age with grace.
            </h2>
          </div>

          <MaterialsShowcase
            onBookConsultation={() => onNavigate('/contact-us', 'enquiry-form')}
          />
        </div>
      </section>

      {/* G. Why Reflection? */}
      <section className="py-20 sm:py-28 bg-[#F5F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Why Reflection?
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#20211F]">
              Six commitments behind every kitchen we craft.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DCD3C5]">
            {WHY_REFLECTION_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="group p-8 sm:p-10 bg-white border-r border-b border-[#DCD3C5] space-y-4 transition-all duration-300 hover:bg-[#FAF8F4] hover:shadow-[inset_0_2px_0_0_#B89B68]"
              >
                <span className="text-xs tracking-[0.18em] text-[#967741] tabular-nums block transition-transform duration-300 group-hover:translate-x-0.5">
                  {benefit.number}
                </span>
                <h3 className="font-serif text-2xl text-[#20211F] capitalize transition-colors duration-300 group-hover:text-[#967741]">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#20211F]/75 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Customer Testimonials (Genuine Admin-Curated Reviews Only) */}
      <section className="py-20 sm:py-28 bg-white border-t border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Client Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#20211F]">
              Reflections from Kanpur homeowners.
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="border border-[#DCD3C5] bg-[#F5F2EC]/45 p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.16)]"
                >
                  <p className="font-serif text-lg text-[#20211F] leading-relaxed italic">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#DCD3C5] flex items-center gap-4">
                    {item.photoUrl && (
                      <img
                        src={item.photoUrl}
                        alt={item.customerName}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 object-cover rounded-full border border-[#DCD3C5]"
                      />
                    )}
                    <div>
                      <div className="text-sm font-semibold text-[#20211F]">
                        {item.customerName}
                      </div>
                      <div className="text-xs text-[#20211F]/65">
                        {item.projectType} · {item.location}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="border border-[#DCD3C5] bg-[#F5F2EC]/55 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-serif text-2xl text-[#20211F]">
                  Verified homeowner reviews are published directly by our showroom.
                </h3>
                <p className="text-sm text-[#20211F]/75 leading-relaxed">
                  We publish only genuine client feedback collected after project completion. Speak
                  with our showroom consultants in Kanpur to review completed handover references.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                className="px-6 py-3.5 border border-[#20211F] text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap hover:bg-[#20211F] hover:text-[#F5F2EC] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                Speak With Our Team
              </button>
            </div>
          )}
        </div>
      </section>

      {/* I. Final CTA */}
      <section className="py-24 sm:py-32 bg-[#20211F] text-[#F5F2EC]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B89B68]">
            Begin Your Project
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            {siteSettings.ctaHeadline}
          </h2>
          <p className="text-base sm:text-lg text-[#DCD3C5]/85 max-w-xl mx-auto">
            {siteSettings.ctaSubtext}
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact-us', 'enquiry-form')}
              className="px-8 py-4 bg-[#B89B68] text-[#20211F] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#F5F2EC] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 whitespace-nowrap"
            >
              Talk to Our Designer
            </button>
            {whatsappDirectUrl ? (
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-[#F5F2EC]/60 text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 hover:bg-[#F5F2EC] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                className="px-8 py-4 border border-[#F5F2EC]/60 text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 hover:bg-[#F5F2EC] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </button>
            )}
          </div>
        </div>
      </section>

      <ProjectLightbox project={activeProject} onClose={() => setActiveProject(null)} />

      {/* Zoomed Showcase Image & Information Modal */}
      {activeInteriorCard && (
        <div
          className="fixed inset-0 z-50 bg-[#20211F]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeInteriorCard.title}
          onClick={() => setActiveInteriorCard(null)}
        >
          <div
            className="bg-[#F5F2EC] text-[#20211F] max-w-6xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 border border-[#DCD3C5] animate-editorial-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Zoomed Image Pane */}
            <div className="lg:col-span-7 relative bg-[#20211F] min-h-[280px] sm:min-h-[400px] lg:min-h-[540px] overflow-hidden">
              <img
                src={activeInteriorCard.image}
                alt={activeInteriorCard.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>

            {/* Information & Enquiry Actions */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between relative bg-[#F5F2EC]">
              <button
                type="button"
                onClick={() => setActiveInteriorCard(null)}
                aria-label="Close preview"
                className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#20211F]/70 hover:text-[#20211F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5 pt-2">
                <div className="space-y-2 border-b border-[#DCD3C5] pb-5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#967741]">
                    {activeInteriorCard.num} · {activeInteriorCard.specLine}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F] leading-tight">
                    {activeInteriorCard.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#20211F]/80 leading-relaxed">
                  {activeInteriorCard.fullDetails || activeInteriorCard.description}
                </p>

                {activeInteriorCard.highlights && activeInteriorCard.highlights.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#967741]">
                      Key Details
                    </p>
                    <ul className="space-y-2 text-sm text-[#20211F]/82">
                      {activeInteriorCard.highlights.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#B89B68] shrink-0"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-8 mt-8 border-t border-[#DCD3C5] flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const enquiryLabel =
                      activeInteriorCard.modalEnquiryLabel ||
                      activeInteriorCard.enquiryType ||
                      activeInteriorCard.title;
                    setActiveInteriorCard(null);
                    if (onSelectInteriorForEnquiry) {
                      onSelectInteriorForEnquiry(enquiryLabel);
                    }
                    onNavigate('/contact-us', 'enquiry-form');
                  }}
                  className="w-full py-3.5 px-6 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B89B68] hover:text-[#20211F] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Enquire Now <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetRoute = activeInteriorCard.route;
                    setActiveInteriorCard(null);
                    onNavigate(targetRoute);
                  }}
                  className="w-full py-3.5 px-6 border border-[#20211F]/25 text-[#20211F] text-xs uppercase tracking-[0.16em] hover:border-[#20211F] transition-colors whitespace-nowrap"
                >
                  {activeInteriorCard.route === '/kitchen-collections'
                    ? 'Explore Kitchen Collections'
                    : activeInteriorCard.route === '/modular-kitchens'
                      ? 'Explore Modular Kitchens'
                      : activeInteriorCard.route === '/wardrobes'
                        ? 'Explore Wardrobes'
                        : activeInteriorCard.route === '/interiors'
                          ? 'Explore Interiors'
                          : 'View Full Collection'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
