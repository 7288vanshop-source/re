import { useCallback, useEffect, useState } from 'react';
import type { PageRoute } from '../types';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/interiors',
  '/modular-kitchens',
  '/kitchen-collections',
  '/wardrobes',
  '/our-projects',
  '/materials-and-finishes',
  '/about-reflection',
  '/contact-us',
  '/admin',
];

function normalizePath(rawPath: string): PageRoute {
  const clean = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  if (VALID_ROUTES.includes(clean as PageRoute)) {
    return clean as PageRoute;
  }
  return '/';
}

export function useRouter() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const target = normalizePath(nextRoute);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target + (hash ? `#${hash}` : ''));
      setRoute(target);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}

export interface PageSeoMeta {
  title: string;
  description: string;
}

export const PAGE_SEO_MAP: Record<PageRoute, PageSeoMeta> = {
  '/': {
    title: 'REFLECTION – Luxury Modular Kitchen Showroom in Kanpur',
    description:
      'Explore bespoke modular kitchens, wardrobes, and interior solutions at REFLECTION in Kanpur, Uttar Pradesh. Book a personalised design consultation.',
  },
  '/interiors': {
    title: 'Our Interiors – Luxury Residential Design Gallery | REFLECTION',
    description:
      'Explore thoughtfully designed living rooms, bedrooms, modular kitchens, dining rooms, bathrooms, home offices, luxury apartments, and contemporary homes.',
  },
  '/modular-kitchens': {
    title: 'Modular Kitchens in Kanpur | REFLECTION Luxury Showroom',
    description:
      'Custom modular kitchens engineered for Kanpur homes with thoughtful work triangles, ergonomic storage, and timeless luxury finishes.',
  },
  '/kitchen-collections': {
    title: 'Kitchen Collections – L-Shaped, Island & Minimalist | REFLECTION',
    description:
      'Discover L-shaped, U-shaped, parallel, island, straight, contemporary, modern luxury, and minimalist modular kitchen designs in Kanpur.',
  },
  '/wardrobes': {
    title: 'Modular Wardrobes & Walk-In Closets in Kanpur | REFLECTION',
    description:
      'Tailored hinged, sliding, and walk-in modular wardrobes crafted with tinted glass, warm veneers, and refined interior organisers.',
  },
  '/our-projects': {
    title: 'Our Projects – Showroom & Residence Portfolio | REFLECTION Kanpur',
    description:
      'Browse genuine showroom and residential modular kitchen installations completed by REFLECTION in Kanpur, Uttar Pradesh.',
  },
  '/materials-and-finishes': {
    title: 'Materials & Finishes – Acrylic, PU, Laminate & Quartz | REFLECTION',
    description:
      'Explore luxury acrylic, PU lacquer, matte, gloss, wooden veneers, engineered countertops, and precision kitchen hardware at REFLECTION.',
  },
  '/about-reflection': {
    title: 'About REFLECTION – Kitchen Interior Designer in Kanpur',
    description:
      'Learn about REFLECTION in Kanpur, Uttar Pradesh—our design philosophy, personalised consultations, and bespoke modular interior craftsmanship.',
  },
  '/contact-us': {
    title: 'Contact REFLECTION Kanpur – Book a Free Kitchen Consultation',
    description:
      'Schedule a personalised modular kitchen or wardrobe consultation with REFLECTION in Kanpur. Submit your project details or connect on WhatsApp.',
  },
  '/admin': {
    title: 'Showroom Admin Portal | REFLECTION Kanpur',
    description: 'Administrator dashboard for managing enquiries, projects, testimonials, and showroom details.',
  },
};

export function usePageSeo(route: PageRoute) {
  useEffect(() => {
    const meta = PAGE_SEO_MAP[route] || PAGE_SEO_MAP['/'];
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);
  }, [route]);
}
