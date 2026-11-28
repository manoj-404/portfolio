import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * MagneticButton — subtle pointer-following magnetic pull on desktop hover.
 * Respects prefers-reduced-motion and touch devices (no-op on coarse pointers).
 */
export default function MagneticButton({
  as: Component = 'button',
  children,
  className = '',
  strength = 0.28,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (reduced || !ref.current) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Component
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 80ms linear',
      }}
      {...props}
    >
      {children}
    </Component>
  );
}

