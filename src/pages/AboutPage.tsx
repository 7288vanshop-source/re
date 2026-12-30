import { StudioHighlightsStrip } from '../components/StudioHighlightsStrip';
import { WHY_REFLECTION_BENEFITS } from '../data/defaults';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Personalised Showroom Consultation',
    detail:
      'Discuss your home architecture, cooking habits, appliance needs, and preferred aesthetic with our Kanpur design team.',
  },
  {
    step: '02',
    title: 'Site Measurement & Space Planning',
    detail:
      'Detailed site measurements ensure plumbing, electrical points, and wall tolerances inform every cabinet module.',
  },
  {
    step: '03',
    title: 'Finish Curation & Detailed Quotation',
    detail:
      'Select acrylic, PU, laminate, wooden veneer, stone countertop, and hardware combinations with clear scope documentation.',
  },
  {
    step: '04',
    title: 'Precision Delivery & Installation',
    detail:
      'Coordinated installation aligned with your home timeline so every drawer, profile, and lighting strip fits cleanly.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { siteSettings } = useShowroom();

  return (
    <div className="pt-20 bg-[#F5F2EC]">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741] animate-editorial-in">
              About REFLECTION · Kanpur, Uttar Pradesh
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.08] animate-editorial-in-delay-1">
              {siteSettings.brandTagline}
            </h1>
            <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed animate-editorial-in-delay-2">
              {siteSettings.introBody}
            </p>
            <p className="text-sm text-[#20211F]/75 leading-relaxed animate-editorial-in-delay-2">
              Serving homeowners, architects, and interior designers across Kanpur and surrounding
              regions, REFLECTION focuses on calm proportions, practical ergonomics, and curated
              finishes across modular kitchens, accessories, and bespoke wardrobes.
            </p>
            <div className="pt-2 animate-editorial-in-delay-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                className="px-7 py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
              >
                Visit Our Kanpur Showroom
              </button>
            </div>
          </div>

          <div className="group lg:col-span-6 relative min-h-[360px] lg:min-h-[480px] overflow-hidden border border-[#DCD3C5] bg-[#DCD3C5]/40 transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_18px_44px_-22px_rgba(32,33,31,0.3)] animate-editorial-in-delay-1">
            <img
              src="/assets/aistudio/al_f341246d.jpg"
              alt="Warm modern wood and gold-veined marble island kitchen featuring full-height oak cabinetry, built-in ovens, backlit coffee niche, dome pendant lights, and two counter stools"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#20211F]/70 to-transparent" />
            <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/90 transition-all duration-300 group-hover:text-[#E8D7B9] group-hover:translate-x-1">
              Signature Island Kitchen · Design Concept
            </span>
          </div>
        </div>
      </section>

      <StudioHighlightsStrip />

      <section className="py-20 sm:py-28 bg-white border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">How We Work</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F]">
              From initial conversation to final handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="group border-t-2 border-[#B89B68] pt-6 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#20211F]"
              >
                <span className="inline-block text-xs tracking-[0.18em] text-[#967741] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#20211F]/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-[#F5F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">Our Standards</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F]">Why Reflection?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_REFLECTION_BENEFITS.map((b) => (
              <div
                key={b.number}
                className="group bg-white border border-[#DCD3C5] p-7 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B68] hover:shadow-[0_14px_34px_-18px_rgba(32,33,31,0.16)]"
              >
                <span className="inline-block text-xs text-[#967741] tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                  {b.number}
                </span>
                <h3 className="font-serif text-xl text-[#20211F] capitalize transition-colors duration-300 group-hover:text-[#967741]">
                  {b.title}
                </h3>
                <p className="text-sm text-[#20211F]/75 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
