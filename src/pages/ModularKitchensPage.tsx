import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';

interface ModularKitchensPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const ARCHITECTURAL_PILLARS = [
  {
    num: '01',
    title: 'Ergonomic Work Zones',
    body: 'Every REFLECTION modular kitchen separates preparation, cooking, wet cleaning, and dry pantry storage so multiple family members can work seamlessly without crowding.',
  },
  {
    num: '02',
    title: 'Built for Indian Culinary Demands',
    body: 'Moisture-resistant carcass planning, heavy-duty pot drawers, high-suction concealed hob integration, and non-porous quartz surfaces stand up to daily Indian cooking.',
  },
  {
    num: '03',
    title: 'Precision Hardware & Joinery',
    body: 'Smooth soft-close drawer channels, corner pull-out mechanisms, and tight shutter tolerances keep cabinets quiet and aligned year after year.',
  },
  {
    num: '04',
    title: 'Layered Architectural Lighting',
    body: 'Warm under-cabinet task strips paired with illuminated bronze glass vitrines create an inviting evening ambience beyond meal prep hours.',
  },
];

export function ModularKitchensPage({ onNavigate }: ModularKitchensPageProps) {
  return (
    <div className="pt-20 bg-[#F5F2EC]">
      {/* Page Header */}
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Modular Kitchens in Kanpur
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.08]">
              Architecture crafted for everyday culinary rituals.
            </h1>
            <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed max-w-xl">
              Whether designing for a new residence in Kidwai Nagar or renovating an established
              Kanpur home, REFLECTION balances clean international proportions with practical
              storage engineered for Indian households.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                className="px-7 py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                Book a Kitchen Consultation
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/kitchen-collections')}
                className="px-7 py-4 border border-[#20211F] text-[#20211F] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#20211F] hover:text-[#F5F2EC] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                Explore 8 Layouts
              </button>
            </div>
          </div>

          <div className="group lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#DCD3C5] bg-[#DCD3C5]/40 transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_18px_44px_-22px_rgba(32,33,31,0.3)]">
            <img
              src="/assets/aistudio/Wider_Modern_Cream_and_Brown_Kitchen_49a82b6a.png"
              alt="Wide modern L-shaped modular kitchen with cream glossy upper cabinets, warm brown base units, illuminated black-framed glass wall cabinets, and veined marble backsplash"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#20211F]/70 to-transparent transition-opacity duration-500 group-hover:from-[#20211F]/80" />
            <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/90 transition-all duration-300 group-hover:text-[#E8D7B9] group-hover:translate-x-1">
              Design Concept Visualization
            </span>
          </div>
        </div>
      </section>

      {/* Four Engineering Pillars */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Planning Discipline
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F]">
              Form and function resolved in every millimetre.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARCHITECTURAL_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="group p-8 sm:p-10 border border-[#DCD3C5] bg-[#F5F2EC]/35 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.18)]"
              >
                <span className="inline-block text-xs tracking-[0.18em] text-[#967741] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                  {pillar.num}
                </span>
                <h3 className="font-serif text-2xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#20211F]/80 leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="py-16 sm:py-20 bg-[#F5F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group bg-white border border-[#DCD3C5] p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.18)]">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">Layout Systems</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                Kitchen Collections
              </h3>
              <p className="text-sm text-[#20211F]/75 leading-relaxed">
                Compare L-shaped, U-shaped, parallel, island, straight, contemporary, modern
                luxury, and minimalist kitchen configurations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/kitchen-collections')}
              className="w-fit inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#20211F] group-hover:text-[#967741] transition-colors duration-200"
            >
              Browse Collections{' '}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>

          <div className="group bg-white border border-[#DCD3C5] p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.18)]">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">Surface Library</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                Materials &amp; Finishes
              </h3>
              <p className="text-sm text-[#20211F]/75 leading-relaxed">
                Inspect acrylics, laminates, PU lacquers, matte and gloss surfaces, wood veneers,
                countertops, and precision hardware.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/materials-and-finishes')}
              className="w-fit inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#20211F] group-hover:text-[#967741] transition-colors duration-200"
            >
              Explore Finishes{' '}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
