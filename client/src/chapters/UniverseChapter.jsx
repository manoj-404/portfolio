import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { education, profile } from '../data/portfolio.js';

/**
 * MY UNIVERSE (#universe)
 * Alternating left/right/left editorial blocks with a 2s deep zoom reveal,
 * followed by a borderless centered stat ticker cycling down-to-up (1s transition).
 */
export default function UniverseChapter() {
  const reduced = useReducedMotion();
  const [statIdx, setStatIdx] = useState(0);
  const stats = profile.stats;
  const currentStat = stats[statIdx];

  useEffect(() => {
    if (reduced) return undefined;
    const timer = setInterval(() => {
      setStatIdx((i) => (i + 1) % stats.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [reduced, stats.length]);

  const zoomReveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, scale: 0.72, y: 28 },
          whileInView: { opacity: 1, scale: 1, y: 0 },
          viewport: { once: false, amount: 0.2 },
          transition: { duration: 2, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="universe" className="chapter universe-chapter">
      <div className="section-glow section-glow--universe" aria-hidden="true" />
      <div className="chapter-header">
        <h2 className="chapter-title">The mind and craft behind the builds</h2>
      </div>

      {/* Alternating Left -> Right -> Left narrative */}
      <div className="universe-zigzag">
        <motion.div className="universe-block universe-block--left" {...zoomReveal(0)}>
          <span className="universe-label">01 · Identity &amp; Education</span>
          <p>{profile.about}</p>
          {education.map((ed) => (
            <div key={ed.id} className="universe-edu-pill">
              <strong>{ed.degree}</strong>
              <span>{ed.institution}</span>
            </div>
          ))}
        </motion.div>

        <motion.div className="universe-block universe-block--right" {...zoomReveal(0.05)}>
          <span className="universe-label">02 · What I Do</span>
          <p>{profile.whatIDo}</p>
        </motion.div>

        <motion.div className="universe-block universe-block--left" {...zoomReveal(0.05)}>
          <span className="universe-label">03 · Approach &amp; Goal</span>
          <p>{profile.approach}</p>
          <p style={{ marginTop: '.85rem' }}>{profile.goal}</p>
          <blockquote className="universe-quote">
            &ldquo;{profile.quote}&rdquo;
          </blockquote>
        </motion.div>
      </div>

      {/* Centered borderless stat ticker: down-to-up appear/disappear (1s) */}
      <motion.div className="universe-ticker-wrap stats" {...zoomReveal(0.1)}>
        <div className="universe-ticker-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStat.label}
              className="stat-display"
              initial={reduced ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0, y: -40 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <strong>{currentStat.value}</strong>
              <span>{currentStat.label}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
