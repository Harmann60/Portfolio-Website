import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DCanvas({ interactive = true }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Central geometric sculpture group
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(1.6, 0.1, 0);
    scene.add(sculptureGroup);

    // Outer icosahedron wireframe
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    sculptureGroup.add(outerMesh);

    // Inner torus knot wireframe
    const knotGeo = new THREE.TorusKnotGeometry(1.05, 0.28, 120, 18);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Glowing core points on icosahedron vertices
    const corePointsGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const corePointsMat = new THREE.PointsMaterial({
      color: 0xc084fc,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const corePoints = new THREE.Points(corePointsGeo, corePointsMat);
    sculptureGroup.add(corePoints);

    // Ambient star/particle field
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x818cf8), // indigo
      new THREE.Color(0x38bdf8), // sky
      new THREE.Color(0xc084fc), // purple
      new THREE.Color(0x34d399), // emerald
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 22;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 16 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer & scroll state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let pulseBoost = 0;
    let scrollProgress = 0;

    const handlePointerMove = (e) => {
      if (!interactive) return;
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handlePointerDown = () => {
      if (!interactive) return;
      pulseBoost = 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      scrollProgress = Math.min(window.scrollY / maxScroll, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      // Center sculpture on narrow screens
      if (w < 768) {
        sculptureGroup.position.set(0, 0.4, -1.2);
      } else {
        sculptureGroup.position.set(1.8, 0.1, 0);
      }
    };

    handleResize();
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let animFrameId = 0;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;
      pulseBoost *= 0.94;

      if (!prefersReducedMotion) {
        outerMesh.rotation.x = elapsed * 0.14 + currentPointer.y * 0.35;
        outerMesh.rotation.y = elapsed * 0.2 + currentPointer.x * 0.45;

        knotMesh.rotation.x = -elapsed * 0.22 + currentPointer.y * 0.2;
        knotMesh.rotation.y = elapsed * 0.28 + currentPointer.x * 0.3;

        corePoints.rotation.y = elapsed * 0.12;
        corePoints.rotation.z = elapsed * 0.08;

        const scalePulse = 1 + pulseBoost * 0.14 + Math.sin(elapsed * 1.4) * 0.025;
        sculptureGroup.scale.setScalar(scalePulse);

        particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.08;
        particles.rotation.x = currentPointer.y * 0.06 - scrollProgress * 0.35;
      }

      camera.position.x = currentPointer.x * 0.35;
      camera.position.y = currentPointer.y * 0.25 - scrollProgress * 1.1;
      camera.lookAt(0, -scrollProgress * 0.5, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      outerGeo.dispose();
      outerMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      corePointsGeo.dispose();
      corePointsMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
