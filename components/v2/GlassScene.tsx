'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Soft round sprite for the particle field. */
function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hero WebGL scene: a refractive glass torus knot with chromatic dispersion, glowing
 * orbs orbiting behind it (so the glass has something to bend), floating glass shards
 * at several depths and a particle field. Pointer tilts it; scroll spins and pushes it
 * back, each layer at its own rate for a 3D parallax.
 */
export function GlassScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // No WebGL: the CSS aurora behind still carries the hero.
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 767px)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const disposables: { dispose: () => void }[] = [envTex, pmrem];
    const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

    // ---------- Hero object ----------
    const root = new THREE.Group();
    scene.add(root);

    const glass = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.02,
        transmission: 1,
        thickness: 1.1,
        ior: 1.45,
        dispersion: 5,
        iridescence: 0.35,
        iridescenceIOR: 1.3,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        attenuationColor: new THREE.Color('#5eead4'),
        attenuationDistance: 2.4,
        envMapIntensity: 0.55,
        specularIntensity: 1,
      }),
    );
    const knot = new THREE.Mesh(track(new THREE.TorusKnotGeometry(1.15, 0.4, small ? 160 : 260, small ? 24 : 40)), glass);
    root.add(knot);

    // Glowing orbs behind the glass — the transmission pass refracts these.
    const orbs = new THREE.Group();
    root.add(orbs);
    const orbDefs = [
      { color: '#00f0ff', r: 0.28, dist: 2.0, speed: 0.5, phase: 0 },
      { color: '#8b5cf6', r: 0.36, dist: 2.4, speed: -0.35, phase: 2.1 },
      { color: '#22d3ee', r: 0.16, dist: 1.7, speed: 0.8, phase: 4.2 },
      { color: '#f0abfc', r: 0.13, dist: 2.7, speed: -0.6, phase: 1.1 },
    ].map((d) => {
      const m = new THREE.Mesh(
        track(new THREE.SphereGeometry(d.r, 32, 32)),
        track(new THREE.MeshBasicMaterial({ color: new THREE.Color(d.color).multiplyScalar(1.6) })),
      );
      orbs.add(m);
      return { ...d, mesh: m };
    });

    // Floating glass shards at different depths (parallax layers).
    const shardGeo = track(new THREE.IcosahedronGeometry(1, 0));
    const shardGeo2 = track(new THREE.OctahedronGeometry(1, 0));
    const shardMat = track(glass.clone());
    shardMat.dispersion = 2;
    shardMat.thickness = 0.8;
    const shards = new THREE.Group();
    scene.add(shards);
    const shardDefs = [
      [-4.2, 2.1, -2, 0.42],
      [4.4, -1.8, -1, 0.5],
      [-3.4, -2.4, 0.6, 0.3],
      [3.2, 2.6, -3, 0.36],
      [-5.6, 0.2, -4, 0.55],
      [5.8, 0.9, -5, 0.6],
      [1.6, -3.2, 1.2, 0.22],
    ].map(([x, y, z, s], i) => {
      const m = new THREE.Mesh(i % 2 ? shardGeo2 : shardGeo, shardMat);
      m.position.set(x, y, z);
      m.scale.setScalar(s * 0.8);
      m.rotation.set(i, i * 0.7, 0);
      shards.add(m);
      return { mesh: m, base: new THREE.Vector3(x, y, z), depth: 1 + z * -0.18, spin: 0.2 + (i % 3) * 0.12 };
    });

    // Particle field.
    const count = small ? 700 : 1600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cA = new THREE.Color('#00f0ff');
    const cB = new THREE.Color('#8b5cf6');
    const cC = new THREE.Color('#f8fafc');
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(p) - 6;
      const c = Math.random() < 0.15 ? cC : cA.clone().lerp(cB, Math.random());
      col.set([c.r, c.g, c.b], i * 3);
    }
    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const sprite = track(dotTexture());
    const points = new THREE.Points(
      pGeo,
      track(
        new THREE.PointsMaterial({
          size: 0.09,
          map: sprite,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      ),
    );
    scene.add(points);

    // Rim lights for extra sparkle on the glass edges.
    const l1 = new THREE.PointLight('#00f0ff', 30, 20);
    l1.position.set(-4, 3, 4);
    const l2 = new THREE.PointLight('#8b5cf6', 30, 20);
    l2.position.set(4, -3, 3);
    scene.add(l1, l2, new THREE.AmbientLight('#ffffff', 0.3));

    // ---------- Layout ----------
    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Fit the object to the visible frustum. Wide screens: right half, clear of the
      // headline. Tall screens: centred above the copy, smaller.
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const wide = camera.aspect > 1.1;
      // Peeks out behind the portrait: top-right corner on wide screens, right edge when stacked.
      const size = wide ? Math.min(halfH * 0.36, halfW * 0.18) : Math.min(halfW * 0.4, halfH * 0.2);
      root.scale.setScalar(size / 1.55); // knot outer radius ≈ 1.55
      root.position.x = wide ? halfW * 0.84 : halfW * 0.62;
      root.position.y = wide ? halfH * 0.38 : -halfH * 0.12;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // ---------- Input ----------
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let scroll = 0;
    let scrollTarget = 0;
    const onScroll = () => {
      scrollTarget = Math.min(window.scrollY / window.innerHeight, 1.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // ---------- Loop ----------
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) start();
    });
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;

    const frame = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scroll += (scrollTarget - scroll) * 0.08;

      knot.rotation.x = t * 0.18 + pointer.y * 0.4 + scroll * 1.2;
      knot.rotation.y = t * 0.24 + pointer.x * 0.6 + scroll * 2;
      root.position.z = -scroll * 3;
      root.rotation.z = scroll * 0.4;

      orbDefs.forEach((o) => {
        const a = t * o.speed + o.phase;
        o.mesh.position.set(Math.cos(a) * o.dist, Math.sin(a * 1.3) * o.dist * 0.5, Math.sin(a) * o.dist - 1.5);
      });

      shardDefs.forEach((s, i) => {
        s.mesh.rotation.x += 0.003 * s.spin * 3;
        s.mesh.rotation.y += 0.004 * s.spin * 3;
        s.mesh.position.x = s.base.x + pointer.x * 0.5 * s.depth;
        s.mesh.position.y = s.base.y + Math.sin(t * 0.6 + i) * 0.25 - pointer.y * 0.4 * s.depth + scroll * 2.5 * s.depth;
      });

      points.rotation.y = t * 0.02 + pointer.x * 0.08;
      points.rotation.x = pointer.y * 0.05;
      points.position.y = scroll * 1.5;

      camera.position.x = pointer.x * 0.35;
      camera.position.y = -pointer.y * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!visible || document.hidden) {
        running = false;
        return;
      }
      frame();
      raf = requestAnimationFrame(loop);
    };
    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    const onVisibility = () => !document.hidden && !reduced && start();
    document.addEventListener('visibilitychange', onVisibility);

    if (reduced) frame();
    else start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className={className} />;
}
