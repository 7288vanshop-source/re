import { ArrowUpRight, MapPin } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { siteSettings } = useShowroom();

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: '/' },
    { label: 'Modular Kitchens', route: '/modular-kitchens' },
    { label: 'Kitchen Collections', route: '/kitchen-collections' },
    { label: 'Wardrobes', route: '/wardrobes' },
    { label: 'Our Projects', route: '/our-projects' },
    { label: 'Materials & Finishes', route: '/materials-and-finishes' },
    { label: 'About Reflection', route: '/about-reflection' },
    { label: 'Contact Us', route: '/contact-us' },
  ];

  const hasValidMapsUrl =
    siteSettings.googleMapsUrl && siteSettings.googleMapsUrl.startsWith('http');
  const hasInstagram =
    siteSettings.instagramUrl && siteSettings.instagramUrl.startsWith('http');
  const hasFacebook =
    siteSettings.facebookUrl && siteSettings.facebookUrl.startsWith('http');

  return (
    <footer className="bg-[#20211F] text-[#F5F2EC] border-t border-[#F5F2EC]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#F5F2EC]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block font-serif text-2xl tracking-[0.22em] text-[#F5F2EC] transition-all duration-300 hover:tracking-[0.26em] hover:text-[#B89B68]"
            >
              REFLECTION
            </a>
            <p className="text-sm text-[#DCD3C5]/85 leading-relaxed max-w-sm">
              {siteSettings.brandTagline} Bespoke modular kitchens, kitchen accessories,
              wardrobes, and interior solutions in Kanpur, Uttar Pradesh.
            </p>
            <div className="flex items-center gap-6 pt-2 text-xs tracking-[0.14em] uppercase">
              {hasInstagram ? (
                <a
                  href={siteSettings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#B89B68] hover:text-[#F5F2EC] transition-colors duration-200"
                >
                  Instagram{' '}
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <span className="text-[#DCD3C5]/50">Instagram (Set in Admin)</span>
              )}
              {hasFacebook ? (
                <a
                  href={siteSettings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#B89B68] hover:text-[#F5F2EC] transition-colors duration-200"
                >
                  Facebook{' '}
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <span className="text-[#DCD3C5]/50">Facebook (Set in Admin)</span>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B89B68] mb-5 font-sans font-semibold">
              Explore Showroom
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-[#DCD3C5]/90">
              {navLinks.map((link) => (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.route);
                  }}
                  className="w-fit inline-flex items-center hover:text-[#B89B68] hover:translate-x-1 transition-all duration-200 whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Showroom Contact & Location Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B89B68] mb-5 font-sans font-semibold">
              Kanpur Showroom
            </h3>
            <div className="space-y-3 text-sm text-[#DCD3C5]/90 leading-relaxed">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B89B68] shrink-0 mt-1" />
                <span>
                  {siteSettings.showroomAddress}
                  <br />
                  <span className="text-[#DCD3C5]/70">{siteSettings.cityRegion}</span>
                </span>
              </p>
              <p className="text-xs text-[#DCD3C5]/75">
                Phone:{' '}
                <a
                  href={`tel:+${siteSettings.phoneDisplay.replace(/[^0-9]/g, '')}`}
                  className="text-[#DCD3C5]/90 hover:text-[#B89B68] transition-colors duration-200"
                >
                  {siteSettings.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#DCD3C5]/75">Email: {siteSettings.emailAddress}</p>
              <p className="text-xs text-[#DCD3C5]/75">Hours: {siteSettings.openingHours}</p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                {hasValidMapsUrl ? (
                  <a
                    href={siteSettings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#B89B68] hover:text-white border-b border-[#B89B68]/40 hover:border-white pb-0.5 transition-colors duration-200"
                  >
                    Open Google Maps{' '}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-us', 'enquiry-form')}
                    className="text-xs uppercase tracking-[0.14em] text-[#B89B68] hover:text-white border-b border-[#B89B68]/40 hover:border-white pb-0.5 transition-colors duration-200"
                  >
                    Request Showroom Directions
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCD3C5]/60">
          <p>© {new Date().getFullYear()} REFLECTION · Kanpur, Uttar Pradesh. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F2EC] transition-colors"
            >
              Sitemap
            </a>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admin');
              }}
              className="hover:text-[#B89B68] transition-colors"
            >
              Showroom Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
