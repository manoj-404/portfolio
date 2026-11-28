import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * CinematicIntro — brief, non-blocking opening aperture reveal (< 650ms).
 * Never blocks keyboard/screen-reader navigation and skips immediately when
 * prefers-reduced-motion is enabled.
 */
export default function CinematicIntro() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return undefined;
    }
    const timer = setTimeout(() => setVisible(false), 580);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cinematic-intro"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="cinematic-intro-mark"
            initial={{ opacity: 0, scale: 0.92, letterSpacing: '0.28em' }}
            animate={{ opacity: 1, scale: 1, letterSpacing: '0.14em' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>MK</span>
            <span className="brand-dot">.</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

