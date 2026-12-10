import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_LAYERS, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollytellingHero() {
  const sectionRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const act1Ref = useRef(null);
  const act2Ref = useRef(null);
  const act3Ref = useRef(null);
  const progressBarRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const container = canvasWrapRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressState = { value: 0 };
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    // --- THREE.JS SCROLL-DRIVEN 3D STAGE ---
    let renderer;
    let scene;
    let camera;
    let animId;
    let disposeAll = () => {};

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x07080a, 0.055);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
      camera.position.set(0, 0, 8.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Lights
      const ambient = new THREE.AmbientLight(0xf4f1ea, 0.45);
      scene.add(ambient);

      const amberLight = new THREE.PointLight(0xe8923a, 18, 28, 1.6);
      amberLight.position.set(4.5, 3.2, 4.5);
      scene.add(amberLight);

      const cyanLight = new THREE.PointLight(0x38bdf8, 11, 26, 1.7);
      cyanLight.position.set(-5.0, -2.5, 3.8);
      scene.add(cyanLight);

      const rimLight = new THREE.DirectionalLight(0xf5b056, 1.6);
      rimLight.position.set(0, 5, -4);
      scene.add(rimLight);

      // Root sculpture group
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      // 1. Inner metallic faceted core
      const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x161a24,
        metalness: 0.88,
        roughness: 0.22,
        flatShading: true,
        emissive: 0x2b1706,
        emissiveIntensity: 0.55,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      sculpture.add(coreMesh);

      // 2. Outer geometric wireframe cage (explodes on scroll)
      const cageGeo = new THREE.IcosahedronGeometry(2.05, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0xe8923a,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      sculpture.add(cageMesh);

      // 3. Four architectural floating plates (Web, Mobile, Backend, Cloud)
      const plateColors = [0xe8923a, 0x38bdf8, 0x34d399, 0xf5b056];
      const plates = plateColors.map((hex, i) => {
        const group = new THREE.Group();
        const geo = new THREE.OctahedronGeometry(0.32, 0);
        const mat = new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.72,
          roughness: 0.18,
          emissive: hex,
          emissiveIntensity: 0.38,
        });
        const mesh = new THREE.Mesh(geo, mat);
        group.add(mesh);

        const haloGeo = new THREE.RingGeometry(0.45, 0.49, 32);
        const haloMat = new THREE.MeshBasicMaterial({
          color: hex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        group.add(halo);

        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
        group.userData = {
          baseAngle: angle,
          baseRadius: 2.35,
          expandRadius: 3.75,
          yOffset: (i % 2 === 0 ? 1 : -1) * 0.65,
        };
        sculpture.add(group);
        return { group, geo, mat, haloGeo, haloMat };
      });

      // 4. Three gyroscopic orbital rings
      const ringSpecs = [
        { r: 2.75, tube: 0.016, color: 0xe8923a, opacity: 0.62, tilt: [1.1, 0.35, 0] },
        { r: 3.35, tube: 0.012, color: 0x38bdf8, opacity: 0.38, tilt: [0.65, 1.15, 0.4] },
        { r: 4.05, tube: 0.01, color: 0xf4f1ea, opacity: 0.22, tilt: [1.45, -0.5, 0.2] },
      ];
      const rings = ringSpecs.map((spec) => {
        const geo = new THREE.TorusGeometry(spec.r, spec.tube, 16, 128);
        const mat = new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.set(...spec.tilt);
        sculpture.add(mesh);
        return { mesh, geo, mat, spec };
      });

      // 5. Starfield / architectural particles
      const particleCount = 1100;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const cAmber = new THREE.Color(0xe8923a);
      const cIvory = new THREE.Color(0xf4f1ea);
      const cCyan = new THREE.Color(0x38bdf8);

      for (let i = 0; i < particleCount; i++) {
        const radius = 3.2 + Math.random() * 14;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi) - 2.0;

        const pick = Math.random();
        const col = pick < 0.22 ? cAmber : pick < 0.38 ? cCyan : cIvory;
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.042,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const handlePointer = (e) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', handlePointer, { passive: true });

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      let smoothProgress = 0;

      const tick = () => {
        animId = requestAnimationFrame(tick);
        const elapsed = clock.getElapsedTime();
        const targetP = progressState.value;
        smoothProgress += (targetP - smoothProgress) * 0.085;
        mouse.x += (mouse.tx - mouse.x) * 0.06;
        mouse.y += (mouse.ty - mouse.y) * 0.06;

        // Scroll choreography (0..1)
        const p = smoothProgress;
        const explodePhase = THREE.MathUtils.smoothstep(p, 0.18, 0.62);
        const warpPhase = THREE.MathUtils.smoothstep(p, 0.65, 1.0);

        // Camera travel: orbit + dive through the core
        const camZ = 8.2 - explodePhase * 1.4 - warpPhase * 5.2;
        const camX = Math.sin(p * Math.PI * 1.15) * 1.15 + mouse.x * 0.45;
        const camY = Math.cos(p * Math.PI) * 0.35 - mouse.y * 0.35;
        camera.position.set(camX, camY, camZ);
        camera.lookAt(0, 0, -warpPhase * 2.5);

        // Core & cage expansion
        const idleSpin = reducedMotion ? 0 : elapsed * 0.24;
        coreMesh.rotation.y = idleSpin + p * Math.PI * 2.4;
        coreMesh.rotation.x = idleSpin * 0.6 + p * Math.PI * 1.2;
        const coreScale = 1.0 - explodePhase * 0.16 + warpPhase * 0.45;
        coreMesh.scale.setScalar(coreScale);

        cageMesh.rotation.y = -idleSpin * 0.8 - p * Math.PI * 1.8;
        cageMesh.rotation.z = idleSpin * 0.4 + p * 1.5;
        const cageScale = 1.0 + explodePhase * 0.58 + warpPhase * 0.9;
        cageMesh.scale.setScalar(cageScale);
        cageMat.opacity = Math.max(0.08, 0.36 - warpPhase * 0.22);

        // Floating architectural layer nodes
        plates.forEach(({ group }, idx) => {
          const { baseAngle, baseRadius, expandRadius, yOffset } = group.userData;
          const r = THREE.MathUtils.lerp(baseRadius, expandRadius, explodePhase) + warpPhase * 2.2;
          const angle = baseAngle + elapsed * (reducedMotion ? 0 : 0.18) + p * Math.PI * 1.4;
          group.position.set(
            Math.cos(angle) * r,
            Math.sin(angle * 0.7 + idx) * 0.8 + yOffset * explodePhase,
            Math.sin(angle) * (r * 0.65)
          );
          group.rotation.y = elapsed * 0.7 + idx;
          group.rotation.x = elapsed * 0.45;
        });

        // Gyroscopic rings
        rings.forEach(({ mesh, spec }, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1;
          mesh.rotation.z = elapsed * (reducedMotion ? 0 : 0.12 * (idx + 1)) * dir + p * 2.2 * dir;
          mesh.rotation.x = spec.tilt[0] + explodePhase * 0.45 * dir;
          const ringScale = 1.0 + explodePhase * (0.18 + idx * 0.09) + warpPhase * 0.75;
          mesh.scale.setScalar(ringScale);
        });

        // Particle drift
        particles.rotation.y = elapsed * (reducedMotion ? 0 : 0.025) + p * 0.9;
        particles.rotation.x = mouse.y * 0.08;
        particles.position.z = warpPhase * 4.5;

        // Subtle sculpture tilt toward mouse
        sculpture.rotation.y = mouse.x * 0.22;
        sculpture.rotation.x = mouse.y * 0.16;

        renderer.render(scene, camera);
      };
      tick();

      disposeAll = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('pointermove', handlePointer);
        window.removeEventListener('resize', handleResize);
        coreGeo.dispose();
        coreMat.dispose();
        cageGeo.dispose();
        cageMat.dispose();
        plates.forEach(({ geo, mat, haloGeo, haloMat }) => {
          geo.dispose();
          mat.dispose();
          haloGeo.dispose();
          haloMat.dispose();
        });
        rings.forEach(({ geo, mat }) => {
          geo.dispose();
          mat.dispose();
        });
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglOk(false);
    }

    // --- GSAP SCROLLTRIGGER TIMELINE ---
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            progressState.value = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Act 1 out (0 -> 0.30)
      tl.to(
        act1Ref.current,
        {
          opacity: 0,
          y: -64,
          scale: 0.96,
          duration: 0.28,
          ease: 'power2.in',
        },
        0.06
      );

      // Act 2 in & hold & out (0.28 -> 0.72)
      tl.fromTo(
        act2Ref.current,
        { opacity: 0, y: 52, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power2.out' },
        0.28
      );
      tl.to(
        act2Ref.current,
        { opacity: 0, y: -48, scale: 0.97, duration: 0.14, ease: 'power2.in' },
        0.60
      );

      // Act 3 in & hold (0.72 -> 1.0)
      tl.fromTo(
        act3Ref.current,
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: 'power2.out' },
        0.72
      );
    }, section);

    return () => {
      ctx.revert();
      disposeAll();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative h-[320vh] w-full bg-[#07080a]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Radial ambient vignette behind Three.js */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(232,146,58,0.11) 0%, rgba(56,189,248,0.04) 40%, rgba(7,8,10,0.96) 80%)',
          }}
        />

        {/* Three.js Canvas container */}
        <div
          ref={canvasWrapRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {!webglOk && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-80 w-80 rounded-full border border-[#e8923a]/30 bg-gradient-to-br from-[#e8923a]/15 via-transparent to-[#38bdf8]/15 blur-2xl" />
          </div>
        )}

        {/* Architectural grid hairlines */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <div className="mx-auto flex h-full max-w-7xl justify-between px-6">
            <div className="h-full w-px bg-[#f4f1ea]" />
            <div className="hidden h-full w-px bg-[#f4f1ea] md:block" />
            <div className="hidden h-full w-px bg-[#f4f1ea] lg:block" />
            <div className="h-full w-px bg-[#f4f1ea]" />
          </div>
        </div>

        {/* ACT 1: OPENING IDENTITY */}
        <div
          ref={act1Ref}
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pt-32"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs tracking-wide text-[#f4f1ea]/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
              </span>
              <span className="font-mono-code uppercase tracking-widest text-[11px]">
                {PROFILE.availability} · Santiago, RD
              </span>
            </div>

            <div className="font-mono-code hidden text-xs tracking-widest text-[#8a909e] md:block">
              PUCMM · ING. CIENCIAS DE LA COMPUTACIÓN &apos;27
            </div>
          </div>

          <div className="my-auto text-center">
            <p className="font-mono-code mb-4 text-xs uppercase tracking-[0.32em] text-[#e8923a]">
              Portafolio Interactivo · Full-Stack &amp; Mobile
            </p>
            <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#f4f1ea] sm:text-7xl md:text-8xl lg:text-[6.8rem]">
              SEBASTIÁN
              <span className="block bg-gradient-to-r from-[#f4f1ea] via-[#f5b056] to-[#e8923a] bg-clip-text text-transparent">
                ALMÁNZAR
              </span>
            </h1>
            <p className="font-serif-editorial mx-auto mt-5 max-w-2xl text-2xl italic text-[#f4f1ea]/85 sm:text-3xl md:text-4xl">
              Diseño web interactivo, apps en Flutter y sistemas listos para producción.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e8923a] px-6 py-3 text-sm font-semibold text-[#07080a] transition hover:bg-[#f5b056]"
              >
                Explorar proyectos
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#certificados"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#f4f1ea] transition hover:border-[#e8923a]/50"
              >
                <Sparkles className="h-4 w-4 text-[#e8923a]" />
                5 Certificados verificados
              </a>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div className="font-mono-code text-[11px] uppercase tracking-widest text-[#8a909e]">
              React · Flutter · Spring Boot · AWS
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#f4f1ea]/75">
              <span className="font-mono-code uppercase tracking-[0.22em] text-[10px]">
                Desplaza para iniciar el recorrido
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f4f1ea]/20">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#e8923a]" />
              </span>
            </div>
          </div>
        </div>

        {/* ACT 2: ARCHITECTURE DECONSTRUCTION (Scroll-scrubbed) */}
        <div
          ref={act2Ref}
          className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-center px-6 opacity-0 md:px-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="rounded-3xl bg-[#07080a]/70 p-6 backdrop-blur-md lg:col-span-5 lg:p-8">
              <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
                Capítulo 01 · Arquitectura
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#f4f1ea] sm:text-5xl">
                Cuatro capas trabajando como un solo sistema.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#f4f1ea]/80">
                Combino fundamentos universitarios de estructuras de datos y algoritmos con
                herramientas modernas e IA aplicada para construir productos rápidos de usar y
                fáciles de mantener.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {HERO_LAYERS.map((layer) => (
                <div
                  key={layer.code}
                  className="glass-panel rounded-2xl p-5 transition-colors"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="font-mono-code text-xs font-semibold"
                      style={{ color: layer.accent }}
                    >
                      LAYER // {layer.code}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: layer.accent }}
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#f4f1ea]">
                    {layer.label}
                  </h3>
                  <p className="font-mono-code mt-1.5 text-xs leading-relaxed text-[#8a909e]">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ACT 3: LAUNCH INTO WORK (Scroll-scrubbed) */}
        <div
          ref={act3Ref}
          className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <span className="font-mono-code mb-4 rounded-full border border-[#e8923a]/35 bg-[#e8923a]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#f5b056]">
            De concepto a producción
          </span>
          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#f4f1ea] sm:text-6xl md:text-7xl">
            Menos promesas.
            <span className="font-serif-editorial block font-normal italic text-[#f5b056]">
              Software desplegado, probado y verificable.
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-base text-[#8a909e] sm:text-lg">
            Desde plataformas web con Stripe y PDFs hasta dashboards multiplataforma en Flutter con
            Spring Boot y WebSockets en tiempo real.
          </p>
        </div>

        {/* Bottom Scrollytelling Chapter Bar */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-[#f4f1ea]/10">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#e8923a] via-[#f5b056] to-[#38bdf8]"
          />
        </div>
      </div>
    </section>
  );
}
