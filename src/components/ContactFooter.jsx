import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Mail, Phone, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const MARQUEE_ITEMS = [
  'DISPONIBLE PARA TRABAJO REMOTO',
  'REACT & VITE',
  'FLUTTER WEB + MOBILE',
  'SPRING BOOT & MYSQL',
  'AWS CLOUD FOUNDATIONS',
  'PUCMM · SANTIAGO RD',
];

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contacto" className="relative z-10 overflow-hidden border-t border-white/10 bg-[#050608] pt-20 pb-12">
      {/* Kinetic Marquee */}
      <div className="mb-16 overflow-hidden border-y border-white/8 py-5">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-display text-2xl font-bold tracking-tight text-[#f4f1ea]/85 sm:text-4xl">
                {text}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#e8923a]" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Contact Grid */}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="glass-panel rounded-3xl p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
                06 // Contacto Directo
              </p>
              <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#f4f1ea] sm:text-5xl">
                ¿Tienes un proyecto o una posición{' '}
                <span className="font-serif-editorial font-normal italic text-[#f5b056]">
                  remota?
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8a909e] md:text-base">
                Estoy abierto a oportunidades en desarrollo web, aplicaciones móviles o gestión de
                bases de datos. Respondo rápido y en español o inglés.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PROFILE.email
                  )}&su=${encodeURIComponent('Contacto desde tu portafolio — Sebs2125')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e8923a] px-6 py-3 text-sm font-semibold text-[#07080a] transition hover:bg-[#f5b056]"
                >
                  <Mail className="h-4 w-4" />
                  Escribir correo en Gmail
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#f4f1ea] transition hover:border-[#e8923a]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#34d399]" />
                      <span className="text-[#34d399]">Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#e8923a]" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="interactive-card flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-[#e8923a]/45"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-[#f4f1ea]" />
                  <div>
                    <div className="text-xs text-[#8a909e]">GitHub</div>
                    <div className="font-mono-code text-sm font-medium text-[#f4f1ea]">
                      github.com/Sebs2125
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8a909e]" />
              </a>

              <a
                href={PROFILE.liveDomain}
                target="_blank"
                rel="noreferrer"
                className="interactive-card flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-[#e8923a]/45"
              >
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-[#38bdf8]" />
                  <div>
                    <div className="text-xs text-[#8a909e]">Proyecto en vivo</div>
                    <div className="font-mono-code text-sm font-medium text-[#f4f1ea]">
                      sebs2125.me
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8a909e]" />
              </a>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#34d399]" />
                  <div>
                    <div className="text-xs text-[#8a909e]">Teléfono</div>
                    <div className="font-mono-code text-sm font-medium text-[#f4f1ea]">
                      {PROFILE.phone}
                    </div>
                  </div>
                </div>
                <span className="font-mono-code inline-flex items-center gap-1 text-[11px] text-[#8a909e]">
                  <MapPin className="h-3.5 w-3.5 text-[#e8923a]" />
                  Santiago, RD
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8a909e]">
          <p>
            © {new Date().getFullYear()} Sebastián Almánzar Almánzar · Construido con React,
            Three.js, GSAP &amp; Lenis.
          </p>
          <p className="font-mono-code text-[11px] uppercase tracking-widest">
            Santiago de los Caballeros · República Dominicana
          </p>
        </div>
      </div>
    </footer>
  );
}
