import { useState } from 'react';
import { Code2, Smartphone, Server, Cloud, CheckCircle2 } from 'lucide-react';
import { STACK_LAYERS } from '../data/portfolioData';

const ICONS = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Server,
  'cloud-ai': Cloud,
};

export default function InteractiveStack() {
  const [selectedId, setSelectedId] = useState(STACK_LAYERS[0].id);
  const current = STACK_LAYERS.find((l) => l.id === selectedId) || STACK_LAYERS[0];
  const ActiveIcon = ICONS[current.id] || Code2;

  return (
    <section
      id="stack"
      className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.28em] text-[#e8923a]">
            04 // Mapa Técnico Interactivo
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#f4f1ea] sm:text-5xl">
            Herramientas conectadas con{' '}
            <span className="font-serif-editorial font-normal italic text-[#f5b056]">
              propósito claro.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#8a909e]">
          Selecciona una capa para explorar las tecnologías que uso a diario y en qué proyectos o
          certificaciones están respaldadas.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Layer selector buttons */}
        <div className="space-y-3 lg:col-span-5">
          {STACK_LAYERS.map((layer, index) => {
            const Icon = ICONS[layer.id] || Code2;
            const isActive = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                className={`interactive-card w-full rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-[#e8923a]/55 bg-[#121620] shadow-lg shadow-black/40'
                    : 'border-white/8 bg-[#0b0d12]/80 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10"
                      style={{
                        backgroundColor: isActive ? `${layer.color}22` : 'rgba(255,255,255,0.03)',
                        color: layer.color,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold text-[#f4f1ea]">
                        {layer.title}
                      </div>
                      <div className="text-xs text-[#8a909e]">{layer.subtitle}</div>
                    </div>
                  </div>
                  <span
                    className="font-mono-code text-xs"
                    style={{ color: isActive ? layer.color : '#8a909e' }}
                  >
                    0{index + 1}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Layer Detail & SVG Flow Diagram */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 md:p-8 lg:col-span-7">
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `${current.color}20`,
                    color: current.color,
                  }}
                >
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <div>
                  <span
                    className="font-mono-code block text-[11px] uppercase tracking-widest"
                    style={{ color: current.color }}
                  >
                    Capa Activa
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#f4f1ea]">
                    {current.title}
                  </h3>
                </div>
              </div>
              <span className="font-mono-code rounded-full border border-white/10 px-3 py-1 text-xs text-[#8a909e]">
                {current.items.length} tecnologías
              </span>
            </div>

            {/* Tech Node Grid */}
            <div className="grid gap-3 sm:grid-cols-2">
              {current.items.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: current.color }}
                  />
                  <span className="font-mono-code text-sm text-[#f4f1ea]/90">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence Footer */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#080a0e] p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: current.color }}
              />
              <div>
                <span className="font-mono-code block text-[10px] uppercase tracking-widest text-[#8a909e]">
                  Evidencia práctica
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#f4f1ea]/85">
                  {current.proof}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
