import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ExternalLink, ShieldCheck, X, Calendar, Clock } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function CertificatesVault() {
  const sectionRef = useRef(null);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert-reveal',
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.certs-grid',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="certificados"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
            05 // Certificaciones Verificadas
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#f4f1ea] sm:text-5xl md:text-6xl">
            Credenciales con{' '}
            <span className="font-serif-editorial font-normal italic text-[#f5b056]">
              respaldo verificable.
            </span>
          </h2>
        </div>
        <div className="glass-panel inline-flex items-center gap-2.5 self-start rounded-full px-4 py-2 text-xs text-[#f4f1ea]/85 md:self-auto">
          <ShieldCheck className="h-4 w-4 text-[#34d399]" />
          <span>5 certificados oficiales · Credly &amp; Coursera</span>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="certs-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, index) => (
          <article
            key={cert.id}
            onMouseMove={handleCardMouseMove}
            className={`cert-reveal cert-card interactive-card glass-panel flex flex-col justify-between rounded-3xl p-6 ${
              index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div>
              {/* Top Row */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-code inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    borderColor: `${cert.accent}45`,
                    backgroundColor: `${cert.accent}14`,
                    color: cert.accent,
                  }}
                >
                  <Award className="h-3.5 w-3.5" />
                  {cert.category}
                </span>
                <span className="font-mono-code text-xs text-[#8a909e]">
                  {cert.date}
                </span>
              </div>

              {/* Title & Issuer */}
              <h3 className="font-display text-xl font-bold leading-snug text-[#f4f1ea] sm:text-2xl">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#f5b056]/90">
                {cert.issuer} · <span className="text-[#8a909e]">{cert.platform}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#8a909e]">
                {cert.summary}
              </p>
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="font-mono-code text-[11px] text-[#8a909e]">
                ID: <span className="text-[#f4f1ea]/80">{cert.code}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#f4f1ea] transition hover:border-[#e8923a]/50"
                >
                  Ver detalle
                </button>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#e8923a] px-3.5 py-1.5 text-xs font-semibold text-[#07080a] transition hover:bg-[#f5b056]"
                >
                  Verificar
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Certificate Detail Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle del certificado ${activeCert.title}`}
        >
          <div
            className="glass-panel relative w-full max-w-xl rounded-3xl border border-[#e8923a]/35 p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#f4f1ea] transition hover:border-[#e8923a]/50"
              aria-label="Cerrar ventana"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-3 py-1 text-xs font-medium text-[#34d399]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Credencial oficial verificada
            </div>

            <h3 className="font-display pr-8 text-2xl font-bold text-[#f4f1ea]">
              {activeCert.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#f5b056]">
              {activeCert.issuer} · {activeCert.platform}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/8 bg-white/[0.025] p-4 text-xs">
              <div className="flex items-center gap-2 text-[#f4f1ea]/85">
                <Calendar className="h-4 w-4 text-[#e8923a]" />
                <span>Emitido: {activeCert.date}</span>
              </div>
              <div className="flex items-center gap-2 text-[#f4f1ea]/85">
                <Clock className="h-4 w-4 text-[#38bdf8]" />
                <span>{activeCert.hours}</span>
              </div>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div>
                <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#8a909e]">
                  Titular
                </span>
                <p className="mt-0.5 font-medium text-[#f4f1ea]">
                  Sebastián Almánzar Almánzar
                </p>
              </div>
              <div>
                <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#8a909e]">
                  Instructores / Programa
                </span>
                <p className="mt-0.5 text-[#f4f1ea]/85">{activeCert.instructor}</p>
              </div>
              <div>
                <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#8a909e]">
                  Enfoque cubierto
                </span>
                <p className="mt-0.5 leading-relaxed text-[#8a909e]">
                  {activeCert.summary}
                </p>
              </div>
              <div>
                <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#8a909e]">
                  Código de verificación
                </span>
                <p className="font-mono-code mt-0.5 text-xs text-[#f5b056]">
                  {activeCert.code}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="rounded-full border border-white/12 px-5 py-2.5 text-xs font-medium text-[#f4f1ea] hover:bg-white/5"
              >
                Cerrar
              </button>
              <a
                href={activeCert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#e8923a] px-5 py-2.5 text-xs font-semibold text-[#07080a] transition hover:bg-[#f5b056]"
              >
                Abrir verificación oficial
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
