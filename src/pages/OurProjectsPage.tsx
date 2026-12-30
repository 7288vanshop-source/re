import { useMemo, useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { ProjectCard, ProjectLightbox } from '../components/ProjectLightbox';
import { IIT_KANPUR_PROJECT } from '../data/defaults';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute, ProjectRecord } from '../types';

interface OurProjectsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function OurProjectsPage({ onNavigate }: OurProjectsPageProps) {
  const { projects, loadingPublic } = useShowroom();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);

  const filterTypes = useMemo(() => {
    const types = new Set<string>(['All']);
    projects.forEach((p) => {
      if (p.kitchenType) types.add(p.kitchenType);
    });
    return Array.from(types);
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedType === 'All') return projects;
    return projects.filter((p) => p.kitchenType === selectedType);
  }, [projects, selectedType]);

  return (
    <div className="pt-20 bg-[#F5F2EC] min-h-screen">
      <section className="py-16 sm:py-24 border-b border-[#DCD3C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
            Our Projects · Kanpur Portfolio
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] xl:text-[3.4rem] text-[#20211F] leading-[1.1] max-w-none lg:whitespace-nowrap [text-wrap:initial]">
            Authentic installations &amp; showroom displays.
          </h1>
          <p className="text-base sm:text-lg text-[#20211F]/80 leading-relaxed max-w-2xl">
            Every project showcased here uses genuine photographs uploaded by our showroom team
            following completion—never AI concept renders.
          </p>

          {filterTypes.length > 1 && (
            <div className="pt-2 flex flex-wrap gap-2">
              {filterTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors whitespace-nowrap ${
                    selectedType === t
                      ? 'bg-[#20211F] text-[#F5F2EC] border-[#20211F]'
                      : 'bg-white text-[#20211F]/75 border-[#DCD3C5] hover:border-[#20211F]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Prestigious Institutional Commission: IIT Kanpur */}
          <article className="group bg-white border border-[#DCD3C5] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden transition-all duration-500 hover:border-[#B89B68] hover:shadow-[0_20px_48px_-24px_rgba(32,33,31,0.25)]">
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
              className="lg:col-span-5 relative bg-[#20211F] aspect-[3/4] lg:aspect-auto lg:min-h-[540px] max-h-[640px] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B89B68]"
            >
              <img
                src={IIT_KANPUR_PROJECT.imageUrls[0]}
                alt="Completed institutional conference suite at IIT Kanpur featuring a monolithic white U-shaped table, fluted warm-wood accent wall, and dark walnut wall cladding"
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#20211F]/85 via-[#20211F]/35 to-transparent" />
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8D7B9]">
                    Authentic On-Site Installation
                  </p>
                  <p className="text-xs text-[#F5F2EC]/90 mt-0.5">IIT Kanpur Campus</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F5F2EC] bg-[#20211F]/70 border border-[#F5F2EC]/25 px-3 py-1.5 transition-colors duration-300 group-hover:bg-[#B89B68] group-hover:text-[#20211F] group-hover:border-[#B89B68]">
                  <Maximize2 className="w-3 h-3" /> Zoom
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="space-y-3 border-b border-[#DCD3C5] pb-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#967741]">
                    Prestigious Institutional Commission · IIT Kanpur
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] text-[#20211F] leading-[1.12] transition-colors duration-300 group-hover:text-[#967741]">
                    Proudly entrusted with crafting interiors for IIT Kanpur.
                  </h2>
                </div>

                <p className="text-base text-[#20211F]/82 leading-relaxed">
                  {IIT_KANPUR_PROJECT.description}
                </p>

                <blockquote className="border-l-2 border-[#B89B68] pl-5 py-1 text-sm sm:text-base font-serif italic text-[#20211F]/85 leading-relaxed">
                  “Contributing to an institution celebrated nationwide for exacting engineering
                  standards is a proud milestone—standing as proof of our precision, craftsmanship,
                  and commitment to lasting quality.”
                </blockquote>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-[#DCD3C5]/80">
                  <div className="space-y-1 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#967741]">
                      Institution
                    </p>
                    <p className="text-sm font-medium text-[#20211F]">IIT Kanpur, UP</p>
                  </div>
                  <div className="space-y-1 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#967741]">
                      Commission Scope
                    </p>
                    <p className="text-sm font-medium text-[#20211F]">
                      U-Shaped Boardroom Table &amp; Cladding
                    </p>
                  </div>
                  <div className="space-y-1 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#967741]">
                      Key Finishes
                    </p>
                    <p className="text-sm font-medium text-[#20211F]">
                      White Solid Surface &amp; Fluted Wood
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCD3C5] flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(IIT_KANPUR_PROJECT)}
                  className="group/btn px-7 py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 inline-flex items-center gap-2"
                >
                  View Full Photograph{' '}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                  className="px-7 py-3.5 border border-[#20211F]/30 text-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] hover:border-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                >
                  Discuss Your Project
                </button>
              </div>
            </div>
          </article>

          {/* Residential & Additional Showroom Projects */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCD3C5] pb-5">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.2em] text-[#967741]">
                  Residential &amp; Showroom Archive
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#20211F]">
                  Additional completed spaces.
                </h3>
              </div>
            </div>

            {loadingPublic ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="border border-[#DCD3C5] bg-white h-96 animate-pulse" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={(item) => setActiveProject(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#DCD3C5] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 transition-colors duration-300 hover:border-[#B89B68]">
                <div className="space-y-3 max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">
                    Residential Handovers
                  </p>
                  <h4 className="font-serif text-2xl text-[#20211F]">
                    Additional home kitchen &amp; wardrobe photographs are added as installations
                    are completed.
                  </h4>
                  <p className="text-sm text-[#20211F]/75 leading-relaxed">
                    Visit our Kanpur showroom to inspect live modular kitchen displays, hardware
                    mechanisms, and finish boards in person.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                    className="px-7 py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 whitespace-nowrap"
                  >
                    Schedule a Showroom Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/kitchen-collections')}
                    className="px-7 py-3.5 border border-[#20211F]/30 text-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] hover:border-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 whitespace-nowrap"
                  >
                    Explore Design Concepts
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectLightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
