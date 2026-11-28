import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function OrbitalCore({ reduced }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (reduced || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
  });

  return (
    <Float speed={reduced ? 0 : 1.4} rotationIntensity={reduced ? 0 : 0.25} floatIntensity={reduced ? 0 : 0.45}>
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#1D4ED8"
            emissiveIntensity={0.4}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.35, 0.012, 12, 84]} />
          <meshBasicMaterial color="#89B4FA" transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * EntranceScene — Subtle React Three Fiber + Drei atmospheric depth field
 * behind Chapter 01. Automatically pauses when off-screen and falls back
 * gracefully if WebGL is unavailable.
 */
export default function EntranceScene() {
  const wrapRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [supported, setSupported] = useState(true);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || !wrapRef.current) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, []);

  if (!supported) {
    return <div className="entrance-3d-fallback" aria-hidden="true" />;
  }

  return (
    <div ref={wrapRef} className="entrance-3d-wrap" aria-hidden="true">
      <WebGLErrorBoundary fallback={<div className="entrance-3d-fallback" />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.4], fov: 44 }}
          frameloop={inView && !reduced ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[4, 3, 5]} intensity={2.4} color="#89B4FA" />
          <pointLight position={[-4, -3, 3]} intensity={1.8} color="#22D3EE" />
          <OrbitalCore reduced={reduced} />
          <Sparkles
            count={46}
            scale={8}
            size={1.6}
            speed={reduced ? 0 : 0.3}
            opacity={0.45}
            color="#89B4FA"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

