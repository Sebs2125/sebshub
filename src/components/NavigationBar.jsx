import { useEffect, useState } from 'react';
import { Github, Mail, Check, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'contacto', label: 'Contacto' },
];

export default function NavigationBar({ onNavigate }) {
  const [active, setActive] = useState('inicio');
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct);

      const offset = window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            setActive(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(`#${id}`);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      {/* Top hairline progress */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#e8923a] via-[#f5b056] to-[#38bdf8] transition-[width] duration-75"
          style={{ width: `${scrollPct * 100}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Monogram */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, 'inicio')}
          className="glass-panel group flex items-center gap-2.5 rounded-full px-4 py-2 transition hover:border-[#e8923a]/50"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e8923a] font-display text-xs font-bold text-[#07080a]">
            SA
          </span>
          <span className="font-mono-code text-xs font-medium tracking-wider text-[#f4f1ea]">
            SEBS2125
          </span>
        </a>

        {/* Desktop pill nav */}
        <nav
          aria-label="Navegación principal"
          className="glass-panel hidden items-center gap-1 rounded-full p-1.5 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#e8923a] text-[#07080a] font-semibold'
                    : 'text-[#8a909e] hover:text-[#f4f1ea]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyEmail}
            className="glass-panel hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[#f4f1ea] transition hover:border-[#e8923a]/50 sm:inline-flex"
            title="Copiar correo electrónico"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34d399]" />
                <span className="text-[#34d399]">Copiado</span>
              </>
            ) : (
              <>
                <Mail className="h-3.5 w-3.5 text-[#e8923a]" />
                <span>Email</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-[#f4f1ea] transition hover:border-[#e8923a]/50 hover:text-[#f5b056]"
            aria-label="Perfil de GitHub Sebs2125"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="glass-panel inline-flex h-9 w-9 items-center justify-center rounded-full text-[#f4f1ea] md:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="glass-panel mx-4 rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  active === item.id
                    ? 'bg-[#e8923a] text-[#07080a] font-semibold'
                    : 'text-[#f4f1ea]/80 hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
