import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function ridgeHeight(x, z) {
  // Multi-octave procedural mountain ridge height
  const n1 = Math.sin(x * 0.24) * Math.cos(z * 0.22) * 2.4;
  const n2 = Math.abs(Math.sin(x * 0.45 + z * 0.3)) * 1.9;
  const n3 = Math.cos(x * 0.85 - z * 0.65) * 0.65;
  const n4 = Math.sin(x * 1.6 + z * 1.4) * 0.22;
  // Create a central valley channel and taller outer/background peaks
  const valley = Math.min(Math.abs(x) * 0.14, 1.4);
  return n1 + n2 + n3 + n4 + valley - 1.4;
}

export default function Hero3DCanvas({ interactive = true }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06090f, 0.048);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      120
    );
    camera.position.set(0, 3.6, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Procedural 3D Mountain Terrain
    const terrainGeo = new THREE.PlaneGeometry(42, 30, 96, 72);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const terrainColors = new Float32Array(posAttr.count * 3);

    const valleyColor = new THREE.Color(0x0f172a); // deep alpine slate
    const midColor = new THREE.Color(0x0ea5e9); // glacier blue
    const peakColor = new THREE.Color(0xe0f2fe); // snow crest

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y = ridgeHeight(x, z);
      posAttr.setY(i, y);

      const norm = THREE.MathUtils.clamp((y + 1.5) / 5.2, 0, 1);
      const c = new THREE.Color();
      if (norm < 0.55) {
        c.lerpColors(valleyColor, midColor, norm / 0.55);
      } else {
        c.lerpColors(midColor, peakColor, (norm - 0.55) / 0.45);
      }
      terrainColors[i * 3] = c.r;
      terrainColors[i * 3 + 1] = c.g;
      terrainColors[i * 3 + 2] = c.b;
    }

    terrainGeo.setAttribute('color', new THREE.BufferAttribute(terrainColors, 3));
    terrainGeo.computeVertexNormals();

    // Dark translucent mountain body
    const terrainSolidMat = new THREE.MeshBasicMaterial({
      color: 0x060b14,
      transparent: true,
      opacity: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const terrainSolid = new THREE.Mesh(terrainGeo, terrainSolidMat);
    terrainSolid.position.set(0, -2.2, -3);
    scene.add(terrainSolid);

    // Crisp alpine wireframe ridge lines
    const terrainWireMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const terrainWire = new THREE.Mesh(terrainGeo, terrainWireMat);
    terrainWire.position.copy(terrainSolid.position);
    scene.add(terrainWire);

    // Starry sky + drifting snow/mist particles
    const particleCount = 1400;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);

    const skyPalette = [
      new THREE.Color(0xbae6fd), // ice blue
      new THREE.Color(0xffffff), // starlight
      new THREE.Color(0x6ee7b7), // aurora emerald
      new THREE.Color(0xfde68a), // alpenglow gold
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      pPositions[i3] = (Math.random() - 0.5) * 38;
      pPositions[i3 + 1] = Math.random() * 16 - 1;
      pPositions[i3 + 2] = (Math.random() - 0.5) * 30 - 4;

      const c = skyPalette[i % skyPalette.length];
      pColors[i3] = c.r;
      pColors[i3 + 1] = c.g;
      pColors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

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

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;
      pulseBoost *= 0.94;

      if (!prefersReducedMotion) {
        // Gentle drifting snow/stars
        particles.rotation.y = elapsed * 0.015 + currentPointer.x * 0.05;
        particles.position.y = Math.sin(elapsed * 0.35) * 0.15;

        // Subtle pulse on wireframe opacity when clicking
        terrainWireMat.opacity = 0.34 + pulseBoost * 0.28;
      }

      // Camera glides smoothly over the mountain ridges with scroll & pointer
      camera.position.x = currentPointer.x * 0.9;
      camera.position.y = 3.5 + currentPointer.y * 0.55 - scrollProgress * 1.4;
      camera.position.z = 11.5 - scrollProgress * 6.5;
      camera.lookAt(currentPointer.x * 0.3, 0.2 - scrollProgress * 1.1, -6);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      terrainGeo.dispose();
      terrainSolidMat.dispose();
      terrainWireMat.dispose();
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
