import { useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

/**
 * AmbientBackdrop — Global GPU-composited animated atmospheric background
 * with drifting electric-blue/cyan nebula orbs, subtle grid, and scroll-linked parallax.
 */
export default function AmbientBackdrop() {
  const ref = useRef(null);
  const orbARef = useRef(null);
  const orbBRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || typeof window.matchMedia !== 'function') return undefined;
      gsap.to(orbARef.current, {
        yPercent: 28,
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });
      gsap.to(orbBRef.current, {
        yPercent: -24,
        xPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
        },
      });
      return undefined;
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div ref={ref} className="ambient-backdrop" aria-hidden="true">
      <div ref={orbARef} className="ambient-orb ambient-orb--a" />
      <div ref={orbBRef} className="ambient-orb ambient-orb--b" />
      <div className="ambient-orb ambient-orb--c" />
      <div className="ambient-grid" />
    </div>
  );
}

