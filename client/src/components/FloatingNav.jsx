import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';

export const CHAPTER_NAV_ITEMS = [
  ['explore', 'Explore'],
  ['universe', 'Universe'],
  ['builds', 'Builds'],
  ['arsenal', 'Arsenal'],
  ['journey', 'Journey'],
  ['connect', 'Connect'],
];

/**
 * FloatingNav — Hybrid floating chapter navigation with scroll-progress hairline,
 * active-chapter layoutId indicator, magnetic CTA, and accessible mobile drawer.
 */
export default function FloatingNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('explore');
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-25% 0px -55%', threshold: [0.1, 0.45] },
    );
    CHAPTER_NAV_ITEMS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setOpen(false);
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <a className="brand" href="#explore" aria-label="Manoj Kumar">
        <span>MK</span><span className="brand-dot">.</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {CHAPTER_NAV_ITEMS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={active === id ? 'active' : ''}
            onClick={() => navigate(id)}
          >
            {label}
            {active === id && (
              <motion.span
                layoutId="chapter-active-pill"
                className="nav-active-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
          </button>
        ))}
      </nav>

      <MagneticButton
        className="nav-cta-standalone"
        onClick={() => navigate('connect')}
      >
        Let&apos;s Connect
      </MagneticButton>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {CHAPTER_NAV_ITEMS.map(([id, label]) => (
              <button key={id} type="button" onClick={() => navigate(id)}>
                <span>{label}</span>
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {!reduced && <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />}
    </header>
  );
}

