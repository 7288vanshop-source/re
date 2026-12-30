import { MaterialsShowcase } from '../components/MaterialsShowcase';
import type { PageRoute } from '../types';

interface MaterialsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function MaterialsPage({ onNavigate }: MaterialsPageProps) {
  return (
    <div className="pt-20 bg-[#F5F2EC] min-h-screen">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
            Materials &amp; Finishes
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.08]">
            Surfaces chosen for tactility, warmth &amp; longevity.
          </h1>
          <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed">
            Explore our eight architectural finish and hardware families—from mirror-depth acrylic
            and multi-coat PU lacquer to natural wood veneers, countertops, and soft-close hardware.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <MaterialsShowcase
            onBookConsultation={() => onNavigate('/contact-us', 'enquiry-form')}
          />
        </div>
      </section>
    </div>
  );
}
