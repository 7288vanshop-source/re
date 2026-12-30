import { useState } from 'react';
import { CONCEPT_IMAGES } from '../data/defaults';

interface CollectionVisualProps {
  imageKey: string;
  title: string;
  className?: string;
}

const IMAGE_KEY_MAP: Record<string, string> = {
  heroKitchen: CONCEPT_IMAGES.heroKitchen,
  studioCraft: CONCEPT_IMAGES.studioCraft,
  islandKitchen: CONCEPT_IMAGES.islandKitchen,
  lShapeKitchen: CONCEPT_IMAGES.lShapeKitchen,
  wardrobeSuite: CONCEPT_IMAGES.wardrobeSuite,
  materialsFlatlay: CONCEPT_IMAGES.materialsFlatlay,
};

function ArchitecturalSchematic({ variant, title }: { variant: string; title: string }) {
  return (
    <div className="w-full h-full bg-[#EBE5DA] text-[#20211F] flex flex-col justify-between p-6 sm:p-7 select-none border border-[#DCD3C5]/80 transition-colors duration-300 group-hover:bg-[#E5DEC9]/65">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#20211F]/60">
        <span>Architectural Layout Plan</span>
        <span>Scale Study</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4 transition-transform duration-500 ease-out group-hover:scale-105">
        {variant === 'u-shaped' && (
          <svg viewBox="0 0 260 180" className="w-full max-w-[230px] h-auto" aria-label={`${title} floor plan`}>
            <rect x="25" y="20" width="210" height="140" fill="none" stroke="#20211F" strokeOpacity="0.18" strokeDasharray="4 4" />
            <path d="M40 32 H220 V142 H178 V74 H82 V142 H40 Z" fill="#F5F2EC" stroke="#20211F" strokeWidth="1.5" />
            <rect x="108" y="40" width="44" height="22" fill="none" stroke="#B89B68" strokeWidth="1.3" />
            <circle cx="122" cy="51" r="4" fill="none" stroke="#B89B68" strokeWidth="1.1" />
            <circle cx="138" cy="51" r="4" fill="none" stroke="#B89B68" strokeWidth="1.1" />
            <rect x="48" y="96" width="24" height="34" fill="none" stroke="#20211F" strokeOpacity="0.45" strokeWidth="1.1" />
            <line x1="82" y1="114" x2="178" y2="114" stroke="#B89B68" strokeDasharray="3 3" strokeWidth="1" />
            <text x="130" y="130" textAnchor="middle" fill="#20211F" fillOpacity="0.55" fontSize="9" letterSpacing="2">WORK TRIANGLE</text>
          </svg>
        )}

        {variant === 'parallel' && (
          <svg viewBox="0 0 260 180" className="w-full max-w-[230px] h-auto" aria-label={`${title} floor plan`}>
            <rect x="25" y="20" width="210" height="140" fill="none" stroke="#20211F" strokeOpacity="0.18" strokeDasharray="4 4" />
            <rect x="42" y="34" width="176" height="36" fill="#F5F2EC" stroke="#20211F" strokeWidth="1.5" />
            <rect x="42" y="110" width="176" height="36" fill="#F5F2EC" stroke="#20211F" strokeWidth="1.5" />
            <rect x="104" y="41" width="52" height="20" fill="none" stroke="#B89B68" strokeWidth="1.2" />
            <rect x="92" y="117" width="40" height="20" fill="none" stroke="#20211F" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="42" y1="90" x2="218" y2="90" stroke="#B89B68" strokeDasharray="4 3" strokeWidth="1" />
            <text x="130" y="94" textAnchor="middle" fill="#20211F" fillOpacity="0.6" fontSize="8.5" letterSpacing="2">4.5 FT AISLE</text>
          </svg>
        )}

        {variant === 'straight' && (
          <svg viewBox="0 0 260 180" className="w-full max-w-[230px] h-auto" aria-label={`${title} floor plan`}>
            <rect x="25" y="24" width="210" height="132" fill="none" stroke="#20211F" strokeOpacity="0.18" strokeDasharray="4 4" />
            <rect x="38" y="42" width="184" height="40" fill="#F5F2EC" stroke="#20211F" strokeWidth="1.5" />
            <rect x="52" y="49" width="30" height="24" fill="none" stroke="#20211F" strokeOpacity="0.4" strokeWidth="1.1" />
            <rect x="112" y="49" width="44" height="24" fill="none" stroke="#B89B68" strokeWidth="1.2" />
            <rect x="178" y="48" width="32" height="26" fill="#20211F" fillOpacity="0.08" stroke="#20211F" strokeOpacity="0.5" strokeWidth="1.1" />
            <line x1="38" y1="112" x2="222" y2="112" stroke="#20211F" strokeOpacity="0.25" strokeWidth="1" />
            <text x="130" y="128" textAnchor="middle" fill="#20211F" fillOpacity="0.55" fontSize="8.5" letterSpacing="2">LINEAR ELEVATION</text>
          </svg>
        )}

        {variant === 'minimalist' && (
          <svg viewBox="0 0 260 180" className="w-full max-w-[230px] h-auto" aria-label={`${title} elevation`}>
            <rect x="34" y="28" width="192" height="124" fill="#F5F2EC" stroke="#20211F" strokeWidth="1.4" />
            <line x1="34" y1="68" x2="226" y2="68" stroke="#20211F" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="34" y1="92" x2="226" y2="92" stroke="#B89B68" strokeWidth="1.3" />
            <line x1="98" y1="28" x2="98" y2="152" stroke="#20211F" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="162" y1="28" x2="162" y2="152" stroke="#20211F" strokeOpacity="0.22" strokeWidth="1" />
            <text x="130" y="140" textAnchor="middle" fill="#20211F" fillOpacity="0.55" fontSize="8" letterSpacing="2">HANDLELESS GOLA GRID</text>
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#20211F]/65 border-t border-[#20211F]/10 pt-3">
        <span>{title}</span>
        <span className="text-[#967741]">Bespoke Plan</span>
      </div>
    </div>
  );
}

export function CollectionVisual({ imageKey, title, className = '' }: CollectionVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageKey.startsWith('schematic:')) {
    const variant = imageKey.replace('schematic:', '');
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <ArchitecturalSchematic variant={variant} title={title} />
      </div>
    );
  }

  const src = IMAGE_KEY_MAP[imageKey] || (imageKey.startsWith('http') || imageKey.startsWith('data:') ? imageKey : CONCEPT_IMAGES.heroKitchen);

  if (imgError) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <ArchitecturalSchematic variant="minimalist" title={title} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#DCD3C5]/40 ${className}`}>
      <img
        src={src}
        alt={`${title} modular kitchen design concept by REFLECTION Kanpur`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#20211F]/55 to-transparent" />
      <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/90">
        Design Concept
      </span>
    </div>
  );
}
