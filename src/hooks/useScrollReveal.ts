import { useEffect } from 'react';
import type { PageRoute } from '../types';

const BASE_SELECTORS = [
  'main section:not(:first-of-type) h2',
  'main section:not(:first-of-type) h3',
  'main section:not(:first-of-type) h4',
  'main section:not(:first-of-type) p',
  'main section:not(:first-of-type) article',
  'main section:not(:first-of-type) blockquote',
  'main section:not(:first-of-type) .grid > div',
  'main section:not(:first-of-type) .space-y-8 > div',
  'main section:not(:first-of-type) .border-y > button',
  'main section:not(:first-of-type) form',
  'main section:not(:first-of-type) .flex > button',
  'footer .grid > div',
];

const INNER_HERO_SELECTORS = [
  'main section:first-of-type h1',
  'main section:first-of-type p',
  'main section:first-of-type .grid > div',
  'main section:first-of-type .inline-flex',
  'main section:first-of-type .flex > button',
];

function isStickyOrFixed(el: Element): boolean {
  const style = window.getComputedStyle(el);
  return style.position === 'sticky' || style.position === 'fixed';
}

function hasExistingEntranceAnimation(el: Element): boolean {
  return (
    el.classList.contains('animate-editorial-in') ||
    el.classList.contains('animate-editorial-in-delay-1') ||
    el.classList.contains('animate-editorial-in-delay-2')
  );
}

/**
 * Skip plain layout column wrappers (e.g. `lg:col-span-5 space-y-8`) that don't have
 * a visual card surface so their inner cards, rows, and forms animate individually.
 */
function isBareLayoutWrapper(el: Element): boolean {
  if (el.tagName !== 'DIV') return false;
  const cls = el.className || '';
  if (el.classList.contains('grid')) return true;
  const isColWrapper = /\bcol-span-\d+/.test(cls);
  if (!isColWrapper) return false;
  const hasVisualSurface =
    /\bbg-/.test(cls) || /\bborder\b/.test(cls) || /\bborder-/.test(cls) || el.querySelector(':scope > img');
  return !hasVisualSurface;
}

export function useScrollReveal(route: PageRoute) {
  useEffect(() => {
    // Keep the Admin dashboard immediately readable without scroll animations.
    if (route === '/admin') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const revealed = new WeakSet<Element>();
    const observed = new WeakSet<Element>();

    const showElement = (el: HTMLElement) => {
      if (revealed.has(el)) return;
      revealed.add(el);
      el.classList.add('is-visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    const activeSelector =
      route === '/'
        ? BASE_SELECTORS.join(', ')
        : [...INNER_HERO_SELECTORS, ...BASE_SELECTORS].join(', ');

    let mountTimer = 0;

    const registerElements = () => {
      const candidates = Array.from(document.querySelectorAll<HTMLElement>(activeSelector));
      const parentCounters = new WeakMap<Element, number>();
      const aboveFoldQueue: HTMLElement[] = [];

      candidates.forEach((el) => {
        if (observed.has(el)) return;
        if (hasExistingEntranceAnimation(el)) return;
        if (isStickyOrFixed(el) || el.getAttribute('role') === 'dialog') return;
        if (el.closest('[role="dialog"]') || el.closest('.sticky')) return;
        if (el.querySelector('.sticky')) return;
        if (isBareLayoutWrapper(el)) return;
        if (el.parentElement?.closest('.reveal-on-scroll')) return;

        // Avoid double-fading an inner child if it's already a tiny text node inside a card we will reveal.
        observed.add(el);
        el.classList.add('reveal-on-scroll');

        // Stagger sibling items cleanly across each row/stack.
        const parent = el.parentElement;
        if (parent) {
          const count = parentCounters.get(parent) ?? 0;
          const delayMs = Math.min(count % 4, 3) * 100;
          el.style.transitionDelay = `${delayMs}ms`;
          parentCounters.set(parent, count + 1);
        }

        const rect = el.getBoundingClientRect();
        if (rect.bottom <= 0) {
          showElement(el);
        } else if (rect.top < window.innerHeight - 20) {
          aboveFoldQueue.push(el);
        } else {
          observer.observe(el);
        }
      });

      // Defer above-the-fold reveals briefly so frame 0 paints at opacity:0 / translateY(64px)
      // and the upward slide-in is unmistakably visible right after navigation.
      if (aboveFoldQueue.length > 0) {
        if (mountTimer) window.clearTimeout(mountTimer);
        mountTimer = window.setTimeout(() => {
          aboveFoldQueue.forEach((el, idx) => {
            if (!el.style.transitionDelay || el.style.transitionDelay === '0ms') {
              el.style.transitionDelay = `${Math.min(idx, 6) * 65}ms`;
            }
            showElement(el);
          });
        }, 70);
      }
    };

    const rafInit = window.requestAnimationFrame(registerElements);

    // Pick up newly filtered gallery cards or async Firestore items seamlessly.
    const mainEl = document.querySelector('main');
    const mutationObserver = new MutationObserver(() => {
      registerElements();
    });
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    // Safety check on scroll so no element ever stays faded out on fast scrolling.
    const handleScroll = () => {
      document.querySelectorAll<HTMLElement>('.reveal-on-scroll:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 20 || rect.bottom < window.innerHeight) {
          showElement(el);
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafInit);
      if (mountTimer) window.clearTimeout(mountTimer);
      window.removeEventListener('scroll', handleScroll);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [route]);
}
