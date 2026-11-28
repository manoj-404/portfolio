---
name: cinematic-motion-design
description: "Senior-level cinematic motion design and creative engineering guidelines for React applications using GSAP, ScrollTrigger, Lenis, Three.js / React Three Fiber, and Motion for React. Covers choreographed timelines, scroll storytelling, pinned horizontal showcases, layered parallax, kinetic typography, clip-path masking, magnetic/cursor interactions, mobile fallbacks, GPU performance, and WCAG reduced-motion accessibility."
argument-hint: "[section or motion pattern]"
license: MIT
metadata:
  author: antigravity
  version: "1.0.0"
---

# Cinematic Motion Design — Creative Engineering Skill

Production-ready guidelines for building art-directed, 60 FPS cinematic web experiences in React without repetitive fade-up templates, scroll hijacking, or gratuitous 3D.

---

## Core Philosophy

- **Motion serves narrative**: Every transition must clarify spatial hierarchy, direct attention, or bridge state changes.
- **Distinct scene identities**: Never reuse the same `opacity: 0, y: 24` fade-up across every section. Assign each major section a purposeful motion signature (choreographed hero entrance, mask reveal, scrubbed timeline spine, pinned horizontal showcase, continuous marquee).
- **Restraint over spectacle**: Avoid excessive glow, competing motion loops, and blocking splash screens.

---

## 1. GSAP Timelines & ScrollTrigger

- Always scope GSAP animations in React with `gsap.context()` inside `useEffect` and return `() => ctx.revert()` for strict cleanup (safe under React 18 StrictMode double-invocation).
- Guard plugin registration and `matchMedia` calls when running in SSR or `jsdom` test environments (`typeof window.matchMedia === 'function'`).
- Use `gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })` for multi-step sequences instead of disconnected `setTimeout` chains.
- Prefer `scrub: 0.6`–`1` for smooth scroll-linked progress rather than jumpy raw `scrub: true` on heavy DOM trees.

```jsx
useEffect(() => {
  if (reduced || typeof window.matchMedia !== 'function') return undefined;
  const ctx = gsap.context(() => {
    gsap.fromTo(
      spineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 65%',
          scrub: 0.5,
        },
      },
    );
  }, sectionRef);
  return () => ctx.revert();
}, [reduced]);
```

---

## 2. Cinematic Scroll Storytelling

- Establish a visual arc across the page:
  1. **Opening**: Brief (`< 650ms`), non-blocking aperture reveal + staggered hero typography.
  2. **Editorial Exposition**: Clip-path / mask reveals and asymmetrical column pacing.
  3. **Chronology**: Scrubbed vertical progress spine synced to reading position.
  4. **Climax Showcase**: Pinned horizontal gallery for featured work.
  5. **Closing**: Grounded contact scene with focused interactive affordances.
- Keep scroll indicators unobtrusive (hairline progress bar or minimal scroll cue) and never trap the user in fake scroll locks.

---

## 3. Horizontal Scrolling & Pinned Sections

- Use pinning **strategically** (typically one showcase section per page, desktop only).
- Wrap desktop pinning in `gsap.matchMedia()` (`(min-width: 1024px)`) so mobile and tablet fall back to native vertical grids.
- Calculate horizontal travel dynamically via `() => -(track.scrollWidth - window.innerWidth + padding)` with `invalidateOnRefresh: true` so window resizing stays accurate.
- Pair pinned horizontal tracks with a visual progress indicator (`scaleX` bar) and clear card-level `View Details` interactions.

---

## 4. Parallax & Layered Depth Effects

- Create depth by moving foreground, midground, and background layers at subtle differential speeds (`yPercent: -12` to `12` with `scrub: true`).
- Limit parallax to `transform: translate3d(...)` and `opacity` — never animate `top`, `left`, `background-position`, or `margin`.
- Keep pointer-reactive parallax subtle (`±10px`–`±24px`) and disable it on `pointer: coarse` devices.

---

## 5. Kinetic Typography & Text Animations

- Split hero headlines by **word first, then character** (`white-space: nowrap` per word) so characters never wrap mid-word across narrow viewports.
- Preserve full accessibility by keeping `aria-label` on the heading element and `aria-hidden="true"` on split visual spans (or `sr-only` spaces between words).
- Stagger character reveals tightly (`0.025s`–`0.04s` per character) with crisp easing (`cubic-bezier(0.22, 1, 0.36, 1)`) so headlines settle within `~0.8s`.
- For continuous tech strips, use dual-row opposing CSS `@keyframes` marquees with duplicated content (`-50%` translation) and `animation-play-state: paused` on hover.

---

## 6. Image Masking & Reveal Transitions

