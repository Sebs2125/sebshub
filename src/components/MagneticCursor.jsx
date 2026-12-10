import { useEffect, useRef } from 'react';

export default function MagneticCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let hovering = false;
    let rafId;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target;
      hovering = Boolean(
        target &&
          target.closest &&
          target.closest('a, button, [role="button"], .interactive-card')
      );
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      ring.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${
        hovering ? 1.55 : 1
      })`;
      ring.style.borderColor = hovering
        ? 'rgba(232, 146, 58, 0.85)'
        : 'rgba(244, 241, 234, 0.25)';
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-9 w-9 rounded-full border border-[#f4f1ea]/25 transition-[border-color] duration-200 lg:block"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-1.5 w-1.5 rounded-full bg-[#e8923a] lg:block"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  );
}
