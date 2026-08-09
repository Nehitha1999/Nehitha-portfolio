import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.6 });
  const y = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.6 });

  const ringX = useSpring(mouseX, { damping: 22, stiffness: 180, mass: 1 });
  const ringY = useSpring(mouseY, { damping: 22, stiffness: 180, mass: 1 });

  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]';
    const enter = () => ringRef.current?.classList.add('cursor-ring--hover');
    const leave = () => ringRef.current?.classList.remove('cursor-ring--hover');

    const els = Array.from(document.querySelectorAll<HTMLElement>(interactiveSelector));
    els.forEach((el) => {
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      els.forEach((el) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Spotlight glow that follows mouse */}
      <motion.div
        className="pointer-events-none fixed -left-[200px] -top-[200px] z-[60] h-[400px] w-[400px] rounded-full opacity-40 blur-[80px]"
        style={{
          x,
          y,
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.15), transparent 70%)',
        }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary mix-blend-screen"
        style={{ x, y }}
      />
      <motion.div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50"
        style={{ x: ringX, y: ringY }}
      />
      <style>{`
        .cursor-ring { transition: width 0.2s, height 0.2s, border-color 0.2s, background-color 0.2s; }
        .cursor-ring--hover { width: 3rem; height: 3rem; background: hsl(var(--primary) / 0.12); border-color: hsl(var(--primary) / 0.8); }
      `}</style>
    </>
  );
}
