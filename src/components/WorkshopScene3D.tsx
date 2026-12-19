import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface WorkshopScene3DProps {
  accentHex: string;
  rimHex: string;
}

/**
 * Interactive Three.js precision automotive sculpture:
 * - Ventilated drilled brake rotor (brushed steel)
 * - Radial cooling vents & machined aluminum hub hat
 * - 5 chrome lug bolts
 * - Sculpted painted brake caliper that shifts color with the selected Hero mode
 * - Floating precision torque rings & planetary satellite gears
 * Reacts smoothly to mouse parallax and window scroll.
 */
export function WorkshopScene3D({ accentHex, rimHex }: WorkshopScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetColorRef = useRef(new THREE.Color(accentHex));
  const targetRimRef = useRef(new THREE.Color(rimHex));

  useEffect(() => {
    targetColorRef.current.set(accentHex);
    targetRimRef.current.set(rimHex);
  }, [accentHex, rimHex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 540;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const computeCameraZ = (aspect: number) => (aspect < 1 ? 9.6 : aspect < 1.2 ? 8.6 : 7.8);
    camera.position.set(0, 0.15, computeCameraZ(width / height));

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lighting — 3-point automotive studio setup
    const ambient = new THREE.AmbientLight('#f7e8f1', 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff5ec', 2.8);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#c9d8ff', 1.15);
    fillLight.position.set(-5, 1.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(rimHex, 18, 20, 1.4);
    rimLight.position.set(-2.5, -2.2, 3.2);
    scene.add(rimLight);

    const accentBackLight = new THREE.PointLight(accentHex, 24, 22, 1.3);
    accentBackLight.position.set(3.2, 2.4, -2.2);
    scene.add(accentBackLight);

    // Main Assembly Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials
    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: '#cfd4dc',
      metalness: 0.92,
      roughness: 0.26,
    });

    const darkAlloyMat = new THREE.MeshStandardMaterial({
      color: '#231921',
      metalness: 0.78,
      roughness: 0.35,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#f5f7fa',
      metalness: 1.0,
      roughness: 0.12,
    });

    const caliperMat = new THREE.MeshPhysicalMaterial({
      color: accentHex,
      metalness: 0.45,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const subtleGoldMat = new THREE.MeshStandardMaterial({
      color: '#ffcd5e',
      metalness: 0.88,
      roughness: 0.22,
    });

    // 1. Brake Rotor Group (rotates like a real wheel assembly)
    const rotorGroup = new THREE.Group();
    rootGroup.add(rotorGroup);

    // Front & back steel disc faces
    const discShape = new THREE.Shape();
    discShape.absarc(0, 0, 1.78, 0, Math.PI * 2, false);
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 0.72, 0, Math.PI * 2, true);
    discShape.holes.push(centerHole);

    const extrudeDisc = new THREE.ExtrudeGeometry(discShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
      curveSegments: 64,
    });
    extrudeDisc.center();

    const discFront = new THREE.Mesh(extrudeDisc, brushedSteelMat);
    discFront.position.z = 0.095;
    rotorGroup.add(discFront);

    const discBack = new THREE.Mesh(extrudeDisc, brushedSteelMat);
    discBack.position.z = -0.095;
    rotorGroup.add(discBack);

    // Inner ventilation fins between front & back discs
    const finGeo = new THREE.BoxGeometry(0.95, 0.055, 0.13);
    const finCount = 24;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      const fin = new THREE.Mesh(finGeo, darkAlloyMat);
      const r = 1.24;
      fin.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      fin.rotation.z = angle + 0.18;
      rotorGroup.add(fin);
    }

    // Cross-drilled rotor holes (visual precision markers)
    const holeGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.34, 14);
    holeGeo.rotateX(Math.PI / 2);
    const slotMat = new THREE.MeshStandardMaterial({
      color: '#11090e',
      metalness: 0.2,
      roughness: 0.9,
    });

    for (let i = 0; i < 12; i++) {
      const baseAngle = (i / 12) * Math.PI * 2;
      for (let j = 0; j < 3; j++) {
        const radius = 0.98 + j * 0.26;
        const a = baseAngle + j * 0.11;
        const h = new THREE.Mesh(holeGeo, slotMat);
        h.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
        rotorGroup.add(h);
      }
    }

    // Center Aluminum Hub Hat
    const hubOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 0.84, 0.44, 48),
      darkAlloyMat
    );
    hubOuter.rotation.x = Math.PI / 2;
    hubOuter.position.z = 0.14;
    rotorGroup.add(hubOuter);

    const hubRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.025, 16, 48),
      caliperMat
    );
    hubRing.position.z = 0.36;
    rotorGroup.add(hubRing);

    const centerCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 0.52, 32),
      chromeMat
    );
    centerCap.rotation.x = Math.PI / 2;
    centerCap.position.z = 0.14;
    rotorGroup.add(centerCap);

    // 5 Chrome Lug Bolts
    const boltGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.5, 6);
    boltGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const bolt = new THREE.Mesh(boltGeo, chromeMat);
      bolt.position.set(Math.cos(angle) * 0.54, Math.sin(angle) * 0.54, 0.18);
      rotorGroup.add(bolt);
    }

    // 2. Sculpted Brake Caliper (stationary relative to rotor, shifts color!)
    const caliperGroup = new THREE.Group();
    rootGroup.add(caliperGroup);

    const caliperShape = new THREE.Shape();
    const outerR = 2.02;
    const innerR = 1.24;
    const startA = -0.58;
    const endA = 0.58;
    caliperShape.absarc(0, 0, outerR, startA, endA, false);
    caliperShape.absarc(0, 0, innerR, endA, startA, true);
    caliperShape.closePath();

    const caliperGeo = new THREE.ExtrudeGeometry(caliperShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.06,
      bevelSegments: 5,
      curveSegments: 32,
    });
    caliperGeo.center();

    const caliperMesh = new THREE.Mesh(caliperGeo, caliperMat);
    caliperMesh.position.set(1.52, 0, 0.02);
    caliperGroup.add(caliperMesh);

    // Caliper accent pistons / bolts
    const pistonGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.78, 16);
    pistonGeo.rotateX(Math.PI / 2);
    [-0.55, 0, 0.55].forEach((offset) => {
      const cap = new THREE.Mesh(pistonGeo, chromeMat);
      cap.position.set(1.74, offset, 0.02);
      caliperGroup.add(cap);
    });

    // Brake line bracket detail
    const bracket = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.032, 12, 24),
      subtleGoldMat
    );
    bracket.position.set(1.42, 0.96, 0.04);
    caliperGroup.add(bracket);

    // 3. Precision Orbital Rings (create cinematic depth & feminine kinetic grace)
    const ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.42, 0.016, 16, 120),
      new THREE.MeshStandardMaterial({
        color: '#f5dce9',
        metalness: 0.85,
        roughness: 0.25,
        transparent: true,
        opacity: 0.45,
      })
    );
    ringOuter.rotation.x = 0.65;
    ringOuter.rotation.y = 0.35;
    rootGroup.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(2.18, 0.012, 16, 100),
      caliperMat
    );
    ringInner.rotation.x = -0.78;
    ringInner.rotation.y = 0.52;
    rootGroup.add(ringInner);

    // Floating precision lug-nuts / accent spheres orbiting softly
    const satelliteGroup = new THREE.Group();
    rootGroup.add(satelliteGroup);

    const satGeo = new THREE.OctahedronGeometry(0.095, 0);
    const satPositions: [number, number, number][] = [
      [-2.35, 1.15, 0.6],
      [2.28, -1.25, 0.8],
      [-1.7, -1.85, -0.5],
      [0.45, 2.25, -0.4],
    ];
    satPositions.forEach(([x, y, z], idx) => {
      const mesh = new THREE.Mesh(
        satGeo,
        idx % 2 === 0 ? subtleGoldMat : chromeMat
      );
      mesh.position.set(x, y, z);
      satelliteGroup.add(mesh);
    });

    // Initial dramatic 3/4 tilt
    rootGroup.rotation.set(0.18, -0.42, 0.14);

    // Interaction state (pointer parallax + scroll)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleScroll = () => {
      const max = Math.max(window.innerHeight * 1.1, 1);
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / max, 0, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 540;
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = computeCameraZ(aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Smoothly lerp mode colors
      caliperMat.color.lerp(targetColorRef.current, dt * 4.5);
      rimLight.color.lerp(targetRimRef.current, dt * 4.5);
      accentBackLight.color.lerp(targetColorRef.current, dt * 4.5);

      // Smooth pointer lerp
      pointer.x += (pointer.tx - pointer.x) * Math.min(dt * 4, 1);
      pointer.y += (pointer.ty - pointer.y) * Math.min(dt * 4, 1);

      if (!prefersReducedMotion) {
        rotorGroup.rotation.z -= dt * 0.34;
        ringOuter.rotation.z += dt * 0.1;
        ringInner.rotation.z -= dt * 0.16;
        satelliteGroup.rotation.y += dt * 0.18;
        satelliteGroup.children.forEach((child, i) => {
          child.rotation.x += dt * (0.4 + i * 0.08);
          child.rotation.y += dt * 0.35;
        });

        // Subtle float + mouse parallax + scroll angle shift
        rootGroup.position.y = Math.sin(elapsed * 0.9) * 0.09 - scrollProgress * 0.35;
        rootGroup.rotation.y = -0.42 + pointer.x * 0.32 + scrollProgress * 0.85;
        rootGroup.rotation.x = 0.18 + pointer.y * 0.2 - scrollProgress * 0.28;
        // Slight exploded separation on scroll
        caliperGroup.position.x = scrollProgress * 0.28;
        caliperGroup.position.z = scrollProgress * 0.18;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      renderer.dispose();
      extrudeDisc.dispose();
      finGeo.dispose();
      holeGeo.dispose();
      boltGeo.dispose();
      caliperGeo.dispose();
      pistonGeo.dispose();
      satGeo.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] cursor-grab active:cursor-grabbing"
      aria-label="Modelo 3D interativo de disco de freio e pinça de precisão"
    />
  );
}
