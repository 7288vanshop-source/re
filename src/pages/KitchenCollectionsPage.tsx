import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CollectionVisual } from '../components/CollectionVisual';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute } from '../types';

interface KitchenCollectionsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onSelectKitchenForEnquiry: (kitchenName: string) => void;
}

type CollectionFilter = 'all' | 'layouts' | 'styles';

const STYLE_SLUGS = ['contemporary-kitchens', 'modern-luxury-kitchens', 'minimalist-kitchens'];

export function KitchenCollectionsPage({
  onNavigate,
  onSelectKitchenForEnquiry,
}: KitchenCollectionsPageProps) {
  const { kitchenCategories } = useShowroom();
  const [filter, setFilter] = useState<CollectionFilter>('all');

  const filtered = kitchenCategories.filter((cat) => {
    if (filter === 'layouts') return !STYLE_SLUGS.includes(cat.slug);
    if (filter === 'styles') return STYLE_SLUGS.includes(cat.slug);
    return true;
  });

  return (
    <div className="pt-20 bg-[#F5F2EC]">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-6xl space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
              Kitchen Collections
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#20211F] leading-[1.1]">
              Eight signature kitchen architectures
              <br className="hidden md:block" /> &amp; aesthetic directions.
            </h1>
            <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed max-w-6xl">
              From compact straight-line urban layouts to expansive monolithic islands, every collection is thoughtfully tailored
              <br className="hidden lg:block" /> to your room dimensions, storage needs, and daily culinary workflow across contemporary homes in Kanpur.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#DCD3C5]">
            {(
              [
                { key: 'all', label: 'All Collections' },
                { key: 'layouts', label: 'Spatial Layouts' },
                { key: 'styles', label: 'Aesthetic Styles' },
              ] as { key: CollectionFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap ${
                  filter === tab.key
                    ? 'bg-[#20211F] text-[#F5F2EC]'
                    : 'text-[#20211F]/70 hover:text-[#20211F] hover:bg-[#F5F2EC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {filtered.map((category, idx) => (
            <article
              key={category.id}
              className="group bg-white border border-[#DCD3C5] grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-300 hover:border-[#B89B68] hover:shadow-[0_18px_44px_-22px_rgba(32,33,31,0.2)]"
            >
              <div
                className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <CollectionVisual
                  imageKey={category.imageKey}
                  title={category.name}
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-[#967741] uppercase tracking-[0.16em]">
                    <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{category.dimensionsNote}</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#20211F] transition-colors duration-300 group-hover:text-[#967741]">
                    {category.name}
                  </h2>
                  <p className="text-base text-[#20211F]/80 leading-relaxed">
                    {category.fullDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCD3C5] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectKitchenForEnquiry(category.name);
                      onNavigate('/contact-us', 'enquiry-form');
                    }}
                    className="group/btn px-6 py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 inline-flex items-center gap-2"
                  >
                    Request Design Consultation{' '}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
