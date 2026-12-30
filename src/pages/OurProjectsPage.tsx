import { useMemo, useState } from 'react';
import { ProjectCard, ProjectLightbox } from '../components/ProjectLightbox';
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
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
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
            <div className="bg-white border border-[#DCD3C5] p-10 sm:p-16 max-w-3xl space-y-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#967741]">
                Portfolio Curation
              </p>
              <h2 className="font-serif text-3xl text-[#20211F]">
                Showroom &amp; client project photographs will appear here once published by our
                team.
              </h2>
              <p className="text-sm text-[#20211F]/75 leading-relaxed">
                We maintain a strict standard of publishing only real residence and showroom
                photography. You are welcome to visit our Kanpur showroom to inspect live modular
                kitchen builds and material boards in person.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                  className="px-7 py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                >
                  Schedule a Showroom Visit
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/kitchen-collections')}
                  className="px-7 py-3.5 border border-[#20211F]/30 text-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] hover:border-[#20211F] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                >
                  Explore Design Concepts
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <ProjectLightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
