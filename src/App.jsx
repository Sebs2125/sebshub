import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NavigationBar from './components/NavigationBar';
import MagneticCursor from './components/MagneticCursor';
import ScrollytellingHero from './components/ScrollytellingHero';
import ExperienceTimeline from './components/ExperienceTimeline';
import FlagshipProjects from './components/FlagshipProjects';
import InteractiveStack from './components/InteractiveStack';
import CertificatesVault from './components/CertificatesVault';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (targetSelector) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetSelector, { duration: 1.25 });
    } else {
      const el = document.querySelector(targetSelector);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080a] text-[#f4f1ea]">
      <div className="noise-overlay" aria-hidden="true" />
      <MagneticCursor />
      <NavigationBar onNavigate={handleNavigate} />

      <main>
        <ScrollytellingHero />
        <ExperienceTimeline />
        <FlagshipProjects />
        <InteractiveStack />
        <CertificatesVault />
      </main>

      <ContactFooter />
    </div>
  );
}
