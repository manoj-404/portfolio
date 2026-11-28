import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * HeroScene — Interactive Three.js architectural geometry + atmospheric particle field.
 * Represents structured full-stack engineering: an inner glowing core, a wireframe
 * architectural torus-knot, an orbital ring, and depth-layered blue particles.
 * Gracefully falls back if WebGL is unavailable or prefers-reduced-motion is set.
 */
export default function HeroScene() {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Lighting — refined blue key light + subtle cyan/indigo rim
    const ambient = new THREE.AmbientLight(0x89b4fa, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x89b4fa, 3.2, 24);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x3b82f6, 2.4, 24);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    // Architectural group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Central wireframe torus knot (structured complexity)
    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.36, isMobile ? 72 : 128, isMobile ? 12 : 20, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x89b4fa,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // 2. Inner icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x2563eb,
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.25,
      wireframe: false,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 3. Orbital telemetry ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.014, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x89b4fa,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    ringMesh.rotation.y = Math.PI * 0.14;
    group.add(ringMesh);

    // 4. Atmospheric particle starfield
    const particleCount = isMobile ? 90 : 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x89b4fa,
      size: isMobile ? 0.04 : 0.036,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer parallax state
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      if (reducedMotion || isMobile) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      target.x = nx * 0.45;
      target.y = ny * 0.35;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Visibility pause when scrolled off-screen
    let isVisible = true;
    const visObs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    visObs.observe(container);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        current.x += (target.x - current.x) * 0.05;
        current.y += (target.y - current.y) * 0.05;

        knotMesh.rotation.y = t * 0.18 + current.x * 0.6;
        knotMesh.rotation.x = t * 0.11 + current.y * 0.6;

        coreMesh.rotation.y = -t * 0.28;
        coreMesh.rotation.z = t * 0.15;

        ringMesh.rotation.z = t * 0.12;
        particles.rotation.y = t * 0.025 + current.x * 0.15;
        particles.rotation.x = current.y * 0.12;
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObs.disconnect();
      visObs.disconnect();

      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return <div className="hero-3d-fallback" aria-hidden="true" />;
  }

  return <div ref={containerRef} className="hero-3d-canvas" aria-hidden="true" />;
}

