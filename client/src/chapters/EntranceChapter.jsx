import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { profile } from '../data/portfolio.js';

/**
 * THE ENTRANCE (#explore)
 * Full-bleed monochrome editorial portrait landing screen with navigation bar only.
 * All detailed information reveals smoothly as the visitor scrolls down.
 */
export default function EntranceChapter() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  useGSAP(
    () => {
      if (reduced || typeof window.matchMedia !== 'function' || !mediaRef.current) return undefined;
      gsap.to(mediaRef.current, {
        scale: 1.08,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section id="explore" ref={sectionRef} className="chapter entrance-chapter entrance-poster">
      <h1 className="sr-only">{profile.name}</h1>

      <motion.div
        ref={mediaRef}
        className="poster-frame"
        initial={reduced ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/hero-manoj.jpg"
          alt="Manoj Kumar"
          className="poster-img"
        />
        <div className="poster-vignette" aria-hidden="true" />
      </motion.div>

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span className="scroll-cue-line" />
      </div>
    </section>
  );
}
