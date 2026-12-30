import { CONCEPT_IMAGES } from '../data/defaults';
import type { PageRoute } from '../types';

interface WardrobesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectKitchenForEnquiry: (kitchenName: string) => void;
}

const WARDROBE_SYSTEMS = [
  {
    num: '01',
    title: 'Walk-In Dressing Suites',
    description:
      'Floor-to-ceiling tinted bronze glass doors, illuminated hanging rails, and central island drawer consoles tailored for master bedroom suites.',
  },
  {
    num: '02',
    title: 'Sliding Door Wardrobes',
    description:
      'Space-saving cushioned sliding mechanisms combining fluted timber panels, lacquered glass, and full-height mirrors without swing clearance.',
  },
  {
    num: '03',
    title: 'Hinged Architectural Wardrobes',
    description:
      'Seamless full-height shutters with recessed champagne or matte charcoal profiles, soft-close concealed hinges, and loft storage alignment.',
  },
  {
    num: '04',
    title: 'Tailored Internal Organisers',
    description:
      'Velvet-lined jewellery trays, pull-out trouser racks, saree drawers, sensor-lit hanging bays, and ventilated shoe shelving.',
  },
];

export function WardrobesPage({
  onNavigate,
  onSelectKitchenForEnquiry,
}: WardrobesPageProps) {
  return (
    <div className="pt-20 bg-[#F5F2EC]">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Modular Wardrobes · Kanpur
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.08]">
              Quiet order, bespoke proportions.
            </h1>
            <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed max-w-xl">
              Beyond the kitchen, REFLECTION brings the same architectural precision to custom
              wardrobes, dressing suites, and floor-to-ceiling storage across Kanpur residences.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectKitchenForEnquiry('Modular Wardrobe');
                onNavigate('/contact-us', 'enquiry-form');
              }}
              className="px-7 py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
            >
              Book a Wardrobe Consultation
            </button>
          </div>

          <div className="group lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#DCD3C5] bg-[#DCD3C5]/40 transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_18px_44px_-22px_rgba(32,33,31,0.3)]">
            <img
              src={CONCEPT_IMAGES.wardrobeSuite}
              alt="Custom luxury walk-in modular wardrobe with smoked bronze glass doors and warm interior lighting"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#20211F]/70 to-transparent" />
            <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/90 transition-all duration-300 group-hover:text-[#E8D7B9] group-hover:translate-x-1">
              Walk-In Suite · Design Concept
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Wardrobe Configurations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F]">
              Designed around your daily wardrobe rhythm.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WARDROBE_SYSTEMS.map((sys) => (
              <div
                key={sys.num}
                className="group p-8 sm:p-10 border border-[#DCD3C5] bg-[#F5F2EC]/40 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.18)]"
              >
                <span className="inline-block text-xs tracking-[0.18em] text-[#967741] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                  {sys.num}
                </span>
                <h3 className="font-serif text-2xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                  {sys.title}
                </h3>
                <p className="text-sm text-[#20211F]/80 leading-relaxed">{sys.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
