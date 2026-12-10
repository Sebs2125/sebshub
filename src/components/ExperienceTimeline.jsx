import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, GraduationCap, MapPin, Briefcase, Gamepad2 } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Scroll-drawn vertical progress spine
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-list',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      // Staggered card reveals tied to scroll
      gsap.utils.toArray('.timeline-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trayectoria"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36"
    >
      {/* Section Heading */}
      <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
            02 // Trayectoria &amp; Perfil
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#f4f1ea] sm:text-5xl md:text-6xl">
            Ingeniería en formación,{' '}
            <span className="font-serif-editorial font-normal italic text-[#f5b056]">
              criterio de producción.
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-[#8a909e]">
            {PROFILE.bioShort}
          </p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Identity Card */}
        <div className="lg:col-span-4">
          <div className="glass-panel rounded-3xl p-6 lg:sticky lg:top-24">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-[#e8923a]/60 bg-[#141820] shadow-lg shadow-black/50">
                <img
                  src="/images/sebastian-profile.jpg"
                  alt="Sebastián Almánzar"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span className="font-mono-code rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-3 py-1 text-[11px] text-[#34d399]">
                21 años · Remoto
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#f4f1ea]">
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 text-sm text-[#8a909e]">{PROFILE.graduation}</p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-start gap-3 text-[#f4f1ea]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e8923a]" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-start gap-3 text-[#f4f1ea]/85">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                <div>
                  <span className="font-medium">Español</span> (nativo) ·{' '}
                  <span className="font-medium">Inglés</span> (fluido en entorno laboral)
                </div>
              </div>
              <div className="flex items-start gap-3 text-[#f4f1ea]/85">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#34d399]" />
                <span>PUCMM · Último año de Ingeniería en Ciencias de la Computación</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.025] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f5b056]">
                <Gamepad2 className="h-3.5 w-3.5" />
                Más sobre mí
              </div>
              <p className="text-xs leading-relaxed text-[#8a909e]">
                {PROFILE.personalNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Scroll-Scrubbed Timeline */}
        <div className="timeline-list relative pl-8 lg:col-span-8 lg:pl-12">
          {/* Background track */}
          <div className="absolute bottom-4 left-2.5 top-4 w-px bg-white/10 lg:left-4" />
          {/* Animated amber scroll progress spine */}
          <div
            ref={spineRef}
            className="absolute bottom-4 left-2.5 top-4 w-[2px] origin-top bg-gradient-to-b from-[#e8923a] via-[#f5b056] to-[#38bdf8] lg:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <article
                key={item.id}
                className="timeline-card glass-panel relative rounded-3xl p-6 transition hover:border-[#e8923a]/35 md:p-8"
              >
                {/* Milestone node */}
                <span className="absolute -left-[31px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#e8923a] bg-[#07080a] lg:-left-[41px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f5b056]" />
                </span>

                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#e8923a]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  <span className="font-mono-code rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-[#f4f1ea]/80">
                    0{idx + 1} · {item.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#f4f1ea]">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#f5b056]/90">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#8a909e] md:text-base">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/8 pt-5">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#f4f1ea]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8923a]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
