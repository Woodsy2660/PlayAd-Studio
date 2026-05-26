import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Animates a number from 0 to `target` with an ease-out cubic, after an optional delay.
export function useCountUp(target, { duration = 1600, delay = 0 } = {}) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(0);
  const timeoutRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let startTime;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      if (startTime === undefined) startTime = now;
      const t = Math.min((now - startTime) / duration, 1);
      setValue(target * easeOut(t));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    timeoutRef.current = setTimeout(() => {
      rafRef.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeoutRef.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, delay]);

  return value;
}