- Use `clip-path: inset(...)` or `polygon(...)` for editorial image and card reveals instead of generic opacity fades.
- Animate `transform: scale(1.06) -> scale(1)` inside `overflow: hidden` frames during reveal for subtle cinematic lens settle.
- Avoid heavy SVG displacement filters on large scrolling containers that cause frame drops on integrated GPUs.

---

## 7. Lenis Smooth Scrolling Integration with GSAP

- Sync Lenis with GSAP's ticker so `ScrollTrigger` stays frame-accurate:

```jsx
useEffect(() => {
  if (reduced || typeof window.matchMedia !== 'function') return undefined;
  if (window.matchMedia('(pointer: coarse)').matches) return undefined;

  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}, [reduced]);
```

- Never enable smooth-wheel hijacking on touch devices or when `prefers-reduced-motion: reduce` is active.
- Ensure anchor navigation (`scrollIntoView` or `lenis.scrollTo`) works smoothly and respects `scroll-margin-top` for sticky headers.

---

## 8. Three.js & React Three Fiber (R3F) 3D Experiences

- Only add 3D when it reinforces the visual narrative (e.g., an interactive architectural core, spatial product twin, or atmospheric particle depth) — never as random floating clutter.
- **React Version Rule**: Use `@react-three/fiber@8` for React 18 or raw `three` in a dedicated lazy-loaded `<canvas>` component (`React.lazy` + `Suspense`) to avoid peer-dependency conflicts and keep initial JS bundles lean.
- **Mandatory Lifecycle Controls**:
  - Clamp `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))`.
  - Pause `requestAnimationFrame` when off-screen via `IntersectionObserver`.
  - Handle resize via `ResizeObserver`.
  - Provide a graceful CSS gradient/visual fallback if WebGL context creation fails (including in headless/jsdom tests).
  - Dispose all geometries, materials, and the renderer on unmount.

---

## 9. Cursor-Reactive & Magnetic Interactions

- **Magnetic Buttons**: Apply subtle pointer pull (`strength: 0.2`–`0.3`) via `translate3d`, snapping back with a spring-like cubic-bezier when the pointer leaves.
- **3D Card Tilt**: Limit tilt to `±4deg`–`±6deg` with `perspective(900px)` on desktop fine pointers only; reset transform cleanly on `onMouseLeave`.
- **Context Cursors**: Never hide the native cursor unless a clear accessibility toggle or fallback exists, and never block click targets (`pointer-events: none` on decorative overlays).

---

## 10. Responsive Animation Alternatives (Mobile & Tablet)

- **Desktop (`>= 1024px`)**: Full choreography — pinned horizontal showcase, magnetic CTAs, 3D tilt, pointer parallax, and Lenis smooth scroll.
- **Tablet (`768px`–`1023px`)**: Unpinned grid/stack layouts, reduced particle counts, touch-friendly tap targets (`>= 44×44px`).
- **Mobile (`< 768px`)**:
  - Zero pinned sections (`ScrollTrigger` horizontal pins disabled).
  - No hover-only interactions (`View Details` and links must be directly tappable).
  - Lightweight CSS transitions and simple viewport reveals only.
  - Zero horizontal overflow (`overflow-x: hidden` on root + responsive `clamp()` typography).

---

## 11. Performance Optimization & GPU-Friendly Animation

- **Compositor-only properties**: Animate `transform`, `opacity`, and restrained `clip-path` only. Avoid animating `width`, `height`, `top`, `left`, `box-shadow` blur radii, or `filter: blur()` on every frame.
- **Code-splitting**: Lazy-load WebGL/Three.js scenes and heavy modals so above-the-fold First Contentful Paint stays fast.
- **Layout stability (CLS < 0.1)**: Reserve explicit `aspect-ratio` or `min-height` on images, canvases, and embeds before they load.
- **No unnecessary re-renders**: Use refs (`useRef`) for high-frequency scroll/pointer values (`ScrollTrigger` `onUpdate`, `requestAnimationFrame`) rather than calling React `setState` on every frame.

---

## 12. Accessibility & Reduced-Motion Support

- Honor `prefers-reduced-motion: reduce` across **every** animation layer:
  - `framer-motion`: Check `useReducedMotion()` and omit entrance/scroll transforms when true.
  - `GSAP` / `Lenis`: Skip initializing `ScrollTrigger` scrubs, pins, and `Lenis` when reduced motion is preferred.
  - `Three.js`: Render a single static frame instead of starting an animation loop.
  - `CSS`: Add `@media (prefers-reduced-motion: reduce)` to pause marquees, pulse dots, and scroll cues, and set `html { scroll-behavior: auto; }`.
- Ensure all content, navigation, modals (`Escape` key + `role="dialog"` + `aria-modal="true"`), and forms remain 100% functional with animations disabled.
- Maintain WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text) even over atmospheric gradients or split backgrounds.

