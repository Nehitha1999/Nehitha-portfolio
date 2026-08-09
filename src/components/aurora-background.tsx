import { motion } from 'framer-motion';

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-aurora" />

      <motion.div
        className="absolute -left-[10%] top-[-10%] h-[55vh] w-[55vh] rounded-full blur-[120px]"
        style={{ background: 'hsl(var(--aurora-1) / 0.35)' }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-8%] top-[8%] h-[50vh] w-[50vh] rounded-full blur-[120px]"
        style={{ background: 'hsl(var(--aurora-2) / 0.3)' }}
        animate={{ x: [0, -30, 25, 0], y: [0, 25, -15, 0], scale: [1, 0.92, 1.08, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-12%] left-[20%] h-[60vh] w-[60vh] rounded-full blur-[130px]"
        style={{ background: 'hsl(var(--aurora-3) / 0.26)' }}
        animate={{ x: [0, 30, -25, 0], y: [0, -20, 15, 0], scale: [1, 1.05, 0.93, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[10%] h-[45vh] w-[45vh] rounded-full blur-[110px]"
        style={{ background: 'hsl(var(--aurora-4) / 0.24)' }}
        animate={{ x: [0, -20, 20, 0], y: [0, 20, -25, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute inset-0 noise" />
    </div>
  );
}
