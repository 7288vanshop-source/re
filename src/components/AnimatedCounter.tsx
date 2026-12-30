import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  duration = 2000,
  delay = 180,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState<string>(() => (0).toFixed(decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(target.toFixed(decimals));
      return;
    }

    let rafId = 0;
    let delayTimer = 0;
    let isRunning = false;

    const stopTimers = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (delayTimer) {
        window.clearTimeout(delayTimer);
        delayTimer = 0;
      }
      isRunning = false;
    };

    const startAnimation = () => {
      stopTimers();
      isRunning = true;
      setDisplayValue((0).toFixed(decimals));

      delayTimer = window.setTimeout(() => {
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Smooth ease-out curve so counting starts briskly from 0 and settles gently on the target.
          const eased = 1 - Math.pow(1 - progress, 3.2);
          setDisplayValue((target * eased).toFixed(decimals));

          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayValue(target.toFixed(decimals));
            isRunning = false;
          }
        };

        rafId = window.requestAnimationFrame(step);
      }, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isRunning) {
              startAnimation();
            }
          } else {
            // Reset to 0 when scrolled completely away so it animates cleanly again on return.
            stopTimers();
            setDisplayValue((0).toFixed(decimals));
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      stopTimers();
    };
  }, [target, decimals, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
