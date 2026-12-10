import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Smartphone,
  Globe,
  Database,
  Radio,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, OTHER_PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function FlagshipProjects() {
  const sectionRef = useRef(null);
  const [activeGarageMod, setActiveGarageMod] = useState(0);
  const [activeNutriMod, setActiveNutriMod] = useState(0);
  const [garageImgError, setGarageImgError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Scroll parallax on the A Garage browser mockup
      gsap.fromTo(
        '.agarage-visual',
        { y: 50, rotateX: 8, scale: 0.95 },
        {
          y: -24,
          rotateX: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.agarage-block',
            start: 'top 85%',
            end: 'bottom 25%',
            scrub: 0.7,
          },
        }
      );

      // Scroll parallax + subtle 3D tilt on NutriFit iPhone showcase
      gsap.fromTo(
        '.nutrifit-phone',
        { y: 55, rotateY: -14, rotateZ: -3 },
        {
          y: -30,
          rotateY: 6,
          rotateZ: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.nutrifit-block',
            start: 'top 85%',
            end: 'bottom 20%',
            scrub: 0.75,
          },
        }
      );

      // Other repos stagger
      gsap.fromTo(
        '.other-repo-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.other-repos-grid',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const garage = FLAGSHIP_PROJECTS[0];
  const nutrifit = FLAGSHIP_PROJECTS[1];

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36"
    >
      {/* Header */}
      <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
            03 // Proyectos Estrella
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#f4f1ea] sm:text-5xl md:text-6xl">
            Construidos para{' '}
            <span className="font-serif-editorial font-normal italic text-[#f5b056]">
              usuarios reales.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#8a909e] md:text-base">
          Dos sistemas completos de punta a punta — web en producción con dominio propio y
          plataforma multiplataforma en Flutter con backend en Spring Boot.
        </p>
      </div>

      {/* PROJECT 01: A GARAGE STI */}
      <div className="agarage-block mb-28 grid items-center gap-10 lg:grid-cols-12">
        {/* Visual Stage (7 cols) */}
        <div
          className="lg:col-span-7"
          style={{ perspective: '1200px' }}
        >
          <div className="agarage-visual glass-panel overflow-hidden rounded-3xl shadow-2xl shadow-black/70">
            {/* Browser chrome */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0c0e13] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <a
                href={garage.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-[#f4f1ea]/80 transition hover:border-[#e8923a]/50 hover:text-[#f5b056]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                sebs2125.me
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#8a909e]">
                React + Vite
              </span>
            </div>

            {/* Generated Artwork / Live Preview */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0c10]">
              {!garageImgError ? (
                <img
                  src={garage.image}
                  alt="Vista visual de A Garage STI — plataforma de sorteos online en sebs2125.me"
                  onError={() => setGarageImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(232,146,58,0.22),rgba(10,12,16,0.98)_65%)] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code rounded-full border border-[#e8923a]/35 bg-[#e8923a]/10 px-3 py-1 text-[10px] uppercase tracking-widest text-[#f5b056]">
                      A GARAGE STI · LIVE PLATFORM
                    </span>
                    <span className="font-mono-code text-[11px] text-[#34d399]">
                      ● 84% Boletos Vendidos
                    </span>
                  </div>
                  <div className="my-auto grid grid-cols-3 gap-3">
                    {['#0427', '#1988', '#2125'].map((num, i) => (
                      <div
                        key={num}
                        className={`rounded-2xl border p-4 backdrop-blur ${
                          i === 1
                            ? 'border-[#e8923a]/60 bg-[#e8923a]/15 shadow-lg shadow-[#e8923a]/10'
                            : 'border-white/10 bg-white/[0.04]'
                        }`}
                      >
                        <div className="font-mono-code text-[10px] uppercase text-[#8a909e]">
                          Número Bendecido
                        </div>
                        <div className="font-display mt-1 text-2xl font-bold text-[#f4f1ea]">
                          {num}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#e8923a] to-[#f5b056]" />
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-transparent opacity-80" />

              {/* Floating live overlay telemetry */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                <div className="glass-panel rounded-2xl px-4 py-2.5">
                  <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#f5b056]">
                    Dominio Activo
                  </span>
                  <span className="font-display text-sm font-semibold text-[#f4f1ea]">
                    A Garage STI · Sorteos &amp; Números Bendecidos
                  </span>
                </div>
                <div className="glass-panel rounded-2xl px-3.5 py-2 text-right">
                  <span className="font-mono-code block text-[10px] text-[#34d399]">
                    Stripe · jsPDF · Three.js
                  </span>
                  <span className="font-mono-code text-[10px] text-[#f5b056]">
                    En venta · Producción
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Module Explorer */}
            <div className="border-t border-white/10 bg-[#0b0d12] p-5">
              <div className="mb-3 flex flex-wrap gap-2">
                {garage.modules.map((mod, idx) => (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => setActiveGarageMod(idx)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      activeGarageMod === idx
                        ? 'bg-[#e8923a] text-[#07080a] font-semibold'
                        : 'border border-white/10 bg-white/[0.03] text-[#8a909e] hover:text-[#f4f1ea]'
                    }`}
                  >
                    0{idx + 1}. {mod.title.split(' ')[0]}
                  </button>
                ))}
              </div>
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                <p className="text-xs font-semibold text-[#f5b056]">
                  {garage.modules[activeGarageMod].title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#8a909e]">
                  {garage.modules[activeGarageMod].detail}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Project 01 Editorial Specs (5 cols) */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono-code text-sm font-bold text-[#e8923a]">
              {garage.index}
            </span>
            <span className="h-px w-8 bg-[#e8923a]/50" />
            <span className="font-mono-code text-xs uppercase tracking-widest text-[#8a909e]">
              {garage.category}
            </span>
          </div>

          <h3 className="font-display text-3xl font-bold text-[#f4f1ea] sm:text-4xl">
            {garage.name}
          </h3>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#f4f1ea]/90">
            {garage.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#8a909e]">
            {garage.description}
          </p>

          {/* Status pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#34d399]/30 bg-[#34d399]/10 px-3.5 py-2 text-xs text-[#34d399]">
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{garage.status}</span>
          </div>

          {/* Stack chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {garage.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-code rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#f4f1ea]/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={garage.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#e8923a] px-5 py-2.5 text-sm font-semibold text-[#07080a] transition hover:bg-[#f5b056]"
            >
              Visitar sebs2125.me
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={garage.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#f4f1ea] transition hover:border-[#e8923a]/50"
            >
              <Github className="h-4 w-4" />
              Repositorio
            </a>
          </div>
        </div>
      </div>

      {/* PROJECT 02: NUTRIFIT (Flutter Web & Mobile + Real App Screenshot) */}
      <div className="nutrifit-block mb-28 grid items-center gap-10 lg:grid-cols-12">
        {/* Left Editorial Specs (6 cols on desktop) */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono-code text-sm font-bold text-[#38bdf8]">
              {nutrifit.index}
            </span>
            <span className="h-px w-8 bg-[#38bdf8]/50" />
            <span className="font-mono-code text-xs uppercase tracking-widest text-[#8a909e]">
              {nutrifit.category}
            </span>
          </div>

          <h3 className="font-display text-3xl font-bold text-[#f4f1ea] sm:text-4xl">
            {nutrifit.name}
          </h3>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#f4f1ea]/90">
            {nutrifit.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#8a909e]">
            {nutrifit.description}
          </p>

          {/* Status pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3.5 py-2 text-xs text-[#38bdf8]">
            <Smartphone className="h-3.5 w-3.5 shrink-0" />
            <span>{nutrifit.status}</span>
          </div>

          {/* Live Architecture Strip */}
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            <div className="glass-panel rounded-2xl p-3">
              <Smartphone className="mb-1.5 h-4 w-4 text-[#38bdf8]" />
              <div className="font-display text-xs font-semibold text-[#f4f1ea]">
                Flutter
              </div>
              <div className="font-mono-code text-[10px] text-[#8a909e]">
                Web · iOS · Android
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-3">
              <Radio className="mb-1.5 h-4 w-4 text-[#34d399]" />
              <div className="font-display text-xs font-semibold text-[#f4f1ea]">
                Spring Boot
              </div>
              <div className="font-mono-code text-[10px] text-[#8a909e]">
                REST + STOMP WS
              </div>
            </div>
            <div className="glass-panel rounded-2xl p-3">
              <Database className="mb-1.5 h-4 w-4 text-[#e8923a]" />
              <div className="font-display text-xs font-semibold text-[#f4f1ea]">
                MySQL 8.4
              </div>
              <div className="font-mono-code text-[10px] text-[#8a909e]">
                Docker Compose
              </div>
            </div>
          </div>

          {/* Interactive Module Switcher */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0b0d12] p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {nutrifit.modules.map((mod, idx) => (
                <button
                  key={mod.title}
                  type="button"
                  onClick={() => setActiveNutriMod(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    activeNutriMod === idx
                      ? 'bg-[#38bdf8] text-[#07080a] font-semibold'
                      : 'border border-white/10 bg-white/[0.03] text-[#8a909e] hover:text-[#f4f1ea]'
                  }`}
                >
                  0{idx + 1}. {mod.title.split(' ')[0]}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-[#38bdf8]">
              {nutrifit.modules[activeNutriMod].title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#8a909e]">
              {nutrifit.modules[activeNutriMod].detail}
            </p>
          </div>

          {/* Tech badges */}
          <div className="mt-5 flex flex-wrap gap-2">
            {nutrifit.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-code rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#f4f1ea]/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={nutrifit.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#07080a] transition hover:bg-[#7dd3fc]"
            >
              <Github className="h-4 w-4" />
              Ver código en GitHub
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <span className="font-mono-code text-xs text-[#8a909e]">
              Multiplataforma: Flutter Web + App Nativa
            </span>
          </div>
        </div>

        {/* Right 3D Tilted Real Phone Screenshot Stage (6 cols) */}
        <div
          className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6"
          style={{ perspective: '1400px' }}
        >
          <div className="relative flex items-center justify-center py-4">
            {/* Ambient radial glow */}
            <div
              className="pointer-events-none absolute h-80 w-80 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(52,211,153,0.22) 55%, transparent 75%)',
              }}
            />

            {/* Floating Architecture Pill Top Left */}
            <div className="glass-panel absolute -left-4 top-10 z-20 hidden rounded-2xl px-3.5 py-2.5 shadow-xl sm:block">
              <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#34d399]">
                Captura Real
              </span>
              <span className="font-display text-xs font-semibold text-[#f4f1ea]">
                Coach Dashboard · Flutter
              </span>
            </div>

            {/* 3D Phone Frame with real NutriFit screenshot */}
            <div className="nutrifit-phone relative z-10 w-[275px] rounded-[2.6rem] border-[6px] border-[#1f2532] bg-[#0b0e14] p-2 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] sm:w-[300px]">
              <div className="overflow-hidden rounded-[2.1rem] bg-white">
                <img
                  src={nutrifit.image}
                  alt="Captura real de la aplicación NutriFit — Coach Dashboard en Flutter"
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Floating Realtime Pill Bottom Right */}
            <div className="glass-panel absolute -right-4 bottom-12 z-20 hidden rounded-2xl px-3.5 py-2.5 shadow-xl sm:block">
              <span className="font-mono-code flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#38bdf8]">
                <Layers className="h-3 w-3" />
                Web + Mobile
              </span>
              <span className="font-mono-code text-[11px] text-[#8a909e]">
                STOMP Chat · JWT · fl_chart
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* OTHER REPOSITORIES BENTO */}
      <div className="border-t border-white/10 pt-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-[#8a909e]">
              Más repositorios en github.com/Sebs2125
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#f4f1ea]">
              Otros proyectos de ingeniería y universidad
            </h3>
          </div>
          <a
            href="https://github.com/Sebs2125?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 text-xs text-[#e8923a] hover:text-[#f5b056]"
          >
            Ver los 18+ repositorios
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="other-repos-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OTHER_PROJECTS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="other-repo-card interactive-card glass-panel group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-1 hover:border-[#e8923a]/40"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#e8923a]">
                    {repo.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#8a909e] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5b056]" />
                </div>
                <h4 className="font-display text-base font-bold text-[#f4f1ea] break-words">
                  {repo.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#8a909e]">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                {repo.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code rounded bg-white/[0.04] px-2 py-0.5 text-[10px] text-[#f4f1ea]/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
