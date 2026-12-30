import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import type { ProjectRecord } from '../types';

interface ProjectCardProps {
  project: ProjectRecord;
  onSelect: (project: ProjectRecord) => void;
}

export function ResolvedProjectImage({
  imageRef,
  alt,
  className = '',
}: {
  imageRef: string;
  alt: string;
  className?: string;
}) {
  const { mediaCache, loadMediaDataUrl } = useShowroom();
  const [resolved, setResolved] = useState<string | null>(() => {
    if (!imageRef.startsWith('media:')) return imageRef;
    return mediaCache[imageRef] || null;
  });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    if (!imageRef.startsWith('media:')) {
      setResolved(imageRef);
      return;
    }
    if (mediaCache[imageRef]) {
      setResolved(mediaCache[imageRef]);
      return;
    }
    void loadMediaDataUrl(imageRef).then((url) => {
      if (active) {
        setResolved(url);
        if (!url) setFailed(true);
      }
    });
    return () => {
      active = false;
    };
  }, [imageRef, loadMediaDataUrl, mediaCache]);

  if (failed || !resolved) {
    return (
      <div
        className={`bg-[#EBE5DA] flex items-center justify-center text-xs uppercase tracking-[0.16em] text-[#20211F]/50 ${className}`}
      >
        {failed ? 'Showroom Photo Unavailable' : 'Loading Photograph...'}
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const primaryImage = project.imageUrls?.[0] || '';

  return (
    <article
      className="group cursor-pointer border border-[#DCD3C5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B68] hover:shadow-[0_16px_38px_-18px_rgba(32,33,31,0.22)]"
      onClick={() => onSelect(project)}
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE5DA]">
        {primaryImage ? (
          <ResolvedProjectImage
            imageRef={primaryImage}
            alt={`${project.title} – ${project.kitchenType} in ${project.location}`}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.16em] text-[#20211F]/50">
            Showroom Installation
          </div>
        )}
      </div>

      <div className="p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs text-[#20211F]/60">
          <span>{project.kitchenType}</span>
          <span aria-hidden="true">·</span>
          <span>{project.designStyle}</span>
          <span aria-hidden="true">·</span>
          <span>{project.location}</span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl text-[#20211F] group-hover:text-[#967741] transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-[#20211F]/75 leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {project.materials?.length > 0 && (
          <p className="text-xs text-[#20211F]/60 pt-2 border-t border-[#DCD3C5]/60">
            Materials: {project.materials.join(' · ')}
          </p>
        )}
      </div>
    </article>
  );
}

export function ProjectLightbox({
  project,
  onClose,
}: {
  project: ProjectRecord | null;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const images = project.imageUrls || [];
  const currentRef = images[index] || '';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20211F]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className="bg-[#F5F2EC] text-[#20211F] max-w-5xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 border border-[#DCD3C5]">
        <div className="lg:col-span-7 bg-[#20211F] relative flex items-center justify-center min-h-[340px] lg:min-h-[500px] max-h-[82vh]">
          {currentRef ? (
            <ResolvedProjectImage
              imageRef={currentRef}
              alt={`${project.title} photograph ${index + 1}`}
              className="w-full h-full max-h-[82vh] object-contain"
            />
          ) : null}

          {images.length > 1 && (
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}
                aria-label="Previous photograph"
                className="w-10 h-10 bg-[#20211F]/80 text-white flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] transition-colors duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="px-3 py-1 bg-[#20211F]/80 text-[#F5F2EC] text-xs tabular-nums">
                {index + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % images.length)}
                aria-label="Next photograph"
                className="w-10 h-10 bg-[#20211F]/80 text-white flex items-center justify-center hover:bg-[#B89B68] hover:text-[#20211F] transition-colors duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#20211F]/70 hover:text-[#20211F] hover:rotate-90 transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-5 pt-4">
            <div className="text-xs text-[#967741] uppercase tracking-[0.16em]">
              Completed Project · {project.location}
            </div>
            <h2 className="font-serif text-3xl text-[#20211F]">{project.title}</h2>
            <div className="flex items-center gap-2 text-xs text-[#20211F]/65">
              <span>{project.kitchenType}</span>
              <span aria-hidden="true">·</span>
              <span>{project.designStyle}</span>
            </div>
            <p className="text-sm text-[#20211F]/80 leading-relaxed">{project.description}</p>

            {project.materials?.length > 0 && (
              <div className="pt-4 border-t border-[#DCD3C5]">
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#20211F]/60 mb-2">
                  Materials Specified
                </h4>
                <p className="text-sm text-[#20211F]">{project.materials.join(' · ')}</p>
              </div>
            )}
          </div>

          <div className="pt-8">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 border border-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] transition-colors"
            >
              Return to Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
