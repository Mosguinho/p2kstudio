import React, { useEffect, useRef, useState } from 'react';

interface CinemaLensCanvasProps {
  accentHex: string;
  paused: boolean;
}

/**
 * Lazy-loaded Three.js 3D Cinema Aperture Rings & Anamorphic Bokeh Field.
 * Follows Astra Web Design performance & accessibility guardrails:
 * - Dynamically imports `three` after mount (non-blocking initial HTML render)
 * - Skips WebGL cleanly if `prefers-reduced-motion: reduce` is active or WebGL fails
 * - Clamps devicePixelRatio <= 1.5
 * - Pauses rendering when out of viewport (IntersectionObserver) or when user pauses motion
 * - Disposes geometries, materials, and renderer on unmount
 */
export const CinemaLensCanvas: React.FC<CinemaLensCanvasProps> = ({
  accentHex,
  paused,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const accentRef = useRef(accentHex);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    accentRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let cancelled = false;
    let frameId = 0;
    let isVisible = true;
    let cleanupFn: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !container) return;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          42,
          container.clientWidth / Math.max(container.clientHeight, 1),
          0.1,
          100
        );
        camera.position.z = 11.5;

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // Cinema optical lens rings in 3D space
        const ringConfigs = [
          { radius: 4.35, tube: 0.016, color: 0xf04d82, opacity: 0.34, rotX: 0.28, rotY: -0.22 },
          { radius: 5.15, tube: 0.012, color: 0xf59342, opacity: 0.24, rotX: -0.35, rotY: 0.3 },
          { radius: 6.1, tube: 0.01, color: 0x8f26c8, opacity: 0.26, rotX: 0.16, rotY: 0.44 },
        ];

        const disposables: Array<{ dispose: () => void }> = [];
        const rings: Array<import('three').Mesh> = [];

        ringConfigs.forEach((cfg) => {
          const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
          const mat = new THREE.MeshBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: cfg.opacity,
          });
          disposables.push(geo, mat);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.rotation.set(cfg.rotX, cfg.rotY, 0);
          rootGroup.add(mesh);
          rings.push(mesh);
        });

        // Subtle floating anamorphic bokeh particles
        const count = 44;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const palette = [
          new THREE.Color('#F59342'),
          new THREE.Color('#F04D82'),
          new THREE.Color('#8F26C8'),
          new THREE.Color('#FAF8FC'),
        ];

        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.4;
          const dist = 3.2 + (i % 7) * 0.72;
          positions[i * 3] = Math.cos(angle) * dist * 1.35;
          positions[i * 3 + 1] = Math.sin(angle) * dist * 0.85;
          positions[i * 3 + 2] = ((i % 9) - 4) * 0.65;

          const c = palette[i % palette.length];
          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const particleMat = new THREE.PointsMaterial({
          size: 0.14,
          vertexColors: true,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        disposables.push(particleGeo, particleMat);

        const particles = new THREE.Points(particleGeo, particleMat);
        rootGroup.add(particles);

        // Pointer parallax target (desktop subtle lens tilt)
        let targetX = 0;
        let targetY = 0;

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
          targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
        };

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth;
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });

        setWebglReady(true);

        const clock = new THREE.Clock();
        const targetColor = new THREE.Color();

        const animate = () => {
          if (cancelled) return;
          frameId = window.requestAnimationFrame(animate);
          if (!isVisible || pausedRef.current) return;

          const elapsed = clock.getElapsedTime();

          // Smoothly tint primary aperture ring to active hero scene accent
          const primaryMat = rings[0]?.material as import('three').MeshBasicMaterial | undefined;
          if (primaryMat) {
            targetColor.set(accentRef.current);
            primaryMat.color.lerp(targetColor, 0.04);
          }

          rings[0].rotation.z = elapsed * 0.09;
          rings[1].rotation.z = -elapsed * 0.065;
          rings[2].rotation.z = elapsed * 0.045;
          particles.rotation.z = elapsed * 0.025;
          particles.rotation.y = Math.sin(elapsed * 0.18) * 0.14;

          rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.04;
          rootGroup.rotation.x += (-targetY - rootGroup.rotation.x) * 0.04;

          renderer.render(scene, camera);
        };

        animate();

        cleanupFn = () => {
          window.cancelAnimationFrame(frameId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('resize', onResize);
          observer.disconnect();
          disposables.forEach((d) => d.dispose());
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        // WebGL unavailable: static CSS atmospheric gradients remain gracefully visible
        setWebglReady(false);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
        webglReady ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
};
