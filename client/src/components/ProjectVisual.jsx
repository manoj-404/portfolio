import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const DIRECTION_MAP = {
  ltr: { initial: { x: '-100%', y: 0 }, exit: { x: '100%', y: 0 } },
  rtl: { initial: { x: '100%', y: 0 }, exit: { x: '-100%', y: 0 } },
  ttb: { initial: { x: 0, y: '-100%' }, exit: { x: 0, y: '100%' } },
  btt: { initial: { x: 0, y: '100%' }, exit: { x: 0, y: '-100%' } },
};

/**
 * ProjectVisual — Continuous seamless directional slideshow (zero blank frames):
 * Incoming screenshot slides in while outgoing screenshot slides out simultaneously (1s).
 */
export default function ProjectVisual({
  images = [],
  activeIndex = 0,
  direction = 'ltr',
  color,
  title,
}) {
  const reduced = useReducedMotion();
  const safeIdx = images.length > 0 ? activeIndex % images.length : 0;
  const currentSrc = images[safeIdx];
  const { initial, exit } = DIRECTION_MAP[direction] || DIRECTION_MAP.ltr;

  return (
    <div className="project-visual" style={{ '--card-accent': color }}>
      <div className="pv-glow" aria-hidden="true" />
      <AnimatePresence initial={false} mode="sync">
        {currentSrc ? (
          <motion.img
            key={`${currentSrc}-${safeIdx}`}
            src={currentSrc}
            alt={`${title} screenshot ${safeIdx + 1}`}
            className="pv-shot"
            loading="lazy"
            initial={reduced ? false : initial}
            animate={{ x: 0, y: 0 }}
            exit={reduced ? {} : exit}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
