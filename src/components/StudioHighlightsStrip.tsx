import { Phone, Star } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { useShowroom } from '../context/ShowroomContext';

export function StudioHighlightsStrip() {
  const { siteSettings } = useShowroom();

  return (
    <section
      aria-label="REFLECTION Experience, Rating and Contact"
      className="global-highlights-strip py-16 sm:py-20 bg-[#20211F] text-[#F5F2EC] border-t border-b border-[#DCD3C5]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F5F2EC]/15">
          {/* 7+ Years Experience */}
          <div className="group py-8 md:py-4 md:pr-10 flex flex-col justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89B68]">
              Studio Experience
            </p>
            <div className="font-serif text-5xl sm:text-6xl text-white tracking-tight transition-colors duration-300 group-hover:text-[#E8D7B9]">
              <AnimatedCounter target={7} suffix="+" duration={1900} delay={220} />
            </div>
            <p className="text-sm text-[#DCD3C5]/80 leading-relaxed">
              Years of designing and installing bespoke modular kitchens, wardrobes, and curated
              interiors across Kanpur.
            </p>
          </div>

          {/* 4.5 Star Rating */}
          <div className="group py-8 md:py-4 md:px-10 flex flex-col justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89B68]">
              Client Rating
            </p>
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-5xl sm:text-6xl text-white tracking-tight transition-colors duration-300 group-hover:text-[#E8D7B9]">
                  <AnimatedCounter target={4.5} decimals={1} duration={2100} delay={320} />
                </span>
                <span className="text-base text-[#DCD3C5]/65">/ 5</span>
              </div>
              <div className="flex items-center gap-1.5" aria-label="Rated 4.5 out of 5 stars">
                {[0, 1, 2, 3].map((idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#B89B68] text-[#B89B68] transition-transform duration-300 group-hover:scale-110"
                    style={{ transitionDelay: `${idx * 40}ms` }}
                  />
                ))}
                {/* Half-filled 5th star */}
                <span
                  className="relative inline-block w-4 h-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ transitionDelay: '160ms' }}
                >
                  <Star className="w-4 h-4 text-[#B89B68]/40" />
                  <span className="absolute inset-0 w-1/2 overflow-hidden">
                    <Star className="w-4 h-4 fill-[#B89B68] text-[#B89B68]" />
                  </span>
                </span>
              </div>
            </div>
            <p className="text-sm text-[#DCD3C5]/80 leading-relaxed">
              Trusted by homeowners, architects, and institutional clients for finish precision and
              reliable delivery.
            </p>
          </div>

          {/* Direct Showroom Number */}
          <div className="group py-8 md:py-4 md:pl-10 flex flex-col justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89B68]">
              Direct Showroom Line
            </p>
            <a
              href={`tel:+${siteSettings.phoneDisplay.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-3 font-serif text-3xl sm:text-[2.15rem] text-white tracking-tight transition-all duration-300 hover:text-[#B89B68] hover:translate-x-1"
            >
              <Phone className="w-6 h-6 text-[#B89B68] shrink-0" />
              <span className="tabular-nums whitespace-nowrap">{siteSettings.phoneDisplay}</span>
            </a>
            <p className="text-sm text-[#DCD3C5]/80 leading-relaxed">
              Speak directly with our Kanpur showroom consultants to schedule a visit or discuss
              your floor plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
