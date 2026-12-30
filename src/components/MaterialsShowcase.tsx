import { useState } from 'react';
import { CONCEPT_IMAGES, MATERIALS_CATALOG } from '../data/defaults';

interface MaterialsShowcaseProps {
  onBookConsultation?: () => void;
}

export function MaterialsShowcase({ onBookConsultation }: MaterialsShowcaseProps) {
  const [selectedId, setSelectedId] = useState(MATERIALS_CATALOG[0].id);
  const activeMaterial =
    MATERIALS_CATALOG.find((item) => item.id === selectedId) || MATERIALS_CATALOG[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
      {/* Left: Interactive Selector List */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div className="divide-y divide-[#DCD3C5] border-y border-[#DCD3C5]">
          {MATERIALS_CATALOG.map((item, idx) => {
            const isSelected = item.id === activeMaterial.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#20211F] text-[#F5F2EC]'
                    : 'hover:bg-[#DCD3C5]/35 hover:pl-4 text-[#20211F]'
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected ? 'text-[#B89B68]' : 'text-[#20211F]/45 group-hover:text-[#967741]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-lg sm:text-xl transition-colors duration-200 group-hover:text-[#967741]">
                    {item.name}
                  </span>
                </div>
                <span
                  className={`text-xs tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-200 ${
                    isSelected ? 'text-[#B89B68]' : 'text-[#20211F]/50 group-hover:text-[#20211F]'
                  }`}
                >
                  {isSelected ? 'Viewing' : 'Inspect'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="group relative aspect-[4/3] overflow-hidden bg-[#DCD3C5]/40 border border-[#DCD3C5] transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_16px_40px_-20px_rgba(32,33,31,0.28)]">
          <img
            src={CONCEPT_IMAGES.materialsFlatlay}
            alt="Curated kitchen material swatches including acrylic, matte lacquer, fluted walnut, stone and champagne brass hardware"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#20211F]/70 to-transparent" />
          <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/90 transition-all duration-300 group-hover:text-[#E8D7B9] group-hover:translate-x-1">
            Material Curation Concept
          </span>
        </div>
      </div>

      {/* Right: Interactive Specification Panel */}
      <div className="lg:col-span-7 bg-white border border-[#DCD3C5] p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
        <div className="space-y-8">
          <div className="space-y-3 border-b border-[#DCD3C5] pb-7">
            <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">
              {activeMaterial.categoryLabel}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#20211F]">
              {activeMaterial.name}
            </h3>
            <p className="text-base text-[#20211F]/80 leading-relaxed max-w-2xl">
              {activeMaterial.summary}
            </p>
          </div>

          {/* Swatch Samples */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#20211F]/55">
              Signature Palette Samples
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeMaterial.swatches.map((swatch) => (
                <div
                  key={swatch.name}
                  className="group border border-[#DCD3C5] p-3 flex items-center gap-3 bg-[#F5F2EC]/45 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:border-[#B89B68]"
                >
                  <span
                    className="w-9 h-9 shrink-0 border border-[#20211F]/15 transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-[#20211F] transition-colors duration-200 group-hover:text-[#967741]">
                    {swatch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Characteristics */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#20211F]/55">
              Architectural Characteristics
            </p>
            <ul className="space-y-2.5 text-sm text-[#20211F]/80">
              {activeMaterial.characteristics.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#B89B68] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Application & Care */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#DCD3C5]">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#20211F]/55 mb-1.5">
                Recommended Zones
              </p>
              <p className="text-sm text-[#20211F]/80 leading-relaxed">
                {activeMaterial.bestSuitedFor}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#20211F]/55 mb-1.5">
                Daily Care Guidance
              </p>
              <p className="text-sm text-[#20211F]/80 leading-relaxed">
                {activeMaterial.careNote}
              </p>
            </div>
          </div>
        </div>

        {onBookConsultation && (
          <div className="pt-8 mt-8 border-t border-[#DCD3C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#20211F]/65">
              Inspect full-size finish boards during your consultation at our Kanpur showroom.
            </p>
            <button
              type="button"
              onClick={onBookConsultation}
              className="px-6 py-3 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
            >
              Experience Samples in Showroom
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
