import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile } from './data/portfolio.js';
import CinematicIntro from './components/CinematicIntro.jsx';
import AmbientBackdrop from './components/AmbientBackdrop.jsx';
import FloatingNav from './components/FloatingNav.jsx';
import EntranceChapter from './chapters/EntranceChapter.jsx';
import UniverseChapter from './chapters/UniverseChapter.jsx';
import BuildsChapter from './chapters/BuildsChapter.jsx';
import ArsenalChapter from './chapters/ArsenalChapter.jsx';
import JourneyChapter from './chapters/JourneyChapter.jsx';
import ConnectChapter from './chapters/ConnectChapter.jsx';

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
  gsap.registerPlugin(ScrollTrigger);
}

function Footer() {
  const navigate = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name} — The Digital World. All rights reserved.</p>
      <div className="footer-links">
        <button type="button" onClick={() => navigate('explore')}>Explore</button>
        <button type="button" onClick={() => navigate('builds')}>Builds</button>
        <button type="button" onClick={() => navigate('connect')}>Connect</button>
      </div>
    </footer>
  );
}

export default function App() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <>
      <CinematicIntro />
      <AmbientBackdrop />
      <a className="skip-link" href="#main">Skip to content</a>
      <FloatingNav />
      <main id="main">
        <EntranceChapter />
        <UniverseChapter />
        <BuildsChapter />
        <ArsenalChapter />
        <JourneyChapter />
        <ConnectChapter />
      </main>
      <Footer />
    </>
  );
}
