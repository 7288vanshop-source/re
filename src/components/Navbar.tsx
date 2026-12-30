import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const PRIMARY_NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Interior', route: '/interiors' },
  { label: 'Our Projects', route: '/our-projects' },
  { label: 'About Us', route: '/about-reflection' },
  { label: 'Contact', route: '/contact-us' },
];

const MOBILE_EXTRA_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Modular Kitchens', route: '/modular-kitchens' },
  { label: 'Wardrobes', route: '/wardrobes' },
  { label: 'Materials & Finishes', route: '/materials-and-finishes' },
];

const TOP_FLIP_LINES = [
  'REFLECTION · Kanpur, Uttar Pradesh',
  'Where Every Kitchen Becomes a Masterpiece',
  'Bespoke Interiors · Kitchens · Wardrobes',
  'Personalised Design Consultations at Our Showroom',
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topLineIdx, setTopLineIdx] = useState(0);
  const [topLineFlipping, setTopLineFlipping] = useState(false);
  const [topHovered, setTopHovered] = useState(false);

  const isHomeHeroTop = currentRoute === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (topHovered) return;
    let flipTimer: number | null = null;
    const timer = window.setInterval(() => {
      setTopLineFlipping(true);
      flipTimer = window.setTimeout(() => {
        setTopLineIdx((prev) => (prev + 1) % TOP_FLIP_LINES.length);
        setTopLineFlipping(false);
      }, 240);
    }, 3400);

    return () => {
      window.clearInterval(timer);
      if (flipTimer !== null) window.clearTimeout(flipTimer);
    };
  }, [topHovered]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isHomeHeroTop
            ? 'bg-gradient-to-b from-[#20211F]/78 via-[#20211F]/38 to-transparent text-[#F5F2EC]'
            : 'bg-[#F5F2EC]/95 backdrop-blur-md text-[#20211F] border-b border-[#DCD3C5]'
        }`}
      >
        {/* Very-top editorial line-flipping bar */}
        <div
          onMouseEnter={() => setTopHovered(true)}
          onMouseLeave={() => setTopHovered(false)}
          onClick={() => handleLinkClick('/contact-us', 'enquiry-form')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleLinkClick('/contact-us', 'enquiry-form');
            }
          }}
          aria-label="Showroom announcement — click to book a consultation"
          className={`h-7 px-5 flex items-center justify-center overflow-hidden cursor-pointer border-b transition-colors duration-300 ${
            isHomeHeroTop
              ? 'bg-[#20211F]/65 border-[#F5F2EC]/12 text-[#DCD3C5] hover:text-[#B89B68]'
              : 'bg-[#20211F] border-[#20211F] text-[#DCD3C5] hover:text-[#B89B68]'
          }`}
        >
          <span
            key={topLineIdx}
            className={`text-[11px] uppercase tracking-[0.2em] whitespace-nowrap truncate ${
              topLineFlipping ? 'top-line-flip-out' : 'top-line-flip-in'
            }`}
          >
            {TOP_FLIP_LINES[topLineIdx]}
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark with hover highlight */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="group relative font-serif text-xl sm:text-2xl tracking-[0.22em] font-medium whitespace-nowrap shrink-0 transition-all duration-300 hover:tracking-[0.26em] hover:text-[#B89B68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68]"
          >
            REFLECTION
          </a>

          {/* Zone 2: Clean single-line Navigation Links with vertical line-flip + sweeping underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.06em]"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === '/interiors' &&
                  (currentRoute === '/kitchen-collections' ||
                    currentRoute === '/modular-kitchens' ||
                    currentRoute === '/wardrobes' ||
                    currentRoute === '/materials-and-finishes'));
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B68] ${
                    isActive
                      ? isHomeHeroTop
                        ? 'text-white font-medium'
                        : 'text-[#20211F] font-semibold'
                      : isHomeHeroTop
                        ? 'text-[#F5F2EC]/88 hover:text-white'
                        : 'text-[#20211F]/78 hover:text-[#20211F]'
                  }`}
                >
                  <span className="relative block overflow-hidden leading-tight">
                    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full text-[#B89B68] transition-transform duration-300 ease-out group-hover:translate-y-0"
                    >
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#B89B68] origin-left transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action with line-flip hover + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact-us', 'enquiry-form')}
              className={`group hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium whitespace-nowrap shrink-0 transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B68] ${
                isHomeHeroTop
                  ? 'bg-[#F5F2EC] text-[#20211F] hover:bg-[#B89B68] hover:text-[#20211F]'
                  : 'bg-[#20211F] text-[#F5F2EC] hover:bg-[#B89B68] hover:text-[#20211F]'
              }`}
            >
              <span className="relative block overflow-hidden leading-tight">
                <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  Book a Consultation
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
                >
                  Book a Consultation
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="group lg:hidden relative inline-flex items-center justify-center w-11 h-11 hover:text-[#B89B68] transition-colors focus-visible:outline-2 focus-visible:outline-[#B89B68]"
            >
              <span aria-hidden="true" className="relative block w-6 h-4">
                <span
                  className={`absolute left-0 top-1/2 block h-[1.5px] w-6 bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen
                      ? '-translate-y-1/2 rotate-45'
                      : '-translate-y-[7px] group-hover:-translate-y-[8px]'
                  }`}
                />
                <span
                  className={`absolute right-0 top-1/2 -translate-y-1/2 block h-[1.5px] bg-current origin-center transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen
                      ? 'w-6 opacity-0 scale-x-0'
                      : 'w-6 opacity-100 scale-x-100 group-hover:w-4'
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 block h-[1.5px] w-6 bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen
                      ? '-translate-y-1/2 -rotate-45'
                      : 'translate-y-[5.5px] group-hover:translate-y-[6.5px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        role="dialog"
        aria-modal={mobileOpen}
        aria-hidden={!mobileOpen}
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 lg:hidden transition-[visibility] duration-400 ${
          mobileOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#20211F]/60 backdrop-blur-[2px] transition-opacity duration-350 ease-out ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`absolute inset-0 bg-[#20211F] text-[#F5F2EC] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-95'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#F5F2EC]/15 pb-5 mb-8">
              <span className="font-serif text-xl tracking-[0.22em]">REFLECTION</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                tabIndex={mobileOpen ? 0 : -1}
                className="w-11 h-11 flex items-center justify-center text-[#F5F2EC] hover:text-[#B89B68] transition-all duration-300 hover:rotate-90 focus-visible:outline-2 focus-visible:outline-[#B89B68]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-2">
              {[...PRIMARY_NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item, idx) => (
                <a
                  key={item.route}
                  href={item.route}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  style={{
                    transitionDelay: mobileOpen ? `${90 + idx * 45}ms` : '0ms',
                  }}
                  className={`py-3 text-xl font-serif tracking-wide border-b border-[#F5F2EC]/10 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
                  } ${
                    currentRoute === item.route
                      ? 'text-[#B89B68]'
                      : 'text-[#F5F2EC] hover:text-[#B89B68] hover:translate-x-1.5'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div
            style={{ transitionDelay: mobileOpen ? '360ms' : '0ms' }}
            className={`pt-8 space-y-4 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => handleLinkClick('/contact-us', 'enquiry-form')}
              className="w-full py-4 bg-[#B89B68] text-[#20211F] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#F5F2EC] transition-colors"
            >
              Book a Consultation
            </button>
            <p className="text-xs text-[#F5F2EC]/60 text-center">
              Kanpur, Uttar Pradesh, India
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
