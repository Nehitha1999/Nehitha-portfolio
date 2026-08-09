import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, hsl(var(--aurora-1)), hsl(var(--aurora-2)), hsl(var(--aurora-4)))',
      }}
    />
  );
}
